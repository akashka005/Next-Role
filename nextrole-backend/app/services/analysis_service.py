import time
import uuid
import structlog
from fastapi import HTTPException
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.future import select
from app.agents.orchestrator import orchestrator
from app.core.metrics import (
    AI_ANALYSES_TOTAL,
    AI_PIPELINE_DURATION_SECONDS,
    SKILL_MATCH_PERCENTAGE,
)
from app.models.analysis import Analysis
from app.models.job import Job
from app.models.resume import Resume
from app.schemas.analysis import AnalysisCreate

logger = structlog.get_logger(__name__)


class AnalysisService:
    async def start_analysis(self, analysis_in: AnalysisCreate, db: AsyncSession) -> Analysis:
        logger.info("Starting analysis", resume_id=str(analysis_in.resume_id), job_id=str(analysis_in.job_id))
        resume_result = await db.execute(select(Resume).filter(Resume.id == analysis_in.resume_id))
        resume = resume_result.scalars().first()
        if not resume:
            raise HTTPException(status_code=404, detail="Resume not found")

        job_result = await db.execute(select(Job).filter(Job.id == analysis_in.job_id))
        job = job_result.scalars().first()
        if not job:
            raise HTTPException(status_code=404, detail="Job not found")

        if not resume.raw_text:
            raise HTTPException(status_code=400, detail="Resume raw text is empty")
        analysis = Analysis(
            resume_id=resume.id,
            job_id=job.id,
            status="processing"
        )
        db.add(analysis)
        await db.commit()
        await db.refresh(analysis)

        start_time = time.time()
        try:
            await orchestrator.run_full_pipeline(
                raw_resume_text=resume.raw_text,
                raw_job_description=job.description,
                db_analysis=analysis
            )
            
            db.add(analysis)
            await db.commit()
            await db.refresh(analysis)
            duration = time.time() - start_time
            AI_PIPELINE_DURATION_SECONDS.observe(duration)
            AI_ANALYSES_TOTAL.labels(status="completed").inc()
            if analysis.skill_gap_result:
                strong = len(analysis.skill_gap_result.get("strong_matches", []))
                partial = len(analysis.skill_gap_result.get("partial_matches", []))
                missing = len(analysis.skill_gap_result.get("missing_skills", []))
                total = strong + partial + missing
                if total > 0:
                    score = round(((strong + partial * 0.5) / total) * 100)
                    SKILL_MATCH_PERCENTAGE.observe(score)
            
        except Exception as e:
            logger.error("Analysis pipeline failed", error=str(e))
            AI_ANALYSES_TOTAL.labels(status="failed").inc()
            analysis.status = "failed"
            db.add(analysis)
            await db.commit()
            raise HTTPException(status_code=500, detail="AI analysis pipeline failed") from e

        return analysis


analysis_service = AnalysisService()