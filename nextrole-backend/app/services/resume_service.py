import os
import shutil
import uuid
from pathlib import Path
import structlog
from fastapi import UploadFile
from sqlalchemy.ext.asyncio import AsyncSession
from app.core.config import settings
from app.core.metrics import RESUME_FILE_SIZE_BYTES, RESUME_UPLOADS_TOTAL
from app.models.resume import Resume
from app.services.document_service import document_service
logger = structlog.get_logger(__name__)


class ResumeService:
    def __init__(self):
        self.upload_dir = Path(settings.UPLOAD_DIR)
        self.upload_dir.mkdir(parents=True, exist_ok=True)

    async def process_upload(self, file: UploadFile, db: AsyncSession) -> Resume:
        file_ext = Path(file.filename or "unknown.pdf").suffix
        file_id = str(uuid.uuid4())
        safe_filename = f"{file_id}{file_ext}"
        file_path = self.upload_dir / safe_filename
        with open(file_path, "wb") as buffer:
            shutil.copyfileobj(file.file, buffer)

        file_size = os.path.getsize(file_path)
        logger.info("File saved", path=str(file_path), size=file_size)
        raw_text = document_service.extract_text(
            file_path=str(file_path), content_type=file.content_type or "application/pdf"
        )
        resume = Resume(
            filename=file.filename,
            file_path=str(file_path),
            file_size=file_size,
            content_type=file.content_type,
            raw_text=raw_text,
        )
        db.add(resume)
        await db.commit()
        await db.refresh(resume)
        file_ext_label = file_ext.lower().replace(".", "") if file_ext else "unknown"
        RESUME_UPLOADS_TOTAL.labels(file_type=file_ext_label, status="success").inc()
        RESUME_FILE_SIZE_BYTES.observe(file_size)
        return resume
resume_service = ResumeService()