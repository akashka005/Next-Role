from fastapi import APIRouter
from app.core.config import settings
router = APIRouter()
@router.get("/health", tags=["monitoring"])
async def health_check():
    """Returns application health status."""
    return {
        "status": "healthy",
        "app_name": settings.APP_NAME,
        "version": settings.APP_VERSION,
        "environment": settings.ENVIRONMENT,
    }