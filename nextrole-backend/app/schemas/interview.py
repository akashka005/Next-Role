from typing import List, Optional
from pydantic import BaseModel
class Question(BaseModel):
    question: str
    rationale: Optional[str] = ""
    expected_key_points: List[str] = []


class InterviewPreparation(BaseModel):
    technical_questions: List[Question] = []
    behavioral_questions: List[Question] = []
    project_questions: List[Question] = []
