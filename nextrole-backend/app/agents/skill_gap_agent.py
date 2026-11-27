import structlog
from app.schemas.analysis import SkillGapResult
from app.schemas.job import JobRequirements
from app.schemas.resume import CandidateProfile
from app.services.llm_service import llm_service

logger = structlog.get_logger(__name__)

SYSTEM_PROMPT = """You are an expert Career Coach and Technical Recruiter.
Your task is to analyze a Candidate Profile against Job Requirements.
Categorize the alignment into strong matches, partial matches, and missing skills.
Also provide actionable recommendations.
You must strictly adhere to the requested JSON schema.
"""
class SkillGapAgent:
    async def analyze(
        self, candidate: CandidateProfile, requirements: JobRequirements
    ) -> SkillGapResult:
        logger.info("SkillGapAgent starting analysis")
        user_prompt = f"""Compare the following Candidate Profile with the Job Requirements.

Candidate Profile:
{candidate.model_dump_json(indent=2)}

Job Requirements:
{requirements.model_dump_json(indent=2)}
"""

        return await llm_service.generate_structured_output(
            system_prompt=SYSTEM_PROMPT,
            user_prompt=user_prompt,
            response_model=SkillGapResult,
        )

skill_gap_agent = SkillGapAgent()