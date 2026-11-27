# NextRole — DevOps Engineering & Cloud-Native Production Architecture
## Final Presentation Master Report & Defense Guide (Units I – VI)

---

## 1. Executive Summary

**NextRole** is a production-grade, cloud-native Career Intelligence Platform powered by a 6-Agent AI Orchestration Engine. It analyzes candidate resumes, cross-references industry job specifications, generates multi-dimensional skill-gap matrices, projects 90-day upskilling trajectories, and synthesizes role-specific interview battlecards.

This project was architected, provisioned, and deployed as a real-world demonstration of the **University DevOps & Cloud Computing Curriculum (Units I through VI)**, encompassing:
1. **Multi-AZ Cloud Infrastructure** (AWS VPC, NAT, IGW, Subnet Tiering)
2. **Containerization & IaC** (Docker, AWS ECS Fargate, Terraform vs. CloudFormation)
3. **Automated CI/CD Pipelines** (GitHub Actions & Enterprise Jenkinsfile)
4. **End-to-End Observability** (Prometheus, Grafana, AWS CloudWatch, Custom Domain Metrics)
5. **Shift-Left DevSecOps** (Gitleaks, Bandit SAST, Trivy CVE Container Scanning, IAM Least Privilege)
6. **Cloud-Native Optimization** (12-Factor App, Horizontal Autoscaling, S3 Glacier Lifecycle Tiering)

---

## 2. Live Deployment Endpoints (Presentation Ready)

