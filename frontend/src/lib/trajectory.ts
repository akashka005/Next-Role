import { AnalysisResponse, SkillGapMissing, SkillGapMatch } from '../types/analysis';

export interface TrajectoryProject {
  id: string;
  title: string;
  tagline: string;
  bridgesSkill: string;
  difficulty: 'Intermediate' | 'Advanced' | 'Staff-Level';
  estimatedEffort: string;
  architecture: string[];
  techStack: string[];
  resumeBulletToUnlock: string;
}

export interface TrajectoryCertification {
  id: string;
  name: string;
  issuer: string;
  examCode: string;
  difficulty: 'Moderate' | 'High' | 'Expert';
  estimatedHours: number;
  bridgesSkill: string;
  recruiterImpact: 'High Priority' | 'Recommended' | 'Bonus';
  whyItMatters: string;
}

export interface CompensationBand {
  percentile: 'P50' | 'P75' | 'P90';
  baseSalary: string;
  equityAnnual: string;
  totalComp: string;
  framing: string;
}

export interface CareerTrajectoryData {
  currentTier: {
    title: string;
    level: string;
    experienceYears: number;
  };
  targetHorizon: {
    title: string;
    level: string;
    timelineEstimate: string;
  };
  nextHorizon: {
    title: string;
    level: string;
    focusAreas: string[];
  };
  bridgeProjects: TrajectoryProject[];
  certifications: TrajectoryCertification[];
  compensationBands: CompensationBand[];
  negotiationTalkingPoints: string[];
}

