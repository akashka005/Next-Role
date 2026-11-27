import uuid
from typing import Optional
from fastapi import APIRouter, Depends, HTTPException, status
from pydantic import BaseModel
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.future import select
from app.agents.jd_agent import jd_agent
from app.agents.resume_agent import resume_agent
from app.agents.skill_gap_agent import skill_gap_agent
from app.db.database import get_db
from app.models.job import Job
from app.models.resume import Resume
from app.schemas.analysis import SkillGapResult
from app.schemas.job import JobRequirements
from app.schemas.resume import CandidateProfile

router = APIRouter()
class SkillGapRequest(BaseModel):
    resume_id: Optional[uuid.UUID] = None
    job_id: Optional[uuid.UUID] = None
    candidate_profile: Optional[CandidateProfile] = None
    job_requirements: Optional[JobRequirements] = None


@router.post("/", response_model=SkillGapResult, status_code=status.HTTP_200_OK)
async def analyze_skill_gap(
    request: SkillGapRequest, db: AsyncSession = Depends(get_db)
):
    candidate_profile = request.candidate_profile
    job_requirements = request.job_requirements

    if not candidate_profile and request.resume_id:
        res = await db.execute(select(Resume).filter(Resume.id == request.resume_id))
        resume = res.scalars().first()
        if not resume:
            raise HTTPException(status_code=404, detail="Resume not found")
        if resume.parsed_profile:
            candidate_profile = CandidateProfile.model_validate(resume.parsed_profile)
        elif resume.raw_text:
            candidate_profile = await resume_agent.analyze(resume.raw_text)
        else:
            raise HTTPException(status_code=400, detail="Resume has no extracted text or profile")

    if not job_requirements and request.job_id:
        res = await db.execute(select(Job).filter(Job.id == request.job_id))
        job = res.scalars().first()
        if not job:
            raise HTTPException(status_code=404, detail="Job not found")
        if job.extracted_requirements:
            job_requirements = JobRequirements.model_validate(job.extracted_requirements)
        else:
            job_requirements = await jd_agent.analyze(job.description)

    if not candidate_profile or not job_requirements:
        raise HTTPException(
            status_code=400,
            detail="Must provide either (resume_id & job_id) or (candidate_profile & job_requirements)",
        )

    result = await skill_gap_agent.analyze(
        candidate=candidate_profile, requirements=job_requirements
    )
    return result