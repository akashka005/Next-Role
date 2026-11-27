import { AnalysisResponse, JobDraft } from '../types/analysis';

export const SAMPLE_JOB_TEMPLATES: Record<string, JobDraft> = {
  backend: {
    title: 'Senior Backend / Python Engineer',
    company: 'Stripe / Scale Infrastructure',
    description: `We are seeking a Senior Backend Engineer to design and build high-throughput payment routing microservices. You will work on distributed transaction settlement, idempotent API architecture, and horizontal scaling under heavy financial workloads.

Key Responsibilities:
• Architect, build, and maintain mission-critical Python/FastAPI microservices processing 15k+ RPS.
• Design event-driven transactional pipelines using Apache Kafka, PostgreSQL, and Redis caching layers.
• Implement robust idempotency keys, zero-data-loss dead-letter queues, and distributed locking.
• Drive observability through OpenTelemetry, Prometheus metrics, and structured distributed tracing.
• Collaborate with security and compliance teams to ensure PCI-DSS Level 1 compliance.

Requirements:
• 5+ years of software engineering experience with deep Python expertise (FastAPI, asyncio, SQLAlchemy).
• Strong relational database design skills (PostgreSQL schema optimization, partitioning, indexing).
• Hands-on production experience with Docker, Kubernetes, and AWS (ECS/EKS, RDS, SQS).
• Proven track record debugging high-concurrency race conditions and P99 latency spikes.
• Excellent communication skills and strong engineering discipline (CI/CD, unit/integration testing).`,
  },
  devops: {
    title: 'DevOps / SRE Engineer',
    company: 'Vercel / Cloud Infrastructure',
    description: `Join our Infrastructure Reliability team to manage multi-region Kubernetes clusters, automated GitOps deployment pipelines, and global edge routing infrastructure.

Key Responsibilities:
• Maintain 99.99% availability across global Kubernetes infrastructure deployed on AWS and GCP.
• Build automated Terraform and OpenTofu infrastructure-as-code modules for multi-cloud provisioning.
• Implement GitOps workflows using ArgoCD, Helm, and GitHub Actions with automated canary deployments.
• Manage Prometheus, Thanos, Grafana, and Datadog monitoring suites with proactive SLO alerts.
• Lead blameless post-mortems and automate disaster recovery failover protocols.

Requirements:
• 4+ years of dedicated DevOps or SRE experience managing production Kubernetes at scale.
• Advanced proficiency in Linux systems engineering, network protocols (BGP, DNS, TLS), and eBPF.
• Deep expertise with Terraform/IaC, container runtimes (containerd), and service mesh (Istio/Linkerd).
• Familiarity with Golang or Python for custom operator and infrastructure automation scripting.`,
  },
  fullstack_ai: {
    title: 'Fullstack AI Engineer',
    company: 'Anthropic / Applied Research',
    description: `We are hiring a Fullstack AI Engineer to bridge frontier foundation models with high-velocity end-user applications. You will orchestrate LLM agents, optimize streaming evaluation pipelines, and construct responsive interfaces.

Key Responsibilities:
• Develop real-time agent workflows using TypeScript, Next.js/React, and Python FastAPI microservices.
• Integrate LLM APIs, prompt engineering protocols, structured JSON outputs, and embedding retrieval (RAG).
• Build high-performance vector search pipelines using Qdrant/pgvector with hybrid keyword re-ranking.
• Implement client-side streaming, WebSocket coordination, and optimistic UI updates for real-time inference.
• Optimize token budgets, latency SLAs, and evaluation benchmarks for LLM inference pipelines.

Requirements:
• 4+ years in software engineering with strong full-stack skills (TypeScript, React, Python, Node.js).
• Direct experience shipping LLM-powered applications in production with evaluation frameworks.
• Deep understanding of modern vector databases, embeddings, and context window management.
• Obsessive attention to craft, typography, responsive design, and smooth user interactions.`,
  },
};

