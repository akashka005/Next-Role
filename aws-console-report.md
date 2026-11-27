# NextRole — AWS Console Live Walkthrough Cheat Sheet
## File: `aws-console-report.md` | Quick Presentation Cue Cards

Keep this 1-page guide open during your presentation. When you switch through your 5 AWS Console tabs, speak these exact bullet points to the evaluators.

---

### 🖥️ Tab 1: VPC Resource Map (Network Topology)
**Navigation:** `AWS Console ➔ VPC ➔ Your VPCs ➔ nextrole-production-vpc ➔ Resource Map`

#### 🎯 Points to Tell Evaluators:
- **Multi-AZ Availability**: *"Our VPC spans two Availability Zones (`us-east-1a` and `us-east-1b`) for high availability and disaster resilience."*
- **Strict 3-Tier Subnetting**: *"We segregated our network into 6 subnets across 3 distinct tiers: Public, Private Application, and Private Database."*
- **Zero-Ingress Security**: *"Workloads in the private subnets have zero public IP addresses—inbound access is only possible through our load balancer."*
- **Egress Routing**: *"Outbound calls to our Groq LLM API route securely through our NAT Gateway and Elastic IP."*

---

### 🖥️ Tab 2: Application Load Balancer & Path Rules (Routing)
**Navigation:** `AWS Console ➔ EC2 ➔ Load Balancers ➔ nextrole-production-alb ➔ Listeners and rules`

#### 🎯 Points to Tell Evaluators:
- **Layer-7 Intelligent Routing**: *"We configured Layer-7 path routing on HTTP port 80 to decouple microservices."*
- **Path Routing Split**:
  - `/api/*` & `/metrics` ➔ Routed to the **FastAPI Backend Target Group**.
  - Default `/` ➔ Routed to the **Frontend Web Target Group**.
- **Target Group Health Checking**: *"The ALB runs automated health checks every 15 seconds, automatically deregistering failing containers before users notice."*

---

### 🖥️ Tab 3: ECS Fargate & Horizontal Autoscaling (Compute)
**Navigation:** `AWS Console ➔ ECS ➔ nextrole-production-cluster ➔ Services ➔ Auto Scaling tab`

#### 🎯 Points to Tell Evaluators:
- **Serverless Micro-VMs**: *"We run our Dockerized services on AWS ECS Fargate, eliminating EC2 virtual machine patching and OS management."*
- **Zero-Downtime Rolling Updates**: *"Deployments enforce `minimumHealthyPercent = 100`, ensuring new containers pass health checks before old ones terminate."*
- **Dynamic Autoscaling**: *"Our target tracking policy monitors average CPU utilization at 70%, automatically scaling backend tasks from 2 up to 10 instances during traffic surges."*

---

### 🖥️ Tab 4: S3 Bucket Lifecycle Rules (Cloud Cost Optimization)
**Navigation:** `AWS Console ➔ S3 ➔ nextrole-production-resumes-5f2fdd8f ➔ Management tab`

#### 🎯 Points to Tell Evaluators:
- **Automated Storage Tiering**: *"We implemented a cloud cost optimization policy for candidate resume storage."*
- **Storage Lifecycle Transitions**:
  - **Day 0–30**: **S3 Standard** for fast access during candidate screening.
  - **Day 30–90**: Automatically moved to **Standard-IA (Infrequent Access)**, cutting costs by 40%.
  - **Day 90+**: Archived to **Amazon Glacier**, saving up to **80% on long-term cloud storage costs**.
- **Data Compliance**: *"AES-256 server-side encryption is enforced at rest with public access completely blocked."*

---

### 🖥️ Tab 5: CloudWatch Container Insights & Logs (Observability)
**Navigation:** `AWS Console ➔ CloudWatch ➔ Container Insights ➔ nextrole-production-cluster`

#### 🎯 Points to Tell Evaluators:
- **Live Infrastructure Diagnostics**: *"Container Insights provides real-time telemetry across our cluster for CPU utilization, memory consumption, and network I/O."*
- **Agentless Monitoring**: *"Because Fargate is serverless, metrics are streamed directly from the hypervisor without installing heavy monitoring daemons on hosts."*
- **Centralized Structured Logging**: *(In CloudWatch Log Groups: `/ecs/nextrole-production-backend`)* *"All microservices output JSON structured logs directly to CloudWatch for auditing and debugging."*

---

## ⚡ 30-Second Rapid-Fire Summary (Wrap-Up Line):

> *"To summarize: NextRole demonstrates a complete production-grade DevOps lifecycle. We provisioned a 3-tier multi-AZ VPC via Terraform, deployed serverless containers on ECS Fargate behind an intelligent ALB, instrumented real-time CloudWatch and Prometheus observability, and engineered automated S3 Glacier lifecycle tiering to reduce cloud operating costs by 80%."*
