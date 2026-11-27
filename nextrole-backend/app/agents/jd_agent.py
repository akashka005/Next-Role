import structlog
from app.schemas.job import JobRequirements
from app.services.llm_service import llm_service

logger = structlog.get_logger(__name__)

SYSTEM_PROMPT = """You are an expert Technical Recruiter and Hiring Manager.
Your task is to analyze the provided job description and extract the exact requirements into a highly structured JSON format.
You must strictly adhere to the requested JSON schema.
Extract all technical skills, programming languages, cloud technologies, databases, and soft skills separately.
Do not fabricate information.
Ensure JSON format is strictly compliant.
"""
class JDAgent:
    async def analyze(self, description: str) -> JobRequirements:
        logger.info("JDAgent starting analysis")
        user_prompt = f"Analyze the following job description and extract the structured requirements:\n\n{description}"
        
        return await llm_service.generate_structured_output(
            system_prompt=SYSTEM_PROMPT,
            user_prompt=user_prompt,
            response_model=JobRequirements,
        )

jd_agent = JDAgent()