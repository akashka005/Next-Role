from fastapi import APIRouter
from app.api.routes import (
    analysis,
    battlecard,
    health,
    interview,
    jobs,
    resume,
    skill_gap,
)
api_router = APIRouter()
api_router.include_router(health.router, tags=["monitoring"])
api_router.include_router(resume.router, prefix="/resume", tags=["resume"])
api_router.include_router(jobs.router, prefix="/jobs", tags=["jobs"])
api_router.include_router(analysis.router, prefix="/analysis", tags=["analysis"])
api_router.include_router(skill_gap.router, prefix="/skill-gap", tags=["skill-gap"])
api_router.include_router(interview.router, prefix="/interview", tags=["interview"])
api_router.include_router(battlecard.router, prefix="/battlecard", tags=["battlecard"])