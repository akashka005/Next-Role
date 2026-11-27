<div align="center">

# ⚡ NextRole
### Production-Grade AI Career Intelligence & Multi-Agent Orchestration Platform
**Cloud-Native Microservices Architecture • Multi-AZ AWS Infrastructure • Shift-Left DevSecOps • Enterprise Observability**

[![AWS ECS Fargate](https://img.shields.io/badge/Compute-AWS%20ECS%20Fargate-FF9900?style=for-the-badge&logo=amazonecs&logoColor=white)](https://aws.amazon.com/fargate/)
[![Terraform IaC](https://img.shields.io/badge/IaC-Terraform-7B42BC?style=for-the-badge&logo=terraform&logoColor=white)](https://www.terraform.io/)
[![FastAPI](https://img.shields.io/badge/Backend-FastAPI%20Async-009688?style=for-the-badge&logo=fastapi&logoColor=white)](https://fastapi.tiangolo.com/)
[![React 18](https://img.shields.io/badge/Frontend-React%2018%20%2B%20Vite-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://reactjs.org/)
[![PostgreSQL](https://img.shields.io/badge/Database-RDS%20Postgres%2015-336791?style=for-the-badge&logo=postgresql&logoColor=white)](https://www.postgresql.org/)
[![Prometheus](https://img.shields.io/badge/Monitoring-Prometheus-E6522C?style=for-the-badge&logo=prometheus&logoColor=white)](https://prometheus.io/)
[![Grafana](https://img.shields.io/badge/Observability-Grafana-F46800?style=for-the-badge&logo=grafana&logoColor=white)](https://grafana.com/)
[![DevSecOps](https://img.shields.io/badge/Security-Trivy%20%7C%20Bandit%20%7C%20Gitleaks-red?style=for-the-badge&logo=shield&logoColor=white)](https://github.com/akashka005/Next-Role)

[Live S3 Portal](http://nextrole-production-assets-5f2fdd8f.s3-website-us-east-1.amazonaws.com) • [Live ALB Ingress](http://nextrole-production-alb-258431559.us-east-1.elb.amazonaws.com) • [Architecture](#-cloud-native-production-architecture) • [DevOps Curriculum](#-university-devops-curriculum-units-i--vi) • [Quickstart](#-local-quickstart)

</div>

---

## 🌟 Executive Overview

**NextRole** is an enterprise-grade Career Intelligence Platform powered by a **6-Agent Autonomous AI Orchestration Engine**. It evaluates candidate engineering profiles against real-time job specifications, projects targeted 90-day learning trajectories, benchmarks technical skill gaps, and synthesizes role-specific interview battlecards with STAR behavioral frameworks.

Beyond its application capabilities, **NextRole is an end-to-end demonstration of production DevOps engineering**, deployed across multi-AZ AWS infrastructure using Infrastructure as Code (Terraform), protected by shift-left DevSecOps gates (Gitleaks, Bandit, Trivy), and monitored via distributed Prometheus and Grafana telemetry.

---

## 🤖 The 6-Agent AI Orchestration Engine

The core intelligence layer coordinates 6 specialized agents through asynchronous microservices:

```mermaid
flowchart LR
    A[Candidate Resume] --> Agent1[1. Resume Intake Agent]
    B[Job Specification] --> Agent2[2. Job Spec Parser]
    Agent1 & Agent2 --> Agent3[3. Skill Gap & Fit Matrix Agent]
    Agent3 --> Agent4[4. Trajectory Roadmap Agent]
    Agent3 --> Agent5[5. Interview Battlecard Studio]
    Agent4 & Agent5 --> Agent6[6. Executive Synthesis Agent]
    Agent6 --> Output[Interactive Dossier & Readiness Score]
```

1. **Resume Intake & Extraction Agent**: Ingests multi-format resumes (`PDF`, `DOCX`, `TXT`) using PyMuPDF and python-docx, parsing text while extracting structured skill ontologies.
2. **Job Specification Parser Agent**: Deconstructs job listings into hard competencies, behavioral expectations, and organizational context.
3. **Skill Gap & Fit Matrix Agent**: Performs multi-dimensional comparative matrix evaluations across verified strengths, bridging requirements, and critical gaps.
4. **90-Day Trajectory Roadmap Agent**: Formulates day-by-day learning milestones with resource roadmaps for rapid role onboarding.
5. **Interview Battlecard Studio Agent**: Formulates tailored defense cards featuring high-probability technical questions, STAR impact stories, and objection counters.
6. **Executive Synthesis Agent**: Computes the final calculated readiness fit score (`0–100%`) and bundles full reporting dossiers.

---

## 🏛️ Cloud-Native Production Architecture

The platform runs on an enterprise **3-Tier Multi-AZ VPC topology** provisioned via Terraform in AWS `us-east-1`:

```
                                      PUBLIC INTERNET
                                             │
                             ┌───────────────┴───────────────┐
                             │  AWS Application Load Balancer│
                             └───────────────┬───────────────┘
                                             │ (HTTP :80)
                    ┌────────────────────────┴────────────────────────┐
                    │ Path: /                                         │ Path: /api/*, /metrics
                    ▼                                                 ▼
          ┌──────────────────┐                              ┌──────────────────┐
          │  Frontend Target │                              │  Backend Target  │
          │  Group (:80)     │                              │  Group (:8001/80)│
          └─────────┬────────┘                              └─────────┬────────┘
                    │                                                 │
        ════════════╪═════════════════════════════════════════════════╪════════════ (VPC Boundary)
                    │                                                 │
        [Public Subnets (us-east-1a / us-east-1b)]                    │
        ├─ Internet Gateway (IGW)                                     │
        └─ NAT Gateway (Elastic IP)                                   │
                                                                      │
        [Private Application Subnets (Zero Ingress from Public IP)]   │
        ├─ ECS Fargate: Frontend Nginx Web Nodes ◄────────────────────┘
        └─ ECS Fargate: Backend FastAPI Agent Pods
                    │                               │
                    ▼ (Outbound via NAT Gateway)    ▼ (Port 5432)
             ┌─────────────┐               ┌─────────────────────────────────┐
             │ Groq AI API │               │ Multi-AZ RDS PostgreSQL 15      │
             └─────────────┘               │ (Private Database Subnets)      │
                                           └─────────────────────────────────┘
```

---

## 📚 University DevOps Curriculum (Units I – VI)

NextRole directly demonstrates all 6 core domains of modern DevOps and Cloud Computing:

### 🌐 Unit I: Cloud Infrastructure & Networking
- **Multi-AZ High Availability**: Deployed across 2 Availability Zones (`us-east-1a` & `us-east-1b`) for 99.99% uptime with zero single point of failure.
- **3-Tier Network Isolation**:
  - `Public Subnets (10.0.0.0/24, 10.0.1.0/24)`: Ingress ALB and NAT Gateway.
  - `Private App Subnets (10.0.10.0/24, 10.0.11.0/24)`: ECS Fargate container workloads (`assign_public_ip = false`).
  - `Private DB Subnets (10.0.20.0/24, 10.0.21.0/24)`: Multi-AZ PostgreSQL RDS instances with no internet routing.
- **Controlled Egress**: Egress NAT Gateway with an Elastic IP allows backend tasks to query Groq LLM APIs securely without public IP exposure.

### 📦 Unit II: Containerization & Infrastructure as Code (IaC)
- **Containerization**: Multi-stage Docker builds. Frontend compiles React static bundles into a lightweight `nginx:alpine` image; backend packages `python:3.11-slim` with compiled C-extensions for PostgreSQL.
- **Serverless Orchestration**: AWS ECS Fargate serverless cluster (`nextrole-production-cluster`) eliminating host OS patching and manual instance scaling.
- **Comparative IaC**:
  - **Terraform** (`terraform/`): 9 modularized declarative HCL files managing VPC, IAM, S3, RDS, ALB, and ECS with `create_before_destroy` lifecycle guarantees.
  - **CloudFormation** (`cloudformation/nextrole-stack.yaml`): Side-by-side native AWS CloudFormation stack implementation.

### 🔄 Unit III: Continuous Integration & Deployment (CI/CD)
- **GitHub Actions Pipeline** (`.github/workflows/devsecops-ci-cd.yml`):
  - `lint-and-test`: Automated unit testing with Pytest and ESLint.
  - `security-sast`: Bandit static code vulnerability analysis.
  - `secret-scan`: Gitleaks commit validation.
  - `docker-build-and-scan`: Trivy CVE container vulnerability scans.
  - `deploy-ecs`: Automated rolling deployment with zero downtime (`minimumHealthyPercent = 100`).
- **Enterprise Jenkins Pipeline** (`Jenkinsfile`): Declarative multi-stage pipeline utilizing isolated Docker build agents and Slack/email notification hooks.

### 📈 Unit IV: Monitoring & Observability
- **Prometheus Telemetry**: Scrapes metrics on `/metrics` every 15s following the **RED Method** (Rate, Errors, Duration).
- **Custom Business & AI Domain Metrics** (`app/core/metrics.py`):
  - `nextrole_resumes_uploaded_total{file_type}`: Resume intake counter by extension.
  - `nextrole_agent_invocations_total{agent_name}`: Individual execution frequency per AI agent.
  - `nextrole_pipeline_duration_seconds`: Histogram measuring end-to-end multi-agent processing latency.
- **Proactive Alertmanager Rules** (`monitoring/prometheus/alert.rules.yml`): Alerts on error rates > 5% (`HighErrorRateAlert`) and P95 latency > 30s (`SlowAIPipeline`).
- **Visual Dashboards**: Pre-provisioned Grafana operational dashboards (`monitoring/grafana/dashboards/nextrole-overview.json`) + AWS CloudWatch Container Insights.

### 🛡️ Unit V: Shift-Left DevSecOps & Cloud Security
- **Commit-Time Secret Scanning**: Gitleaks enforces `.gitleaks.toml` rules preventing accidental check-ins of AWS credentials or API tokens.
- **Static Application Security Testing (SAST)**: Bandit scans the Python Abstract Syntax Tree (AST) for insecure crypto, SQL injection, and unsafe deserialization.
- **Container Vulnerability Scanning**: Trivy evaluates container OS packages and dependencies against active CVE databases.
- **Cloud Hardening**: Strict least-privilege IAM roles, S3 Block Public Access, and AES-256 Server-Side Encryption at rest.

### 💰 Unit VI: Cloud-Native & Cloud Cost Optimization
- **12-Factor App Compliance**: Strict externalization of environment variables, stateless execution, port binding, and disposable process lifecycles.
- **Horizontal Autoscaling**: AWS App Auto Scaling policy tracking average CPU utilization at **70%**, scaling backend tasks dynamically from **2 tasks (minimum HA)** up to **10 tasks**.
- **S3 Glacier Storage Tiering**:
  - `0–30 Days`: S3 Standard (instant retrieval for active candidates).
  - `30–90 Days`: S3 Standard-IA (Infrequent Access, saving 40%).
  - `90+ Days`: Archived to AWS Glacier (saving up to **80% on cloud storage expenditure**).

---

## 📁 Repository Structure

```tree
.
├── .github/
│   └── workflows/
│       └── devsecops-ci-cd.yml      # Automated GitHub Actions CI/CD pipeline
├── cloudformation/
│   └── nextrole-stack.yaml          # AWS CloudFormation native infrastructure stack
├── devsecops/
│   ├── .gitleaks.toml               # Gitleaks secret scanning rules
│   ├── bandit.yaml                  # Bandit Python AST security rules
│   └── README.md                    # DevSecOps scanning documentation
├── frontend/                        # React 18 + Vite + TailwindCSS SPA
│   ├── Dockerfile                   # Multi-stage production container build
│   ├── nginx.conf                   # Reverse proxy & client-side routing config
│   ├── src/
│   │   ├── agents/                  # Client-side multi-agent simulation engine
│   │   ├── components/              # UI components, Dossier cards, & Radars
│   │   └── lib/                     # API client & health check orchestration
│   └── package.json
├── monitoring/                      # Prometheus & Grafana Observability Suite
│   ├── docker-compose.monitoring.yml# Local monitoring container stack
│   ├── prometheus/
│   │   ├── prometheus.yml           # Prometheus scrape configurations
│   │   └── alert.rules.yml          # Prometheus alert rules (HighErrorRate, etc.)
│   └── grafana/
│       ├── provisioning/            # Auto-provisioned datasources & dashboards
│       └── dashboards/
│           └── nextrole-overview.json# Custom NextRole visual Grafana dashboard
├── nextrole-backend/                # FastAPI Asynchronous Microservices Backend
│   ├── app/
│   │   ├── agents/                  # 6 Autonomous AI Agent implementations
│   │   ├── api/                     # REST API v1 endpoints
│   │   ├── core/                    # Settings, Logging, & Custom Prometheus Metrics
│   │   ├── db/                      # SQLAlchemy & asyncpg database sessions
│   │   └── services/                # Groq LLM integration & resume parsers
│   ├── Dockerfile                   # Python 3.11-slim container specification
│   ├── requirements.txt             # Python production dependencies
│   └── tests/                       # Pytest unit & integration test suite
├── terraform/                       # Modular AWS Infrastructure as Code (HCL)
│   ├── alb.tf                       # Application Load Balancer & path routing rules
│   ├── ecs.tf                       # ECS Fargate cluster, task definitions, & autoscaling
│   ├── rds.tf                       # Multi-AZ PostgreSQL 15 database instance
│   ├── s3.tf                        # S3 buckets, website hosting, & Glacier lifecycle
│   ├── security_groups.tf           # Least-privilege chained security groups
│   ├── vpc.tf                       # 3-tier VPC with public/private subnets & NAT
│   ├── variables.tf                 # Input variables & parameter validations
│   ├── outputs.tf                   # Output DNS names & connection strings
│   └── versions.tf                  # AWS provider version requirements
├── Jenkinsfile                      # Enterprise declarative CI/CD pipeline
├── docker-compose.yml               # Local full-stack developer environment
├── aws-console-report.md            # AWS Console walkthrough presentation cue sheet
├── dev-report.md                    # Complete DevOps presentation defense guide
└── README.md                        # Master Project Documentation
```

---

## 🚀 Local Quickstart

### Prerequisites
- Node.js `20.x+` & npm
- Python `3.10+`
- Docker Desktop *(optional for container runs)*

### 1. Clone Repository
```bash
git clone https://github.com/akashka005/Next-Role.git
cd Next-Role
```

### 2. Launch FastAPI Backend
```bash
cd nextrole-backend
python -m venv venv

# Windows
.\venv\Scripts\Activate.ps1
# Linux/macOS
source venv/bin/activate

pip install -r requirements.txt
cp .env.example .env
# Edit .env and supply your GROQ_API_KEY
python -m uvicorn app.main:app --host 0.0.0.0 --port 8001 --reload
```

### 3. Launch React Frontend
```bash
cd ../frontend
npm install
npm run dev
```
Open **`http://localhost:3000`** in your browser. The UI automatically connects to the backend on port `8001`!

### 4. Launch Local Monitoring Stack (Prometheus & Grafana)
```bash
cd ../monitoring
docker compose -f docker-compose.monitoring.yml up -d
```
- **Prometheus UI**: `http://localhost:9090`
- **Grafana Dashboards**: `http://localhost:3001` (`admin` / `admin`)

---

## ☁️ AWS Cloud Deployment (Terraform)

Deploy the entire production infrastructure into your AWS account with a single command:

```bash
cd terraform

# 1. Configure variables
cp terraform.tfvars.example terraform.tfvars
# Update db_password and groq_api_key in terraform.tfvars

# 2. Initialize and deploy
terraform init
terraform plan
terraform apply -auto-approve
```

Terraform automatically provisions the VPC, creates the S3 buckets, configures the ALB with path routing, and spins up the ECS Fargate cluster.

### Cloud Teardown
To destroy all deployed AWS resources and avoid ongoing billing for the NAT Gateway and RDS:
```bash
terraform destroy -auto-approve
```

---

## 🛡️ DevSecOps Security Validation

Run our shift-left security toolchain locally prior to pushing code:

```bash
# 1. Secret scanning
gitleaks detect --config devsecops/.gitleaks.toml --verbose

# 2. Python SAST analysis
bandit -c devsecops/bandit.yaml -r nextrole-backend/app

# 3. Container vulnerability scanning
trivy image nextrole-backend:latest --severity HIGH,CRITICAL
```

---

## 👥 Contributors & Academic Credits

- **Author**: Akash ([@akashka005](https://github.com/akashka005))
- **Project**: NextRole Career Intelligence & DevOps Engineering Platform
- **Coursework**: Advanced DevOps & Cloud Computing (Units I – VI)

---

<div align="center">
Made with ❤️ for Scalable Cloud Systems & AI Career Intelligence
</div>
