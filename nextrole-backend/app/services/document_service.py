import os
from pathlib import Path
import fitz
import structlog
from docx import Document
logger = structlog.get_logger(__name__)
class DocumentService:
    @staticmethod
    def extract_text(file_path: str, content_type: str) -> str:
        logger.info("Extracting text", file_path=file_path)
        path = Path(file_path)
        if not path.exists():
            raise FileNotFoundError(f"File not found: {file_path}")

        ext = path.suffix.lower()
        
        try:
            if ext == ".pdf" or "pdf" in content_type:
                return DocumentService._extract_from_pdf(path)
            elif ext in [".docx", ".doc"] or "word" in content_type:
                return DocumentService._extract_from_docx(path)
            elif ext in [".txt", ".text"] or "text" in content_type:
                return path.read_text(encoding="utf-8", errors="ignore")
            else:
                raise ValueError(f"Unsupported file type: {ext}")
        except Exception as e:
            logger.error("Text extraction failed", error=str(e), file_path=file_path)
            raise

    @staticmethod
    def _extract_from_pdf(path: Path) -> str:
        text_content = []
        with fitz.open(str(path)) as doc:
            for page in doc:
                text_content.append(page.get_text())
        return "\n".join(text_content)

    @staticmethod
    def _extract_from_docx(path: Path) -> str:
        doc = Document(str(path))
        return "\n".join([paragraph.text for paragraph in doc.paragraphs])
document_service = DocumentService()