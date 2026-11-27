import uuid
from typing import Optional
from fastapi import APIRouter, Depends, HTTPException, status
from pydantic import BaseModel
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.future import select
from app.agents.interview_agent import interview_agent
from app.agents.jd_agent import jd_agent
from app.agents.resume_agent import resume_agent
from app.agents.skill_gap_agent import skill_gap_agent
from app.db.database import get_db
from app.models.analysis import Analysis
from app.models.job import Job
from app.models.resume import Resume
from app.schemas.analysis import SkillGapResult
from app.schemas.interview import InterviewPreparation
from app.schemas.job import JobRequirements
from app.schemas.resume import CandidateProfile

router = APIRouter()
class InterviewRequest(BaseModel):
    analysis_id: Optional[uuid.UUID] = None
    resume_id: Optional[uuid.UUID] = None
    job_id: Optional[uuid.UUID] = None
    candidate_profile: Optional[CandidateProfile] = None
    job_requirements: Optional[JobRequirements] = None
    skill_gap: Optional[SkillGapResult] = None


@router.post("/", response_model=InterviewPreparation, status_code=status.HTTP_200_OK)
async def generate_interview_prep(
    request: InterviewRequest, db: AsyncSession = Depends(get_db)
):
    candidate_profile = request.candidate_profile
    job_requirements = request.job_requirements
    skill_gap = request.skill_gap

    if request.analysis_id:
        res = await db.execute(select(Analysis).filter(Analysis.id == request.analysis_id))
        analysis = res.scalars().first()
        if not analysis:
            raise HTTPException(status_code=404, detail="Analysis session not found")
        if analysis.interview_preparation:
            return InterviewPreparation.model_validate(analysis.interview_preparation)
        if analysis.candidate_profile:
            candidate_profile = CandidateProfile.model_validate(analysis.candidate_profile)
        if analysis.job_requirements:
            job_requirements = JobRequirements.model_validate(analysis.job_requirements)
        if analysis.skill_gap_result:
            skill_gap = SkillGapResult.model_validate(analysis.skill_gap_result)

    if not candidate_profile and request.resume_id:
        res = await db.execute(select(Resume).filter(Resume.id == request.resume_id))
        resume = res.scalars().first()
        if not resume:
            raise HTTPException(status_code=404, detail="Resume not found")
        if resume.parsed_profile:
            candidate_profile = CandidateProfile.model_validate(resume.parsed_profile)
        elif resume.raw_text:
            candidate_profile = await resume_agent.analyze(resume.raw_text)

    if not job_requirements and request.job_id:
        res = await db.execute(select(Job).filter(Job.id == request.job_id))
        job = res.scalars().first()
        if not job:
            raise HTTPException(status_code=404, detail="Job not found")
        if job.extracted_requirements:
            job_requirements = JobRequirements.model_validate(job.extracted_requirements)
        else:
            job_requirements = await jd_agent.analyze(job.description)

    if candidate_profile and job_requirements and not skill_gap:
        skill_gap = await skill_gap_agent.analyze(
            candidate=candidate_profile, requirements=job_requirements
        )

    if not candidate_profile or not job_requirements or not skill_gap:
        raise HTTPException(
            status_code=400,
            detail="Insufficient information to generate interview prep. Provide analysis_id or (resume_id & job_id).",
        )

    prep = await interview_agent.prepare(
        candidate=candidate_profile,
        requirements=job_requirements,
        skill_gap=skill_gap,
    )

    return prep