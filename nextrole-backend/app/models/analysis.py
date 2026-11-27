import uuid
from datetime import datetime, timezone
from sqlalchemy import DateTime, JSON, String
from sqlalchemy.dialects.postgresql import UUID
from sqlalchemy.orm import Mapped, mapped_column
from app.db.database import Base
class Analysis(Base):
    __tablename__ = "analyses"

    id: Mapped[uuid.UUID] = mapped_column(
        UUID(as_uuid=True), primary_key=True, default=uuid.uuid4
    )
    resume_id: Mapped[uuid.UUID] = mapped_column(UUID(as_uuid=True), nullable=False)
    job_id: Mapped[uuid.UUID] = mapped_column(UUID(as_uuid=True), nullable=False)
    status: Mapped[str] = mapped_column(String(50), default="pending", nullable=False)
    candidate_profile: Mapped[dict | None] = mapped_column(JSON, nullable=True)
    job_requirements: Mapped[dict | None] = mapped_column(JSON, nullable=True)
    skill_gap_result: Mapped[dict | None] = mapped_column(JSON, nullable=True)
    tailoring_suggestions: Mapped[dict | None] = mapped_column(JSON, nullable=True)
    interview_preparation: Mapped[dict | None] = mapped_column(JSON, nullable=True)
    battlecard: Mapped[dict | None] = mapped_column(JSON, nullable=True)

    created_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True),
        default=lambda: datetime.now(timezone.utc),
        nullable=False,
    )
    completed_at: Mapped[datetime | None] = mapped_column(
        DateTime(timezone=True), nullable=True
    )