export const DEMO_RESUME_TEXT = `ALEXANDER CHEN
Senior Software & Distributed Systems Engineer
San Francisco, CA • alex.chen.dev@example.com • github.com/alexchen-dev

SUMMARY:
Results-driven Senior Backend Engineer with 6+ years designing, deploying, and optimizing high-throughput distributed systems, microservices, and asynchronous pipelines. Proven track record leading core payment orchestration, slashing P99 latency by 45%, and architecting resilient services processing over $120M in monthly transactional volume.

CORE TECHNICAL SKILLS:
Languages: Python (Expert, asyncio, FastAPI), Go, TypeScript, SQL (PostgreSQL, MySQL)
Infrastructure & Cloud: AWS (EKS, RDS, S3, SQS), Docker, Kubernetes, Terraform, Redis, Kafka
Data & Reliability: Distributed Locking, Idempotency Engines, Prometheus, Grafana, OpenTelemetry, Datadog

PROFESSIONAL EXPERIENCE:

Senior Backend Engineer | PayStream Financial Technologies | 2022 - Present
• Spearheaded the re-architecture of the core transaction ledger from a monolithic Django application to asynchronous FastAPI microservices, reducing P99 latency from 320ms to 48ms.
• Designed and implemented distributed idempotency mechanisms and two-phase commit protocols across 14 payment gateway partners, eliminating financial double-charge bugs.
• Scaled Kafka event-streaming consumers to sustain 18,000 requests per second during Black Friday peak without packet loss or message queue lag.
• Championed infrastructure-as-code adoption using Terraform across 3 AWS environments, standardizing staging and production rollouts.

Backend Software Engineer | CloudVenture Solutions | 2019 - 2022
• Developed REST and gRPC internal services in Python and Go, powering analytics ingestion for 400+ enterprise B2B customers.
• Optimized complex PostgreSQL queries and partition keys, reducing query execution time by 60% and trimming monthly AWS RDS costs by $24,000.
• Built continuous integration and automated test suites with Pytest and GitHub Actions, boosting test coverage from 64% to 92%.
• Participated in on-call rotations, responding to Tier-1 infrastructure incidents with an average MTTR under 12 minutes.

KEY PROJECTS:
1. Distributed LLM Inference Router (Open Source):
   Built a high-performance Python/FastAPI reverse proxy that dynamically load-balances inference queries across local vLLM and remote cloud endpoints based on latency and token quotas.

2. Sentinel: Distributed Rate Limiter & Circuit Breaker:
   Engineered a Redis-backed sliding-window rate limiter library in Go/Python, supporting 50k OPS with sub-millisecond evaluation overhead.

EDUCATION:
B.S. in Computer Science | University of California, Berkeley | 2015 - 2019

CERTIFICATIONS:
AWS Certified Solutions Architect – Associate (2023)`;

