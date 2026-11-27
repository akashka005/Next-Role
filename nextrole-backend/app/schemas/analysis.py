import uuid
from datetime import datetime
from typing import List, Optional
from pydantic import BaseModel, ConfigDict
from app.schemas.job import JobRequirements
from app.schemas.resume import CandidateProfile


class AnalysisCreate(BaseModel):
    resume_id: uuid.UUID
    job_id: uuid.UUID


class SkillGapMatch(BaseModel):
    skill: str
    evidence: str = ""


class SkillGapMissing(BaseModel):
    skill: str
    importance: str = "Recommended"


class SkillGapResult(BaseModel):
    strong_matches: List[SkillGapMatch] = []
    partial_matches: List[SkillGapMatch] = []
    missing_skills: List[SkillGapMissing] = []
    recommendations: List[str] = []


class TailoringSuggestion(BaseModel):
    section: str
    original: Optional[str] = None
    suggested: str
    reason: Optional[str] = ""


class TailoringSuggestions(BaseModel):
    suggestions: List[TailoringSuggestion] = []
    general_advice: List[str] = []


class AnalysisResponse(BaseModel):
    id: uuid.UUID
    resume_id: uuid.UUID
    job_id: uuid.UUID
    status: str
    candidate_profile: Optional[CandidateProfile] = None
    job_requirements: Optional[JobRequirements] = None
    skill_gap_result: Optional[SkillGapResult] = None
    tailoring_suggestions: Optional[TailoringSuggestions] = None
    interview_preparation: Optional[dict] = None
    battlecard: Optional[dict] = None
    created_at: datetime
    completed_at: Optional[datetime] = None

    model_config = ConfigDict(from_attributes=True)
