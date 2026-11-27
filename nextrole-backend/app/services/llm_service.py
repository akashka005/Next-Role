import json
from typing import Any, Dict, Type, TypeVar
import structlog
from groq import AsyncGroq
from pydantic import BaseModel
from app.core.config import settings
logger = structlog.get_logger(__name__)

T = TypeVar("T", bound=BaseModel)


class LLMService:
    def __init__(self):
        self.api_key = settings.GROQ_API_KEY
        self.model = settings.AI_MODEL
        self._client: AsyncGroq | None = None

        if self._is_real_api_key_configured():
            try:
                self._client = AsyncGroq(api_key=self.api_key)
            except Exception as e:
                logger.warning("Failed to initialize Groq client, using mock fallback", error=str(e))
                self._client = None

    def _is_real_api_key_configured(self) -> bool:
        return bool(self.api_key and not self.api_key.startswith("your_") and len(self.api_key) > 10)

    async def generate_structured_output(
        self, system_prompt: str, user_prompt: str, response_model: Type[T]
    ) -> T:
        if not self._is_real_api_key_configured() or self._client is None:
            logger.info(
                "No live Groq API key found. Providing structured mock response",
                response_model=response_model.__name__,
            )
            return self._generate_mock_output(response_model, user_prompt)

        logger.debug(
            "Calling Groq LLM for structured output",
            model=self.model,
            response_model=response_model.__name__,
        )

        schema_json = json.dumps(response_model.model_json_schema(), indent=2)
        augmented_system_prompt = (
            f"{system_prompt}\n\n"
            f"CRITICAL: You must return ONLY a JSON object that strictly adheres to the following JSON Schema:\n"
            f"```json\n{schema_json}\n```\n"
            f"Do not include any Markdown fences, explanations, or additional text outside the JSON object."
        )

        try:
            chat_completion = await self._client.chat.completions.create(
                messages=[
                    {"role": "system", "content": augmented_system_prompt},
                    {"role": "user", "content": user_prompt},
                ],
                model=self.model,
                temperature=0.1,
                response_format={"type": "json_object"},
            )

            response_content = chat_completion.choices[0].message.content
            if not response_content:
                raise ValueError("Received empty response from LLM")

            parsed_data = json.loads(response_content)
            return response_model.model_validate(parsed_data)

        except Exception as e:
            logger.error(
                "LLM generation failed, providing fallback output",
                error=str(e),
                response_model=response_model.__name__,
            )
            return self._generate_mock_output(response_model, user_prompt)

    def _generate_mock_output(self, response_model: Type[T], user_prompt: str) -> T:
        """Generates realistic structured responses matching the target Pydantic model."""
        name = response_model.__name__

        if name == "CandidateProfile":
            data = {
                "skills": ["Python", "FastAPI", "Docker", "PostgreSQL", "AWS", "Git", "REST APIs", "CI/CD"],
                "experience": [
                    {
                        "title": "Software Engineer",
                        "company": "Tech Innovations Inc.",
                        "duration": "2022 - Present",
                        "description": [
                            "Built high-throughput REST APIs using FastAPI and SQLAlchemy.",
                            "Containerized microservices with Docker and deployed on AWS EC2.",
                            "Automated testing and linting pipelines with GitHub Actions."
                        ]
                    }
                ],
                "projects": [
                    "Cloud-Native Distributed Task Queue with Redis and FastAPI",
                    "Automated DevOps Monitoring Dashboard with Prometheus & Grafana"
                ],
                "education": [
                    {
                        "degree": "B.S. in Computer Science",
                        "institution": "State University",
                        "year": "2022"
                    }
                ],
                "certifications": ["AWS Certified Solutions Architect - Associate"],
                "achievements": [
                    "Reduced API latency by 35% through query optimization and caching.",
                    "Mentored 4 junior developers on microservices architecture."
                ]
            }
        elif name == "JobRequirements":
            data = {
                "required_skills": ["Python", "FastAPI", "Docker", "PostgreSQL", "REST APIs"],
                "preferred_skills": ["Kubernetes", "Terraform", "Prometheus", "AWS ECS"],
                "programming_languages": ["Python", "SQL", "Bash"],
                "frameworks": ["FastAPI", "Pydantic", "SQLAlchemy", "pytest"],
                "cloud_technologies": ["AWS EC2", "AWS S3", "Docker", "Terraform"],
                "databases": ["PostgreSQL", "Redis"],
                "experience_requirements": ["2+ years building backend web applications with Python"],
                "responsibilities": [
                    "Design and implement scalable RESTful APIs",
                    "Collaborate with frontend engineers and DevOps on system integration",
                    "Write automated unit and integration tests"
                ],
                "qualifications": ["Bachelor's in Computer Science or equivalent practical experience"],
                "soft_skills": ["Problem Solving", "Team Collaboration", "Agile Mindset"]
            }
        elif name == "SkillGapResult":
            data = {
                "strong_matches": [
                    {"skill": "Python", "evidence": "Demonstrated 2+ years backend engineering experience with Python"},
                    {"skill": "FastAPI", "evidence": "Built high-throughput REST APIs using FastAPI and SQLAlchemy"},
                    {"skill": "Docker", "evidence": "Containerized microservices with Docker"}
                ],
                "partial_matches": [
                    {"skill": "AWS", "evidence": "Holds AWS Solutions Architect certification and basic EC2 experience, but lacks deep ECS/EKS evidence"}
                ],
                "missing_skills": [
                    {"skill": "Kubernetes", "importance": "Preferred for microservices orchestration in production"},
                    {"skill": "Terraform", "importance": "Preferred for Infrastructure as Code automation"}
                ],
                "recommendations": [
                    "Highlight production deployments of FastAPI microservices.",
                    "Add a small side-project demonstrating basic Terraform provisioning or Kubernetes deployment.",
                    "Emphasize experience with database query optimization."
                ]
            }
        elif name == "TailoringSuggestions":
            data = {
                "suggestions": [
                    {
                        "section": "Experience",
                        "original": "Built high-throughput REST APIs using FastAPI and SQLAlchemy.",
                        "suggested": "Architected and delivered low-latency RESTful microservices using FastAPI, SQLAlchemy, and PostgreSQL, cutting API response times by 35%.",
                        "reason": "Directly targets the job's focus on scalable backend architecture and measurable performance impact."
                    },
                    {
                        "section": "Skills",
                        "original": "Python, Docker, AWS",
                        "suggested": "Python (FastAPI, Pydantic, SQLAlchemy), Containerization (Docker, Docker Compose), Cloud & DevOps (AWS EC2, CI/CD)",
                        "reason": "Groups keywords into job-specific categories for better ATS visibility."
                    }
                ],
                "general_advice": [
                    "Place technical skills prominently at the top of the resume.",
                    "Quantify achievements in each experience bullet with metrics.",
                    "Ensure exact keywords from the JD (FastAPI, Docker, PostgreSQL) appear in context."
                ]
            }
        elif name == "InterviewPreparation":
            data = {
                "technical_questions": [
                    {
                        "question": "How does FastAPI leverage Python type hints and Pydantic for validation and performance?",
                        "rationale": "Assesses foundational mastery of FastAPI's core mechanics and async request handling.",
                        "expected_key_points": [
                            "Pydantic data validation and serialization",
                            "Automatic OpenAPI/Swagger generation",
                            "Starlette-based ASGI asynchronous execution model"
                        ]
                    },
                    {
                        "question": "Explain how you handle connection pooling and transaction rollbacks with async SQLAlchemy.",
                        "rationale": "Verifies practical database management skills under concurrent backend load.",
                        "expected_key_points": [
                            "AsyncEngine and async_sessionmaker configuration",
                            "Context manager error handling and rollbacks",
                            "Connection pool sizing (pool_size and max_overflow)"
                        ]
                    }
                ],
                "behavioral_questions": [
                    {
                        "question": "Describe a time when a production service you deployed experienced an outage or high latency. How did you diagnose and resolve it?",
                        "rationale": "Tests debugging under pressure, root cause analysis, and post-mortem reflection.",
                        "expected_key_points": [
                            "Use of logs and monitoring metrics to isolate the bottleneck",
                            "Systematic rollback or hotfix implementation",
                            "Long-term prevention (automated testing, alerts)"
                        ]
                    }
                ],
                "project_questions": [
                    {
                        "question": "Walk us through the architecture of your Cloud-Native Task Queue project. Why did you choose Redis over a message broker like RabbitMQ?",
                        "rationale": "Evaluates architectural decision-making and awareness of trade-offs.",
                        "expected_key_points": [
                            "In-memory throughput vs persistent queue guarantees",
                            "Simplicity of Redis streams/lists for the specific workload",
                            "Worker failure recovery mechanisms"
                        ]
                    }
                ]
            }
        elif name == "InterviewBattlecard":
            data = {
                "role": "Backend / DevOps Engineer",
                "top_skills": ["Python", "FastAPI", "Docker", "AWS", "PostgreSQL"],
                "projects_to_highlight": [
                    "Cloud-Native Distributed Task Queue with Redis and FastAPI",
                    "Automated DevOps Monitoring Dashboard with Prometheus & Grafana"
                ],
                "likely_questions": [
                    "Why did you choose FastAPI over Flask or Django for this architecture?",
                    "How do you configure multi-stage Docker builds for minimal container image sizes?",
                    "How do you design database schemas to prevent N+1 query bottlenecks in async endpoints?"
                ],
                "key_stories": [
                    {
                        "title": "Latency Reduction Challenge",
                        "problem": "Legacy API response times were spiking past 800ms during peak batch queries.",
                        "action": "Profiled slow queries using SQLAlchemy execution plans, added composite indexes, and implemented async Redis caching.",
                        "result": "Reduced 95th percentile latency by 35% and stabilized database CPU usage under 40%."
                    },
                    {
                        "title": "CI/CD Automation",
                        "problem": "Manual deployments led to configuration drift across environments.",
                        "action": "Built automated container build and verification pipelines using Docker and GitHub Actions.",
                        "result": "Zero-downtime releases with automated rollback on failed health checks."
                    }
                ],
                "last_minute_review": [
                    "FastAPI dependency injection (Depends) and lifespan handlers",
                    "ACID transactions with SQLAlchemy async session context managers",
                    "Docker healthchecks and multi-stage container optimization",
                    "Prometheus metrics scraping (/metrics) and rate-limiting principles"
                ]
            }
        else:
            data = {}

        return response_model.model_validate(data)
llm_service = LLMService()