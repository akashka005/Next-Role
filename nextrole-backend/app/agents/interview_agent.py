import structlog
from app.schemas.analysis import SkillGapResult
from app.schemas.interview import InterviewPreparation
from app.schemas.job import JobRequirements
from app.schemas.resume import CandidateProfile
from app.services.llm_service import llm_service

logger = structlog.get_logger(__name__)

SYSTEM_PROMPT = """You are an expert Technical Interviewer.
Generate highly relevant interview questions based on the candidate's profile, job requirements, and skill gaps.
Include technical questions, behavioral questions, and questions based on the candidate's projects.
For each question, provide the rationale and expected key points for an ideal answer.
You must strictly adhere to the requested JSON schema.
"""
class InterviewAgent:
    async def prepare(
        self,
        candidate: CandidateProfile,
        requirements: JobRequirements,
        skill_gap: SkillGapResult,
    ) -> InterviewPreparation:
        logger.info("InterviewAgent starting preparation")
        user_prompt = f"""Generate interview preparation questions.

Candidate Profile:
{candidate.model_dump_json(indent=2)}

Job Requirements:
{requirements.model_dump_json(indent=2)}

Skill Gaps:
{skill_gap.model_dump_json(indent=2)}
"""

        return await llm_service.generate_structured_output(
            system_prompt=SYSTEM_PROMPT,
            user_prompt=user_prompt,
            response_model=InterviewPreparation,
        )

interview_agent = InterviewAgent()