import uuid
from typing import Optional
from fastapi import APIRouter, Depends, HTTPException, status
from pydantic import BaseModel
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.future import select
from app.agents.battlecard_agent import battlecard_agent
from app.agents.interview_agent import interview_agent
from app.agents.jd_agent import jd_agent
from app.agents.resume_agent import resume_agent
from app.agents.skill_gap_agent import skill_gap_agent
from app.db.database import get_db
from app.models.analysis import Analysis
from app.models.job import Job
from app.models.resume import Resume
from app.schemas.battlecard import InterviewBattlecard
from app.schemas.interview import InterviewPreparation
from app.schemas.job import JobRequirements
from app.schemas.resume import CandidateProfile

router = APIRouter()
class BattlecardRequest(BaseModel):
    analysis_id: Optional[uuid.UUID] = None
    resume_id: Optional[uuid.UUID] = None
    job_id: Optional[uuid.UUID] = None


@router.post("/", response_model=InterviewBattlecard, status_code=status.HTTP_200_OK)
async def generate_battlecard(
    request: BattlecardRequest, db: AsyncSession = Depends(get_db)
):
    if request.analysis_id:
        res = await db.execute(select(Analysis).filter(Analysis.id == request.analysis_id))
        analysis = res.scalars().first()
        if not analysis:
            raise HTTPException(status_code=404, detail="Analysis session not found")
        if analysis.battlecard:
            return InterviewBattlecard.model_validate(analysis.battlecard)

        candidate_profile = (
            CandidateProfile.model_validate(analysis.candidate_profile)
            if analysis.candidate_profile
            else None
        )
        job_requirements = (
            JobRequirements.model_validate(analysis.job_requirements)
            if analysis.job_requirements
            else None
        )
        interview_prep = (
            InterviewPreparation.model_validate(analysis.interview_preparation)
            if analysis.interview_preparation
            else None
        )
    elif request.resume_id and request.job_id:
        res_r = await db.execute(select(Resume).filter(Resume.id == request.resume_id))
        resume = res_r.scalars().first()
        if not resume:
            raise HTTPException(status_code=404, detail="Resume not found")

        res_j = await db.execute(select(Job).filter(Job.id == request.job_id))
        job = res_j.scalars().first()
        if not job:
            raise HTTPException(status_code=404, detail="Job not found")

        candidate_profile = (
            CandidateProfile.model_validate(resume.parsed_profile)
            if resume.parsed_profile
            else await resume_agent.analyze(resume.raw_text or "")
        )
        job_requirements = (
            JobRequirements.model_validate(job.extracted_requirements)
            if job.extracted_requirements
            else await jd_agent.analyze(job.description)
        )
        skill_gap = await skill_gap_agent.analyze(
            candidate=candidate_profile, requirements=job_requirements
        )
        interview_prep = await interview_agent.prepare(
            candidate=candidate_profile,
            requirements=job_requirements,
            skill_gap=skill_gap,
        )
    else:
        raise HTTPException(
            status_code=400,
            detail="Must provide either analysis_id or (resume_id & job_id)",
        )

    if not candidate_profile or not job_requirements or not interview_prep:
        raise HTTPException(status_code=400, detail="Unable to build battlecard from supplied context")

    battlecard = await battlecard_agent.prepare(
        candidate=candidate_profile,
        requirements=job_requirements,
        interview_prep=interview_prep,
    )
    return battlecard