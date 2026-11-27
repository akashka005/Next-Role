import structlog
from app.schemas.resume import CandidateProfile
from app.services.llm_service import llm_service

logger = structlog.get_logger(__name__)

SYSTEM_PROMPT = """You are an expert HR Technical Recruiter and Resume Parser.
Your task is to analyze the provided raw resume text and extract the candidate's profile into a highly structured JSON format.
You must strictly adhere to the requested JSON schema.
Do not fabricate any information. If a section is missing, leave the list empty.
Ensure JSON format is strictly compliant.
"""
class ResumeAgent:
    async def analyze(self, raw_text: str) -> CandidateProfile:
        logger.info("ResumeAgent starting analysis")
        user_prompt = f"Analyze the following resume and extract the structured profile:\n\n{raw_text}"
        
        return await llm_service.generate_structured_output(
            system_prompt=SYSTEM_PROMPT,
            user_prompt=user_prompt,
            response_model=CandidateProfile,
        )

resume_agent = ResumeAgent()