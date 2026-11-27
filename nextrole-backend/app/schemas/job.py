import uuid
from datetime import datetime
from typing import List, Optional
from pydantic import BaseModel, ConfigDict
class JobCreate(BaseModel):
    title: Optional[str] = None
    company: Optional[str] = None
    description: str


class JobUpdate(BaseModel):
    extracted_requirements: Optional[dict] = None


class JobResponse(BaseModel):
    id: uuid.UUID
    title: Optional[str] = None
    company: Optional[str] = None
    description: str
    extracted_requirements: Optional[dict] = None
    created_at: datetime
    updated_at: datetime

    model_config = ConfigDict(from_attributes=True)

class JobRequirements(BaseModel):
    required_skills: List[str] = []
    preferred_skills: List[str] = []
    programming_languages: List[str] = []
    frameworks: List[str] = []
    cloud_technologies: List[str] = []
    databases: List[str] = []
    experience_requirements: List[str] = []
    responsibilities: List[str] = []
    qualifications: List[str] = []
    soft_skills: List[str] = []
