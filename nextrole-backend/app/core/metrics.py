from prometheus_client import Counter, Histogram
RESUME_UPLOADS_TOTAL = Counter(
    "nextrole_resumes_uploaded_total",
    "Total number of resume documents uploaded",
    ["file_type", "status"],
)

RESUME_FILE_SIZE_BYTES = Histogram(
    "nextrole_resume_file_size_bytes",
    "Size of uploaded resumes in bytes",
    buckets=[10_000, 50_000, 100_000, 250_000, 500_000, 1_000_000, 5_000_000, 10_000_000],
)
JOBS_CREATED_TOTAL = Counter(
    "nextrole_jobs_created_total",
    "Total target job descriptions submitted",
)
AI_ANALYSES_TOTAL = Counter(
    "nextrole_ai_analyses_total",
    "Total multi-agent analyses executed",
    ["status"],
)
AI_PIPELINE_DURATION_SECONDS = Histogram(
    "nextrole_ai_pipeline_duration_seconds",
    "Time taken to execute the full 6-agent AI analysis pipeline in seconds",
    buckets=[1.0, 3.0, 5.0, 8.0, 12.0, 16.0, 20.0, 30.0, 60.0],
)

AGENT_EXECUTIONS_TOTAL = Counter(
    "nextrole_agent_executions_total",
    "Total executions per individual AI agent in the pipeline",
    ["agent_name", "status"],
)

SKILL_MATCH_PERCENTAGE = Histogram(
    "nextrole_skill_match_percentage",
    "Calibrated candidate skill match score percentage against job requirements",
    buckets=[10, 25, 40, 50, 60, 70, 80, 90, 100],
)