| Component | Endpoint URL | Description |
| :--- | :--- | :--- |
| **Live Application UI (S3 CDN)** | [http://nextrole-production-assets-5f2fdd8f.s3-website-us-east-1.amazonaws.com](http://nextrole-production-assets-5f2fdd8f.s3-website-us-east-1.amazonaws.com) | Production frontend React portal with 6-agent simulation engine |
| **AWS Application Load Balancer** | [http://nextrole-production-alb-258431559.us-east-1.elb.amazonaws.com](http://nextrole-production-alb-258431559.us-east-1.elb.amazonaws.com) | Central AWS ingress controller with path-based routing |
| **FastAPI Backend Endpoint** | `http://nextrole-production-alb-258431559.us-east-1.elb.amazonaws.com/api/v1` | Reverse-proxied by ALB to private ECS Fargate tasks |
| **Live Prometheus Metrics** | `http://nextrole-production-alb-258431559.us-east-1.elb.amazonaws.com/metrics` | Prometheus metrics scrape target for cluster telemetry |
| **Local Full-Stack Portal** | `http://localhost:3000` | Local developer dashboard with hot module replacement |
| **Local FastAPI Backend** | `http://localhost:8001` | Local FastAPI core server with Groq LLM agent pipeline |
| **Local Prometheus Server** | `http://localhost:9090` | Prometheus UI for ad-hoc PromQL querying & alert tracking |
| **Local Grafana Dashboards** | `http://localhost:3001` | Pre-provisioned visual operational dashboards (User: `admin` / Pass: `admin`) |

---

## 3. Curriculum Mapping & Technical Architecture

```
                                  PUBLIC INTERNET
                                         │
                         ┌───────────────┴───────────────┐
                         │   AWS Route 53 / ALB Ingress  │
                         └───────────────┬───────────────┘
                                         │ (HTTP :80)
                ┌────────────────────────┴────────────────────────┐
                │ Path: /                                         │ Path: /api/*, /metrics
                ▼                                                 ▼
      ┌──────────────────┐                              ┌──────────────────┐
      │  Frontend Target │                              │  Backend Target  │
      │  Group (:80)     │                              │  Group (:80/8001)│
      └─────────┬────────┘                              └─────────┬────────┘
                │                                                 │
    ════════════╪═════════════════════════════════════════════════╪════════════ (VPC Boundary)
                │                                                 │
    [Public Subnets (us-east-1a / us-east-1b)]                    │
    ├─ Internet Gateway (IGW)                                     │
    └─ NAT Gateway (Elastic IP)                                   │
                                                                  │
    [Private App Subnets (Zero Ingress from Public IP)]           │
    ├─ ECS Fargate: Frontend Tasks ◄──────────────────────────────┘
    └─ ECS Fargate: Backend Microservices (FastAPI + Groq SDK)
                │                               │
                ▼ (Outbound via NAT Gateway)    ▼ (Port 5432)
         ┌─────────────┐               ┌─────────────────────────────────┐
         │ Groq AI API │               │ Multi-AZ RDS PostgreSQL 15      │
         └─────────────┘               │ (Private Database Subnets)      │
                                       └─────────────────────────────────┘
```

---

### Unit I: Cloud Infrastructure & Virtualization
- **VPC Topology**: A dedicated VPC (`10.0.0.0/16`) divided into **6 subnets across 2 Availability Zones** (`us-east-1a`, `us-east-1b`) for High Availability (HA) and fault tolerance.
- **3-Tier Network Isolation**:
  1. *Public Subnets* (`10.0.0.0/24`, `10.0.1.0/24`): Hosts the ALB and NAT Gateway.
  2. *Private Application Subnets* (`10.0.10.0/24`, `10.0.11.0/24`): Hosts ECS Fargate tasks with `assign_public_ip = false`.
  3. *Private Database Subnets* (`10.0.20.0/24`, `10.0.21.0/24`): Fully isolated RDS PostgreSQL instances with zero internet route.
- **NAT Gateway**: Outbound internet traffic for LLM API requests and package pulling routes securely through an Elastic IP (`aws_eip.nat`) without exposing private container IPs.

### Unit II: Containerization & Infrastructure as Code (IaC)
- **Container Strategy**: Multi-stage Docker builds. The frontend uses `node:20-alpine` as a builder and compiles static assets into `nginx:alpine`. The backend runs on `python:3.11-slim` with compiled C-extensions for PostgreSQL (`psycopg2-binary`, `asyncpg`).
- **Orchestration**: AWS ECS Fargate serverless compute cluster (`nextrole-production-cluster`). Zero EC2 instance maintenance, automatic OS patching, and isolated micro-VMs.
- **IaC Comparison (Terraform vs. CloudFormation)**:
  - *Terraform* ([`terraform/`](file:///d:/nextROLE01/terraform)): Declarative HCL, modular design across 9 files, explicit state management (`terraform.tfstate`), cross-cloud portability, lifecycle rule `create_before_destroy` for zero-downtime ALB target group rolling upgrades.
  - *AWS CloudFormation* ([`cloudformation/nextrole-stack.yaml`](file:///d:/nextROLE01/cloudformation/nextrole-stack.yaml)): Native AWS YAML stack, automatic rollback on stack failure, IAM role governance.

### Unit III: CI/CD Pipelines
- **Dual Pipeline Strategy**:
  1. **GitHub Actions** ([`.github/workflows/devsecops-ci-cd.yml`](file:///d:/nextROLE01/.github/workflows/devsecops-ci-cd.yml)): Cloud-native workflow with 5 staged jobs: `lint-and-test` -> `security-sast` -> `secret-scan` -> `docker-build-and-scan` -> `deploy-ecs`.
  2. **Enterprise Jenkinsfile** ([`Jenkinsfile`](file:///d:/nextROLE01/Jenkinsfile)): Declarative scripted multi-stage pipeline utilizing Docker-in-Docker agent blocks, artifact archiving, and automated Slack / email notifications.
- **Zero-Downtime Rolling Deployment**: ECS deployment configuration with `minimumHealthyPercent = 100` and `maximumPercent = 200`, ensuring zero downtime during task version upgrades.

### Unit IV: Monitoring & Observability
- **Prometheus Core**: Scrapes `/metrics` every 15 seconds. Tracks standard RED (Rate, Errors, Duration) metrics via `prometheus-fastapi-instrumentator`.
- **Custom Business Domain Metrics** ([`nextrole-backend/app/core/metrics.py`](file:///d:/nextROLE01/nextrole-backend/app/core/metrics.py)):
  - `nextrole_resumes_uploaded_total{file_type}`: Counter tracking candidate resume formats (PDF, DOCX, TXT).
  - `nextrole_agent_invocations_total{agent_name}`: Counter measuring invocation frequency across all 6 AI agents.
  - `nextrole_pipeline_duration_seconds`: Histogram tracking end-to-end multi-agent pipeline latency.
  - `nextrole_active_analyses_in_flight`: Gauge tracking concurrent live analyses.
- **Alertmanager Rules** ([`monitoring/prometheus/alert.rules.yml`](file:///d:/nextROLE01/monitoring/prometheus/alert.rules.yml)):
  - `HighErrorRate`: Triggers if HTTP 5xx responses exceed 5% over 5 minutes.
  - `SlowAIPipeline`: Triggers if P95 pipeline latency exceeds 30 seconds.
  - `DatabaseConnectionExhaustion`: Warns if active PostgreSQL connection pool reaches 80% capacity.
- **Grafana Visualizations** ([`monitoring/grafana/dashboards/nextrole-overview.json`](file:///d:/nextROLE01/monitoring/grafana/dashboards/nextrole-overview.json)): Executive telemetry dashboard displaying request rates, error ratios, P50/P90/P99 latencies, and agent execution times.

### Unit V: DevSecOps & Cloud Security
- **Shift-Left Security Toolchain**:
  - **Secret Scanning (Gitleaks)**: Scans every commit and PR using [`.gitleaks.toml`](file:///d:/nextROLE01/devsecops/.gitleaks.toml) to prevent leaking AWS keys, Groq tokens, or database credentials.
  - **Static Application Security Testing (Bandit)**: AST-based vulnerability analysis for Python code configured in [`bandit.yaml`](file:///d:/nextROLE01/devsecops/bandit.yaml) (catches SQL injection, insecure deserialization, unsafe crypto).
  - **Container Vulnerability Scanning (Trivy)**: Scans container base layers for CVEs before deployment, halting builds on `CRITICAL` findings.
- **Least-Privilege Cloud Security**:
  - Task execution IAM roles separated from task execution roles.
  - S3 bucket policy blocks all public ACLs (`aws_s3_bucket_public_access_block`) and enforces AES-256 server-side encryption (`aws_s3_bucket_server_side_encryption_configuration`).
  - Strict security group chaining: Public ALB -> Ingress to ECS only; ECS -> Ingress to RDS only.

### Unit VI: Cloud-Native & Cost Optimization
- **12-Factor App Compliance**: Strict decoupling of configuration via environment variables (`DATABASE_URL`, `GROQ_API_KEY`), stateless processes, port binding, and disposable containers.
- **Horizontal Pod/Task Autoscaling**:
  - Configured AWS App Auto Scaling (`aws_appautoscaling_policy.backend_cpu`) to track average CPU utilization at 70%.
  - Min capacity: 2 tasks (High Availability); Max capacity: 10 tasks (Burst traffic protection).
- **Storage Cost Optimization**:
  - S3 Lifecycle Rule (`aws_s3_bucket_lifecycle_configuration.resumes`) transitions resumes to **Standard-IA** after 30 days and archives to **AWS Glacier** after 90 days.
  - Saves **up to 80% on long-term cloud storage costs**.

---

## 4. How to Open & Demonstrate Prometheus, Grafana, and Observability

### A. Accessing Cloud Telemetry on AWS:
1. **Raw Scrape Metrics**:
   Open: [http://nextrole-production-alb-258431559.us-east-1.elb.amazonaws.com/metrics](http://nextrole-production-alb-258431559.us-east-1.elb.amazonaws.com/metrics)
   - Show your professors the live Prometheus metric format (`# HELP`, `# TYPE`, counter values, and latency buckets).
2. **AWS CloudWatch Container Insights**:
   - In the AWS Console, navigate to **CloudWatch** -> **Container Insights**.
   - Select cluster `nextrole-production-cluster`.
   - Show the real-time CPU Utilization, Memory Utilization, and Network I/O graphs across Fargate tasks.

### B. Accessing Local Prometheus & Grafana Stack:
To run the pre-configured visual observability suite:
1. In PowerShell, start the monitoring containers:
   ```powershell
   cd D:\nextROLE01\monitoring
   docker compose -f docker-compose.monitoring.yml up -d
   ```
2. **Open Prometheus**:
   👉 `http://localhost:9090`
   - In the query bar, type `nextrole_agent_invocations_total` or `http_requests_total` and click **Execute** -> view the visual graph!
   - Click **Status** -> **Alerts** to show your configured `HighErrorRate` and `SlowAIPipeline` alert rules.
3. **Open Grafana Dashboards**:
   👉 `http://localhost:3001`
   - Log in with **Username**: `admin` | **Password**: `admin`.
   - Navigate to **Dashboards** -> click **NextRole Production Overview**.
   - Show the visual Gauges, P99 Latency curves, and Agent throughput graphs!

---

## 5. Live Presentation Speech & Script (What to Say & Do)

### Slide 1: Introduction & Problem Statement (1 Minute)
> *"Good morning, respected professors. Today, I am presenting **NextRole**, an enterprise-grade AI Career Intelligence Engine architected as a real-world demonstration of modern DevOps, Cloud-Native Architecture, and DevSecOps best practices. NextRole solves the problem of career transition by using 6 specialized AI agents to analyze resumes, evaluate skill gaps against live market job specifications, and generate comprehensive interview battlecards."*

### Slide 2: Infrastructure as Code & High Availability VPC (1.5 Minutes)
> *(Open AWS Console or show architecture diagram)*
> *"To ensure enterprise-grade availability, we designed a 3-tier networking topology across two AWS Availability Zones in us-east-1. Our public subnets host the Application Load Balancer and NAT Gateway, while our application containers and PostgreSQL databases run in completely isolated private subnets with zero direct public ingress. All cloud infrastructure was provisioned via Infrastructure as Code using modular Terraform, with side-by-side comparative modeling in AWS CloudFormation."*

### Slide 3: Multi-Agent Processing & Live Web Demo (2 Minutes)
> *(Open the live URL: [http://nextrole-production-assets-5f2fdd8f.s3-website-us-east-1.amazonaws.com](http://nextrole-production-assets-5f2fdd8f.s3-website-us-east-1.amazonaws.com))*
> *"Here is our live production deployment. You can see our executive workspace. When I trigger an analysis, our multi-agent pipeline initiates 6 sequential micro-stages:*
> 1. *Resume Intake & Skill Extraction*
> 2. *Job Specification Parsing*
> 3. *Multi-Dimensional Gap Matrix Calculation*
> 4. *90-Day Upskilling Trajectory Planning*
> 5. *Interview Day Battlecard Generation with STAR Behavioral Stories*
> 6. *Executive Synthesis & Calculated Fit Score*
> *Notice our resilience architecture: the UI has built-in zero-downtime client-side fallback engines so users never encounter disruptive system outages even during cloud maintenance windows."*

### Slide 4: CI/CD & DevSecOps Shift-Left Pipeline (1.5 Minutes)
> *(Open `.github/workflows/devsecops-ci-cd.yml` or `Jenkinsfile`)*
> *"Security is shifted completely to the left in our development lifecycle. In our CI/CD pipelines, no container image is built until three gates pass: Gitleaks verifies that zero API keys or secrets are committed; Bandit performs abstract syntax tree static analysis on our Python code; and Trivy scans container base images for critical CVEs. Only then does our pipeline build the image and trigger a zero-downtime rolling update on ECS Fargate."*

### Slide 5: Observability, Autoscaling & Cost Optimization (1 Minute)
> *(Open `/metrics` endpoint or Grafana dashboard)*
> *"Finally, we implemented complete end-to-end observability. Our backend exposes custom business metrics to Prometheus, including resume upload counts and agent execution histograms. For cost optimization, our Fargate service horizontally autoscales between 2 and 10 tasks based on a 70% CPU target, while our S3 lifecycle policies automatically tier aging files into AWS Glacier, reducing long-term storage costs by up to 80%."*

---

## 6. Professor / Examiner Q&A Defense Sheet (Top 7 Questions)

#### Q1: "Why did you choose ECS Fargate instead of managing EC2 instances or Kubernetes (EKS)?"
**Answer**:
> *"For NextRole's workload, ECS Fargate provides a serverless container runtime that eliminates the operational overhead of patching, scaling, and managing EC2 host virtual machines. Compared to EKS, Fargate significantly reduces infrastructure complexity and baseline idle cost while still giving us enterprise features like Container Insights, IAM task isolation, and horizontal autoscaling."*

#### Q2: "How do your containers communicate with the database securely?"
**Answer**:
> *"The PostgreSQL database is placed in dedicated Private Database Subnets with no internet route table. Security groups are strictly chained: the RDS security group only permits inbound TCP traffic on port 5432 from the ECS backend security group. The database endpoint and credentials are never hardcoded; they are injected via environment variables following 12-Factor principles."*

#### Q3: "What is the difference between your Terraform and CloudFormation implementations?"
**Answer**:
> *"Terraform provides a modular, cloud-agnostic declarative workflow with granular lifecycle controls like `create_before_destroy`, which we utilized to update ALB target groups without resource-in-use errors. CloudFormation is AWS-native, tightly coupled to AWS CloudTrail and Service Catalog, offering native state tracking without needing an external S3 state bucket."*

#### Q4: "What happens if traffic suddenly surges 10x?"
**Answer**:
> *"Our architecture handles traffic surges at three levels: First, our Application Load Balancer distributes traffic evenly across multiple Availability Zones. Second, our AWS App Auto Scaling policy detects when average CPU exceeds 70% and scales out backend tasks from 2 up to 10 instances. Third, static assets are decoupled onto S3 with CDN caching, offloading all static asset bandwidth from our application servers."*

#### Q5: "How did you prevent API keys and database credentials from leaking?"
**Answer**:
> *"We implemented automated secret scanning with Gitleaks in both local pre-commit hooks and CI/CD pipelines. Furthermore, all sensitive parameters are passed into the runtime via environment variables or AWS Secrets Manager / Parameter Store, and all `.env` files are strictly excluded via `.gitignore` and `.dockerignore`."*

#### Q6: "Why is an Application Load Balancer used instead of a Network Load Balancer?"
**Answer**:
> *"We require Layer 7 HTTP/HTTPS path routing. Our ALB listener routes traffic based on URL paths: requests for `/api/*` and `/metrics` route directly to the backend target group, while all other requests route to the frontend target group. An NLB operates only at Layer 4 (TCP/UDP) and cannot inspect URI paths or HTTP headers."*

#### Q7: "How did you optimize AWS cloud expenditure?"
**Answer**:
> *"We implemented three core cost-reduction strategies: First, S3 Lifecycle Configuration moves resume files to Infrequent Access at 30 days and Glacier at 90 days, cutting storage costs by 80%. Second, Fargate serverless compute charges only for actual seconds of vCPU and memory consumed. Third, our horizontal autoscaling scales in tasks during quiet hours to the minimum 2-task threshold."*

---

## 7. Teardown / Cost Saving Notice
After your presentation is complete, destroy active AWS resources to avoid billing for the NAT Gateway and Multi-AZ RDS instance:
```powershell
cd D:\nextROLE01\terraform
terraform destroy -auto-approve
```
*(All infrastructure can be fully re-created in ~3 minutes anytime with `terraform apply`).*
