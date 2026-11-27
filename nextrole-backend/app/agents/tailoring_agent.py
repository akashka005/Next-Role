import structlog
from app.schemas.analysis import SkillGapResult, TailoringSuggestions
from app.schemas.resume import CandidateProfile
from app.services.llm_service import llm_service

logger = structlog.get_logger(__name__)

SYSTEM_PROMPT = """You are an expert Resume Writer and Career Coach.
Your task is to provide specific tailoring suggestions for a candidate's resume based on their profile and identified skill gaps.
Do NOT fabricate experience. Only suggest re-wording or emphasizing existing skills or projects.
You must strictly adhere to the requested JSON schema.
"""
class TailoringAgent:
    async def analyze(
        self, candidate: CandidateProfile, skill_gap: SkillGapResult
    ) -> TailoringSuggestions:
        logger.info("TailoringAgent starting analysis")
        user_prompt = f"""Provide resume tailoring suggestions based on the following profile and skill gaps.

Candidate Profile:
{candidate.model_dump_json(indent=2)}

Skill Gaps:
{skill_gap.model_dump_json(indent=2)}
"""

        return await llm_service.generate_structured_output(
            system_prompt=SYSTEM_PROMPT,
            user_prompt=user_prompt,
            response_model=TailoringSuggestions,
        )

tailoring_agent = TailoringAgent()