from contextlib import asynccontextmanager
import structlog
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from prometheus_fastapi_instrumentator import Instrumentator
from app.api.router import api_router
from app.core.config import settings
from app.core.logging import configure_logging
from app.db.database import create_tables
logger = structlog.get_logger(__name__)
@asynccontextmanager
async def lifespan(app: FastAPI):
    configure_logging()
    logger.info(
        "NextRole backend starting",
        version=settings.APP_VERSION,
        environment=settings.ENVIRONMENT,
    )
    try:
        await create_tables()
        logger.info("Database tables verified")
    except Exception as exc:
        logger.warning(
            "Database connection not available on startup (will connect when DB is running)",
            error=str(exc),
        )

    yield

    logger.info("NextRole backend shutting down")
def create_application() -> FastAPI:
    application = FastAPI(
        title=settings.APP_NAME,
        version=settings.APP_VERSION,
        description=settings.APP_DESCRIPTION,
        docs_url="/docs",
        redoc_url="/redoc",
        openapi_url="/openapi.json",
        lifespan=lifespan,
    )
    application.add_middleware(
        CORSMiddleware,
        allow_origins=settings.CORS_ORIGINS,
        allow_credentials=True,
        allow_methods=["*"],
        allow_headers=["*"],
    )
    Instrumentator(
        should_group_status_codes=False,
        should_ignore_untemplated=True,
        should_instrument_requests_inprogress=True,
    ).instrument(application).expose(application, endpoint="/metrics")
    application.include_router(api_router, prefix="/api/v1")
    return application
app = create_application()