export const DEMO_ANALYSIS_FIXTURE: AnalysisResponse = {
  id: "anls-94028471-demo",
  resume_id: "res-7721-alex-chen",
  job_id: "job-8834-stripe-backend",
  status: "completed",
  created_at: "2026-10-26T18:30:00Z",
  completed_at: "2026-10-26T18:30:14Z",
  candidate_profile: {
    skills: [
      "Python",
      "FastAPI",
      "asyncio",
      "PostgreSQL",
      "Kafka",
      "Redis",
      "Docker",
      "Kubernetes",
      "AWS",
      "Terraform",
      "Go",
      "TypeScript",
      "OpenTelemetry",
      "Prometheus",
      "Distributed Systems",
    ],
    experience: [
      {
        title: "Senior Backend Engineer",
        company: "PayStream Financial Technologies",
        duration: "2022 - Present",
        description: [
          "Re-architected core transaction ledger to asynchronous FastAPI microservices, cutting P99 latency by 85%.",
          "Designed distributed idempotency protocols across 14 payment partners eliminating double-charge anomalies.",
          "Scaled Kafka consumers to 18,000 RPS during peak transactional load.",
          "Implemented Terraform infrastructure-as-code for repeatable AWS deployments.",
        ],
      },
      {
        title: "Backend Software Engineer",
        company: "CloudVenture Solutions",
        duration: "2019 - 2022",
        description: [
          "Developed REST and gRPC microservices in Python and Go for high-velocity telemetry ingestion.",
          "Optimized PostgreSQL partitioning and indexing, saving $24k/year in cloud database provisioning.",
          "Established automated CI/CD pipeline achieving 92% automated test coverage.",
        ],
      },
    ],
    projects: [
      "Distributed LLM Inference Router (Python/FastAPI load-balancer with token quota tracking)",
      "Sentinel: Redis-backed sliding-window rate limiter & circuit breaker (Go/Python)",
      "High-throughput Transaction Settlement Engine (Kafka + PostgreSQL CDC)",
    ],
    education: [
      {
        degree: "B.S. in Computer Science",
        institution: "University of California, Berkeley",
        year: "2019",
      },
    ],
    certifications: [
      "AWS Certified Solutions Architect – Associate",
    ],
    achievements: [
      "Sustained zero data loss across $120M/mo transactional ledger over 3 years.",
      "Maintained <12 minute Mean Time to Resolution (MTTR) as primary Tier-1 on-call lead.",
    ],
  },
  job_requirements: {
    required_skills: [
      "Python",
      "FastAPI",
      "PostgreSQL",
      "Kafka",
      "Distributed Systems",
      "Docker",
      "Kubernetes",
    ],
    preferred_skills: [
      "PCI-DSS Compliance",
      "OpenTelemetry",
      "Idempotent API Design",
      "Terraform",
      "Go",
    ],
    programming_languages: [
      "Python",
      "SQL",
      "Go",
    ],
    frameworks: [
      "FastAPI",
      "SQLAlchemy",
      "asyncio",
      "Pytest",
    ],
    cloud_technologies: [
      "AWS (EKS, RDS, S3, SQS)",
      "Docker",
      "Kubernetes",
      "Terraform",
    ],
    databases: [
      "PostgreSQL",
      "Redis",
      "Kafka",
    ],
    experience_requirements: [
      "5+ years software engineering experience in backend infrastructure",
      "Proven track record scaling high-concurrency microservices",
    ],
    responsibilities: [
      "Architect mission-critical payment routing microservices handling 15k+ RPS",
      "Design event-driven transactional pipelines with Kafka and Redis",
      "Implement zero-data-loss dead letter queues and distributed locking",
      "Champion system observability and participate in on-call rotation",
    ],
    qualifications: [
      "B.S. in Computer Science or equivalent practical industry experience",
      "Demonstrated depth in systems design and database performance tuning",
    ],
    soft_skills: [
      "Cross-functional architectural communication",
      "Rigorous technical documentation & design reviews",
      "Blameless post-mortem culture leadership",
    ],
  },
  skill_gap_result: {
    strong_matches: [
      {
        skill: "Python / FastAPI",
        evidence: "Led production migration of core payment ledger to asynchronous FastAPI microservices with asyncio.",
      },
      {
        skill: "PostgreSQL & Database Optimization",
        evidence: "Optimized complex schema partitioning and index tuning at CloudVenture, cutting query latency by 60%.",
      },
      {
        skill: "Kafka & Event-Driven Architecture",
        evidence: "Tuned Kafka consumers sustaining 18,000 RPS during high-volume peak financial settlement periods.",
      },
      {
        skill: "Idempotent API Design & Resiliency",
        evidence: "Authored two-phase distributed idempotency keys across 14 payment gateways with zero double-charge anomalies.",
      },
      {
        skill: "AWS & Kubernetes",
        evidence: "AWS Certified Solutions Architect; managed EKS clusters and automated Terraform infrastructure.",
      },
    ],
    partial_matches: [
      {
        skill: "PCI-DSS Compliance & Audit Controls",
        evidence: "Handled secure financial transactional flows, but resume does not explicitly cite formal PCI-DSS Level 1 audit execution.",
      },
      {
        skill: "OpenTelemetry & Distributed Tracing",
        evidence: "Listed under skills and used Datadog/Prometheus, but lacks concrete bullet on trace propagation across service boundaries.",
      },
    ],
    missing_skills: [
      {
        skill: "Formal Financial Reconciliation Batch Tooling",
        importance: "Critical for end-of-day bank settlement verification and discrepancies audits.",
      },
    ],
    recommendations: [
      "Highlight your distributed transaction rollback mechanisms and idempotency guarantees upfront in your interview stories.",
      "Explicitly frame your telemetry experience around OpenTelemetry trace propagation and P99 latency SLA guardrails.",
      "Prepare a concise discussion on how you approach database connection pooling and deadlock detection under heavy concurrency.",
      "Draft a 2-minute architectural explanation of your Sentinel rate limiter and its Redis Lua script atomicity.",
    ],
  },
  tailoring_suggestions: {
    suggestions: [
      {
        section: "Professional Summary",
        original: "Results-driven Senior Backend Engineer with 6+ years designing, deploying, and optimizing high-throughput distributed systems...",
        suggested: "Staff-leaning Distributed Systems & Backend Engineer with 6+ years specializing in fault-tolerant financial microservices, high-throughput Kafka streaming (18k RPS), and sub-50ms API architecture in Python/FastAPI and AWS.",
        reason: "Directly mirrors the job title's focus on mission-critical microservice performance and transaction scale.",
      },
      {
        section: "PayStream Financial Experience - Bullet 1",
        original: "Spearheaded the re-architecture of the core transaction ledger from a monolithic Django application to asynchronous FastAPI microservices, reducing P99 latency from 320ms to 48ms.",
        suggested: "Architected high-throughput payment settlement microservices in FastAPI/asyncio, reducing P99 latency by 85% (320ms -> 48ms) while maintaining strict ACID compliance across $120M/mo transaction volume.",
        reason: "Emphasizes architectural ownership, specific latency metrics, and transactional integrity required by Stripe-scale teams.",
      },
      {
        section: "PayStream Financial Experience - Bullet 2",
        original: "Designed and implemented distributed idempotency mechanisms and two-phase commit protocols across 14 payment gateway partners, eliminating financial double-charge bugs.",
        suggested: "Engineered distributed idempotency engine using Redis locking and PostgreSQL sequence verification across 14 bank gateways, eliminating double-billing defects across millions of monthly events.",
        reason: "Specifies technical stack (Redis locking, sequence verification) and scale of defect elimination.",
      },
    ],
    general_advice: [
      "Ensure all latency numbers cite the 99th percentile (P99) rather than misleading averages.",
      "Be prepared to draw your idempotency state machine on a whiteboard during the technical screen.",
      "Review the trade-offs between distributed locks (Redlock) vs database advisory locks before discussing concurrency.",
    ],
  },
  interview_preparation: {
    technical_questions: [
      {
        question: "How do you design an idempotent payment processing endpoint that safely handles duplicate incoming webhooks from external providers?",
        rationale: "Evaluates production distributed systems knowledge, network race handling, and database consistency guarantees.",
        expected_key_points: [
          "Unique idempotency key extraction from headers or payload hash",
          "Atomic insertion or acquisition using Redis TTL or database unique constraint (INSERT ... ON CONFLICT)",
          "Handling IN_PROGRESS state to avoid parallel duplicate execution",
          "Caching final response payload to return identical response without reprocessing",
        ],
      },
      {
        question: "Walk through how you would scale a PostgreSQL database handling 15,000 write operations per second with minimal failover downtime.",
        rationale: "Assesses relational database scalability, partitioning, and replication trade-offs.",
        expected_key_points: [
          "Connection pooling architecture (PgBouncer in transaction mode)",
          "Time-based or hash-based table partitioning for ledger records",
          "Read-replica routing vs asynchronous write buffering via Kafka",
          "Write amplification minimization and index overhead management",
        ],
      },
      {
        question: "Explain the failure modes of Redis distributed locking (Redlock) under clock drift or GC pauses.",
        rationale: "Checks whether candidate understands subtle consensus flaws rather than blindly trusting libraries.",
        expected_key_points: [
          "Fencing tokens (Martin Kleppmann critique)",
          "Process pause or garbage collection pause causing lock expiration while critical section is still executing",
          "NTP clock jumps breaking TTL assumptions",
          "When to prefer PostgreSQL transactional serialization over Redis locks",
        ],
      },
    ],
    behavioral_questions: [
      {
        question: "Describe a critical production outage or data integrity incident you owned. How did you diagnose, resolve, and prevent recurrence?",
        rationale: "Evaluates incident command leadership, composure under pressure, and commitment to blameless culture.",
        expected_key_points: [
          "Situation: Quantify user impact and blast radius immediately",
          "Task: Triage and stabilize rather than making speculative edits",
          "Action: Clear customer communication, diagnostic rollback/mitigation",
          "Result: Permanent automated regression test, alert threshold fix, and published post-mortem",
        ],
      },
      {
        question: "Tell me about a time you strongly disagreed with a product manager or senior engineer on an architectural decision. How did you resolve it?",
        rationale: "Tests technical persuasion, data-backed consensus, and disagree-and-commit maturity.",
        expected_key_points: [
          "Focus on customer impact and engineering trade-offs rather than ego",
          "Prototype benchmark or concrete latency/cost model to quantify risk",
          "Active listening to validate their underlying business constraints",
          "Unified commitment to the finalized decision",
        ],
      },
    ],
    project_questions: [
      {
        question: "In your Sentinel Rate Limiter project, how did you balance sliding-window precision against Redis memory overhead?",
        rationale: "Digs into actual project claims to verify hands-on algorithmic and systems depth.",
        expected_key_points: [
          "Sorted set (ZSET) sliding-window approach vs token bucket Lua script trade-offs",
          "Memory footprint of timestamps under millions of active users",
          "Atomic execution via Redis EVAL/EVALSHA script",
          "Graceful degradation when Redis cluster is degraded",
        ],
      },
    ],
  },
  battlecard: {
    role: "Senior Backend / Distributed Systems Engineer",
    top_skills: [
      "Python / FastAPI Async",
      "Distributed Idempotency",
      "Kafka High-Throughput (18k RPS)",
      "PostgreSQL Partitioning",
      "System Observability (P99 SLAs)",
    ],
    projects_to_highlight: [
      "FastAPI Core Transaction Ledger Migration (PayStream)",
      "Distributed Idempotency Engine Across 14 Gateways",
      "Sentinel Redis Sliding-Window Rate Limiter (Open Source)",
    ],
    likely_questions: [
      "How do you design an idempotent API that survives concurrent retry storms?",
      "Explain your strategy for scaling PostgreSQL under 15k writes/sec.",
      "How do you handle Kafka consumer group rebalances without dropping state?",
      "Walk me through a blameless post-mortem for a high-severity production outage.",
      "What are the failure modes of distributed Redis locks and how do you protect against them?",
    ],
    key_stories: [
      {
        title: "Sub-50ms Transaction Ledger Modernization",
        problem: "Monolithic Django application suffered 320ms P99 latency and deadlock spikes under $120M monthly financial transaction volume.",
        action: "Designed asynchronous FastAPI microservices with connection-pooled SQLAlchemy, async PostgreSQL drivers, and dedicated read/write partitioning.",
        result: "Reduced P99 response times from 320ms to 48ms (85% reduction) and sustained zero downtime during peak seasonal traffic.",
      },
      {
        title: "Eliminating Multi-Gateway Double-Charges",
        problem: "Network timeouts between upstream payment providers caused uncoordinated retries, resulting in duplicate merchant charges.",
        action: "Implemented a distributed idempotency protocol with atomic Redis claim keys, database state verification, and response payload caching.",
        result: "Achieved 100% elimination of double-charge anomalies across 14 payment partners over 2+ consecutive years.",
      },
      {
        title: "Black Friday 18k RPS Kafka Traffic Spike",
        problem: "Sudden 5x surge in payment notification webhooks threatened to overwhelm downstream ledger storage workers.",
        action: "Reconfigured Kafka topic partition strategy, tuned consumer batching windows, and deployed horizontal pod autoscaling with custom consumer lag metrics.",
        result: "Processed over 45M messages with zero consumer lag, zero dropped events, and uninterrupted ledger balance consistency.",
      },
    ],
    last_minute_review: [
      "Review the 3 steps of your distributed idempotency protocol (Claim, Process, Commit).",
      "Keep P99 latency metrics front of mind: 320ms down to 48ms.",
      "Prepare your whiteboard diagram for Kafka partition key hashing.",
      "Remember to ask the interviewers about their current P99 SLA targets and on-call rotation health.",
      "Breathe, speak slowly, and frame trade-offs rather than searching for 'one right answer'.",
    ],
  },
};

export const DEMO_HISTORY_ITEMS: Array<{
  id: string;
  role: string;
  company: string;
  date: string;
  status: 'completed' | 'processing' | 'failed';
  matchRate: number;
}> = [
  {
    id: "anls-94028471-demo",
    role: "Senior Backend / Python Engineer",
    company: "Stripe",
    date: "2026-10-26",
    status: "completed",
    matchRate: 88,
  },
  {
    id: "anls-88192301-demo",
    role: "Staff Infrastructure Engineer",
    company: "Datadog",
    date: "2026-10-24",
    status: "completed",
    matchRate: 82,
  },
  {
    id: "anls-77401928-demo",
    role: "DevOps / SRE Lead",
    company: "Vercel",
    date: "2026-10-20",
    status: "completed",
    matchRate: 75,
  },
];
