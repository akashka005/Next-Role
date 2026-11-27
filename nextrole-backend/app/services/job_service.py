import structlog
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.future import select
from app.core.metrics import JOBS_CREATED_TOTAL
from app.models.job import Job
from app.schemas.job import JobCreate
logger = structlog.get_logger(__name__)


class JobService:
    async def create_job(self, job_in: JobCreate, db: AsyncSession) -> Job:
        logger.info("Creating job record")
        job = Job(
            title=job_in.title,
            company=job_in.company,
            description=job_in.description,
        )
        db.add(job)
        await db.commit()
        await db.refresh(job)
        JOBS_CREATED_TOTAL.inc()
        return job


job_service = JobService()
