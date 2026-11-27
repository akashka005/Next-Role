from typing import List, Optional
from pydantic import BaseModel
class KeyStory(BaseModel):
    title: str
    problem: str
    action: str
    result: str

class InterviewBattlecard(BaseModel):
    role: str = "Target Role"
    top_skills: List[str] = []
    projects_to_highlight: List[str] = []
    likely_questions: List[str] = []
    key_stories: List[KeyStory] = []
    last_minute_review: List[str] = []
