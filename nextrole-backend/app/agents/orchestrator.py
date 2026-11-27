import asyncio
import structlog
from app.agents.battlecard_agent import battlecard_agent
from app.agents.interview_agent import interview_agent
from app.agents.jd_agent import jd_agent
from app.agents.resume_agent import resume_agent
from app.agents.skill_gap_agent import skill_gap_agent
from app.agents.tailoring_agent import tailoring_agent
from app.core.metrics import AGENT_EXECUTIONS_TOTAL
from app.models.analysis import Analysis

logger = structlog.get_logger(__name__)

class Orchestrator:
    async def run_full_pipeline(
        self, raw_resume_text: str, raw_job_description: str, db_analysis: Analysis
    ) -> None:
        """
        Executes the entire NextRole AI pipeline sequentially.
        Adds pacing to avoid LLM rate limit triggers.
        """
        logger.info("Orchestrator starting full pipeline", analysis_id=str(db_analysis.id))

        try:
            candidate_profile = await resume_agent.analyze(raw_resume_text)
            db_analysis.candidate_profile = candidate_profile.model_dump()
            AGENT_EXECUTIONS_TOTAL.labels(agent_name="resume_agent", status="success").inc()
            await asyncio.sleep(0.5)

            job_requirements = await jd_agent.analyze(raw_job_description)
            db_analysis.job_requirements = job_requirements.model_dump()
            AGENT_EXECUTIONS_TOTAL.labels(agent_name="jd_agent", status="success").inc()
            await asyncio.sleep(0.5)
            skill_gap = await skill_gap_agent.analyze(
                candidate=candidate_profile, requirements=job_requirements
            )
            db_analysis.skill_gap_result = skill_gap.model_dump()
            AGENT_EXECUTIONS_TOTAL.labels(agent_name="skill_gap_agent", status="success").inc()
            await asyncio.sleep(0.5)
            tailoring = await tailoring_agent.analyze(
                candidate=candidate_profile, skill_gap=skill_gap
            )
            db_analysis.tailoring_suggestions = tailoring.model_dump()
            AGENT_EXECUTIONS_TOTAL.labels(agent_name="tailoring_agent", status="success").inc()
            await asyncio.sleep(0.5)

            interview_prep = await interview_agent.prepare(
                candidate=candidate_profile,
                requirements=job_requirements,
                skill_gap=skill_gap,
            )
            db_analysis.interview_preparation = interview_prep.model_dump()
            AGENT_EXECUTIONS_TOTAL.labels(agent_name="interview_agent", status="success").inc()
            await asyncio.sleep(0.5)
            battlecard = await battlecard_agent.prepare(
                candidate=candidate_profile,
                requirements=job_requirements,
                interview_prep=interview_prep,
            )
            db_analysis.battlecard = battlecard.model_dump()
            AGENT_EXECUTIONS_TOTAL.labels(agent_name="battlecard_agent", status="success").inc()

            db_analysis.status = "completed"
            logger.info("Orchestrator pipeline completed successfully")

        except Exception as e:
            logger.error("Pipeline failed", error=str(e), analysis_id=str(db_analysis.id))
            db_analysis.status = "failed"
            raise

orchestrator = Orchestrator()