export function generateCareerTrajectory(analysis: AnalysisResponse): CareerTrajectoryData {
  const role = analysis.battlecard?.role || 'Senior Backend Engineer';
  const missingSkills = analysis.skill_gap_result?.missing_skills || [];
  const partialMatches = analysis.skill_gap_result?.partial_matches || [];
  const isDevOps = role.toLowerCase().includes('devops') || role.toLowerCase().includes('sre');
  const isAI = role.toLowerCase().includes('ai') || role.toLowerCase().includes('machine learning') || role.toLowerCase().includes('fullstack ai');
  const bridgeProjects: TrajectoryProject[] = isAI
    ? [
        {
          id: 'proj-1',
          title: 'Hybrid Vector & BM25 Re-Ranking Engine',
          tagline: 'High-throughput semantic search pipeline with reciprocal rank fusion (RRF).',
          bridgesSkill: 'Vector Databases & Hybrid Keyword Search',
          difficulty: 'Staff-Level',
          estimatedEffort: '2–3 weeks (15–20 hours)',
          architecture: [
            'Async FastAPI ingestion worker with chunking and token budget guards',
            'Qdrant or pgvector dual-index storage with HNSW clustering',
            'Cross-encoder re-ranking step serving P99 < 85ms on CPU instances',
          ],
          techStack: ['Python', 'FastAPI', 'pgvector', 'vLLM', 'Docker'],
          resumeBulletToUnlock:
            'Architected distributed hybrid retrieval engine combining BM25 keyword matching with pgvector embeddings, slashing retrieval hallucination rate by 34% across 2M knowledge chunks.',
        },
        {
          id: 'proj-2',
          title: 'Streaming Multi-Agent Orchestration Protocol',
          tagline: 'Event-driven agent consensus engine with WebSocket real-time token streams.',
          bridgesSkill: 'Multi-Agent Evaluation & Streaming Architecture',
          difficulty: 'Advanced',
          estimatedEffort: '1–2 weeks (10–12 hours)',
          architecture: [
            'Server-Sent Events (SSE) and WebSocket duplex coordinator',
            'Structured output validation using Pydantic v2 JSON schema enforcement',
            'Automated synthetic benchmark evaluation runner measuring tool-call fidelity',
          ],
          techStack: ['TypeScript', 'FastAPI', 'Redis Pub/Sub', 'WebSocket'],
          resumeBulletToUnlock:
            'Engineered resilient multi-agent execution pipeline with strict Pydantic JSON validation and sub-20ms first-chunk streaming delivery over Redis Pub/Sub.',
        },
        {
          id: 'proj-3',
          title: 'Cost & Latency Gateway for Frontier LLMs',
          tagline: 'Reverse proxy with semantic caching and dynamic fallback cascades.',
          bridgesSkill: 'Inference Latency & Budget Optimization',
          difficulty: 'Intermediate',
          estimatedEffort: '1 week (6–8 hours)',
          architecture: [
            'Sliding window token-bucket rate limiter with cost accounting per tenant',
            'Redis semantic embedding similarity cache to bypass redundant LLM invocations',
            'Circuit-breaker failover across primary and fallback cloud inference endpoints',
          ],
          techStack: ['Go / Python', 'Redis', 'OpenTelemetry', 'Docker'],
          resumeBulletToUnlock:
            'Deployed edge inference caching proxy utilizing vector similarity thresholds, reducing API spend by 28% and eliminating endpoint timeout spikes during provider degradation.',
        },
      ]
    : isDevOps
    ? [
        {
          id: 'proj-1',
          title: 'Zero-Downtime Multi-Cloud Kubernetes GitOps Fleet',
          tagline: 'Automated ArgoCD sync across multi-region clusters with canary rollback.',
          bridgesSkill: 'Multi-Cluster Orchestration & GitOps',
          difficulty: 'Staff-Level',
          estimatedEffort: '2–3 weeks (16–20 hours)',
          architecture: [
            'Modular OpenTofu/Terraform infrastructure-as-code for AWS EKS & GCP GKE',
            'ArgoCD application sets with progressive Flagger canary analysis and Prometheus health checks',
            'Automated MTLS mutual encryption using Linkerd service mesh',
          ],
          techStack: ['Kubernetes', 'ArgoCD', 'Terraform', 'Prometheus', 'Helm'],
          resumeBulletToUnlock:
            'Orchestrated multi-region Kubernetes GitOps fleet across AWS and GCP using ArgoCD and Flagger, automating progressive canary rollouts with zero-downtime rollback triggers.',
        },
        {
          id: 'proj-2',
          title: 'eBPF-Powered Kubernetes Network Observability Probe',
          tagline: 'Kernel-level TCP socket tracing and DNS latency anomaly detection.',
          bridgesSkill: 'eBPF Kernel Tracing & Network Reliability',
          difficulty: 'Advanced',
          estimatedEffort: '2 weeks (12–15 hours)',
          architecture: [
            'C/Go eBPF hook monitoring socket lifecycle and SYN-ACK packet drops',
            'Prometheus exporter outputting P99 socket latency per pod namespace',
            'Grafana dashboard alert suite for inter-pod packet drop anomaly alerts',
          ],
          techStack: ['eBPF', 'Go', 'Linux Kernel', 'Prometheus', 'Grafana'],
          resumeBulletToUnlock:
            'Authored custom eBPF socket monitoring daemon capturing kernel-level TCP latency metrics, accelerating root-cause discovery for pod-to-pod network degradation from 45 min to < 3 min.',
        },
        {
          id: 'proj-3',
          title: 'Chaos Engineering Failover Simulator for Stateful Sets',
          tagline: 'Automated network partition and disk saturation chaos test suite.',
          bridgesSkill: 'Disaster Recovery Automation & Chaos Testing',
          difficulty: 'Intermediate',
          estimatedEffort: '1 week (8–10 hours)',
          architecture: [
            'Chaos Mesh scenario engine targeting Kafka and PostgreSQL replica pods',
            'Automated split-brain prevention test runner validating quorum leases',
            'Automated post-test verification report generator with SLA delta calculations',
          ],
          techStack: ['Chaos Mesh', 'Bash / Python', 'Kafka', 'PostgreSQL'],
          resumeBulletToUnlock:
            'Implemented automated chaos engineering pipeline simulating split-brain network partitions, verifying sub-15s failover and zero data corruption across stateful database replicas.',
        },
      ]
    : [
        {
          id: 'proj-1',
          title: 'Distributed Transaction Ledger with Two-Phase CDC',
          tagline: 'Fault-tolerant financial settlement pipeline with automated reconciliation.',
          bridgesSkill: 'Financial Reconciliation Batch Tooling & Audit Controls',
          difficulty: 'Staff-Level',
          estimatedEffort: '2–3 weeks (15–20 hours)',
          architecture: [
            'Asynchronous transaction engine with two-phase commit state machine',
            'Debezium PostgreSQL Change Data Capture (CDC) streaming into Kafka',
            'End-of-day discrepancy reconciliation batch engine with automated ledger ledger diffing',
          ],
          techStack: ['Python (asyncio)', 'FastAPI', 'PostgreSQL', 'Kafka', 'Debezium'],
          resumeBulletToUnlock:
            'Engineered event-driven financial reconciliation worker using Debezium CDC and Kafka, auditing over 5M daily ledger entries and identifying transactional discrepancies with automated rollback.',
        },
        {
          id: 'proj-2',
          title: 'Zero-Allocation High-Throughput Rate Limiter in Go/Python',
          tagline: 'Distributed sliding-window algorithm with Redis cluster Lua script atomicity.',
          bridgesSkill: 'Advanced Concurrency & Low-Latency API Guardrails',
          difficulty: 'Advanced',
          estimatedEffort: '1–2 weeks (10–12 hours)',
          architecture: [
            'Dual-tier token bucket: in-memory local ring buffer + Redis cluster fallback',
            'Atomic Lua evaluation scripts eliminating race conditions under 50k RPS',
            'Prometheus metrics exporter tracking dropped packets and client quota exhaustion',
          ],
          techStack: ['Go', 'Python', 'Redis', 'Lua', 'Prometheus'],
          resumeBulletToUnlock:
            'Architected distributed sliding-window rate limiting middleware sustaining 50,000 requests/sec with < 0.8ms P99 evaluation overhead, shielding downstream services from traffic spikes.',
        },
        {
          id: 'proj-3',
          title: 'OpenTelemetry Distributed Trace Context Propagator',
          tagline: 'Trace context baggage injection across HTTP, gRPC, and Kafka boundaries.',
          bridgesSkill: 'OpenTelemetry & End-to-End Distributed Tracing',
          difficulty: 'Intermediate',
          estimatedEffort: '1 week (8–10 hours)',
          architecture: [
            'W3C trace context header injection for outbound HTTP and Kafka message headers',
            'Automatic span correlation linking asynchronous consumers to originating HTTP request',
            'Span filter middleware to sample 100% of errors while keeping P99 telemetry volume bounded',
          ],
          techStack: ['FastAPI', 'OpenTelemetry SDK', 'Jaeger', 'Kafka'],
          resumeBulletToUnlock:
            'Integrated end-to-end W3C trace propagation across async Kafka worker fleets and REST endpoints, unlocking full-graph distributed request tracing with 100% error-path capture.',
        },
      ];
  const certifications: TrajectoryCertification[] = isDevOps
    ? [
        {
          id: 'cert-1',
          name: 'Certified Kubernetes Security Specialist (CKS)',
          issuer: 'Cloud Native Computing Foundation (CNCF)',
          examCode: 'CKS',
          difficulty: 'Expert',
          estimatedHours: 60,
          bridgesSkill: 'Kubernetes Cluster Hardening & Policy Enforcement',
          recruiterImpact: 'High Priority',
          whyItMatters:
            'Gold standard for Senior/Staff infrastructure roles; demonstrates practical mastery of RBAC, pod security admission, and container runtime auditing.',
        },
        {
          id: 'cert-2',
          name: 'AWS Certified Solutions Architect – Professional',
          issuer: 'Amazon Web Services',
          examCode: 'SAP-C02',
          difficulty: 'High',
          estimatedHours: 80,
          bridgesSkill: 'Multi-Region High Availability & Cloud Cost Governance',
          recruiterImpact: 'High Priority',
          whyItMatters:
            'Signals deep architectural capability in designing fault-tolerant multi-account enterprise clouds.',
        },
        {
          id: 'cert-3',
          name: 'HashiCorp Certified: Terraform Associate',
          issuer: 'HashiCorp',
          examCode: '003',
          difficulty: 'Moderate',
          estimatedHours: 25,
          bridgesSkill: 'Infrastructure as Code & State Management',
          recruiterImpact: 'Recommended',
          whyItMatters:
            'Validates reproducible IaC modular design and clean state file handling across CI/CD pipelines.',
        },
      ]
    : isAI
    ? [
        {
          id: 'cert-1',
          name: 'AWS Certified Machine Learning – Specialty',
          issuer: 'Amazon Web Services',
          examCode: 'MLS-C01',
          difficulty: 'High',
          estimatedHours: 75,
          bridgesSkill: 'Production ML Pipelines & Model Serving Infrastructure',
          recruiterImpact: 'High Priority',
          whyItMatters:
            'Verifies production model hosting, endpoint autoscaling, latency tuning, and feature store integration.',
        },
        {
          id: 'cert-2',
          name: 'Google Cloud Professional Machine Learning Engineer',
          issuer: 'Google Cloud',
          examCode: 'PMLE',
          difficulty: 'High',
          estimatedHours: 70,
          bridgesSkill: 'Vertex AI & Distributed Inference',
          recruiterImpact: 'High Priority',
          whyItMatters:
            'Validates scalable data pipelines, embedding storage, and continuous model monitoring in enterprise clouds.',
        },
      ]
    : [
        {
          id: 'cert-1',
          name: 'AWS Certified Solutions Architect – Professional',
          issuer: 'Amazon Web Services',
          examCode: 'SAP-C02',
          difficulty: 'High',
          estimatedHours: 80,
          bridgesSkill: 'Distributed Systems Architecture & AWS Multi-AZ Resiliency',
          recruiterImpact: 'High Priority',
          whyItMatters:
            'Advances your Associate certification to Professional level, proving enterprise-grade systems design capability.',
        },
        {
          id: 'cert-2',
          name: 'Confluent Certified Developer for Apache Kafka (CCDAK)',
          issuer: 'Confluent',
          examCode: 'CCDAK',
          difficulty: 'High',
          estimatedHours: 45,
          bridgesSkill: 'Kafka Consumer Tuning, Partition Strategies & Exactly-Once Semantics',
          recruiterImpact: 'Recommended',
          whyItMatters:
            'Concrete verification of the 18,000 RPS Kafka consumer optimization claims on your resume.',
        },
        {
          id: 'cert-3',
          name: 'CKA: Certified Kubernetes Administrator',
          issuer: 'Linux Foundation / CNCF',
          examCode: 'CKA',
          difficulty: 'High',
          estimatedHours: 55,
          bridgesSkill: 'Production Container Orchestration & Ingress Networking',
          recruiterImpact: 'Recommended',
          whyItMatters:
            'Hands-on performance-based exam demonstrating production cluster debugging and network policy expertise.',
        },
      ];
  const compensationBands: CompensationBand[] = [
    {
      percentile: 'P50',
      baseSalary: '$185,000',
      equityAnnual: '$65,000',
      totalComp: '$250,000',
      framing: 'Standard market midpoint for Senior Distributed Systems Engineers in Tier-1 metros.',
    },
    {
      percentile: 'P75',
      baseSalary: '$210,000',
      equityAnnual: '$110,000',
      totalComp: '$320,000',
      framing: 'Competitive offer for candidates demonstrating verified sub-50ms P99 latency impact and high-concurrency ownership.',
    },
    {
      percentile: 'P90',
      baseSalary: '$235,000',
      equityAnnual: '$165,000',
      totalComp: '$400,000+',
      framing: 'Top-of-market Staff-equivalent package with multi-cloud scaling and cross-functional architectural ownership.',
    },
  ];

  const negotiationTalkingPoints = [
    'Anchor on business risk mitigation: Highlight your proven track record eliminating double-charge defects across $120M monthly financial transaction volume.',
    'Quantify P99 efficiency gains: Cite how cutting P99 latency from 320ms to 48ms directly reduced server footprint and cloud compute expense.',
    'Highlight on-call leadership: Emphasize your < 12 minute Mean Time to Resolution (MTTR) as evidence of tier-1 production reliability.',
    'Leverage competing counter-framing: Position yourself as an immediate Day-1 Staff-level contributor capable of leading architectural RFCs without onboarding ramp-up.',
  ];

  return {
    currentTier: {
      title: 'Senior Software Engineer',
      level: 'L5 Equivalent',
      experienceYears: 6,
    },
    targetHorizon: {
      title: role,
      level: 'L5+ / Senior II',
      timelineEstimate: 'Immediate Candidate (High Fit: 75–88%)',
    },
    nextHorizon: {
      title: 'Staff / Principal Infrastructure Architect',
      level: 'L6 / L7 Executive Track',
      focusAreas: [
        'Organization-wide Distributed Consensus Standards',
        'Multi-Region Fault-Domain Isolation',
        'Engineering Cost Governance & Zero-Downtime Migration',
        'Technical Mentorship & RFC Governance',
      ],
    },
    bridgeProjects,
    certifications,
    compensationBands,
    negotiationTalkingPoints,
  };
}