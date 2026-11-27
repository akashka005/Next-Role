import structlog
from app.schemas.battlecard import InterviewBattlecard
from app.schemas.interview import InterviewPreparation
from app.schemas.job import JobRequirements
from app.schemas.resume import CandidateProfile
from app.services.llm_service import llm_service

logger = structlog.get_logger(__name__)

SYSTEM_PROMPT = """You are an expert Interview Coach.
Your task is to generate a highly concise, high-impact "Battlecard" for a candidate to review immediately before their interview.
It should summarize their top skills, which projects to highlight, likely questions, key STAR stories, and last-minute review items.
You must strictly adhere to the requested JSON schema.
"""
class BattlecardAgent:
    async def prepare(
        self,
        candidate: CandidateProfile,
        requirements: JobRequirements,
        interview_prep: InterviewPreparation,
    ) -> InterviewBattlecard:
        logger.info("BattlecardAgent starting preparation")
        user_prompt = f"""Generate a concise interview battlecard.

Candidate Profile:
{candidate.model_dump_json(indent=2)}

Job Requirements:
{requirements.model_dump_json(indent=2)}

Interview Prep Context (use to extract likely questions):
{interview_prep.model_dump_json(indent=2)}
"""

        return await llm_service.generate_structured_output(
            system_prompt=SYSTEM_PROMPT,
            user_prompt=user_prompt,
            response_model=InterviewBattlecard,
        )

battlecard_agent = BattlecardAgent()