import uuid
from datetime import datetime
from typing import List, Optional
from pydantic import BaseModel, ConfigDict
class ResumeBase(BaseModel):
    filename: str
    file_size: int
    content_type: str
class ResumeCreate(ResumeBase):
    file_path: str
class ResumeUpdate(BaseModel):
    raw_text: Optional[str] = None
    parsed_profile: Optional[dict] = None
class ResumeResponse(ResumeBase):
    id: uuid.UUID
    created_at: datetime
    updated_at: datetime
    parsed_profile: Optional[dict] = None

    model_config = ConfigDict(from_attributes=True)
class Experience(BaseModel):
    title: str
    company: str
    duration: str
    description: List[str]
class Education(BaseModel):
    degree: str
    institution: str
    year: str
class CandidateProfile(BaseModel):
    skills: List[str] = []
    experience: List[Experience] = []
    projects: List[str] = []
    education: List[Education] = []
    certifications: List[str] = []
    achievements: List[str] = []