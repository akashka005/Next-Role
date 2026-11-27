variable "aws_region" {
  description = "Target AWS deployment region"
  type        = string
  default     = "us-east-1"
}

variable "environment" {
  description = "Target deployment environment (development, staging, production)"
  type        = string
  default     = "production"
}

variable "app_name" {
  description = "Application and resource naming prefix"
  type        = string
  default     = "nextrole"
}

variable "vpc_cidr" {
  description = "CIDR block for the production VPC"
  type        = string
  default     = "10.0.0.0/16"
}

variable "az_count" {
  description = "Number of Availability Zones for High Availability (HA)"
  type        = number
  default     = 2
}
variable "backend_image" {
  description = "Docker image URI for NextRole FastAPI Backend"
  type        = string
  default     = "ghcr.io/nextrole/backend:latest"
}

variable "frontend_image" {
  description = "Docker image URI for NextRole Frontend"
  type        = string
  default     = "ghcr.io/nextrole/frontend:latest"
}

variable "backend_cpu" {
  description = "CPU units for backend Fargate task (1024 = 1 vCPU)"
  type        = number
  default     = 1024
}

variable "backend_memory" {
  description = "Memory (in MB) for backend Fargate task"
  type        = number
  default     = 2048
}

variable "frontend_cpu" {
  description = "CPU units for frontend Fargate task"
  type        = number
  default     = 512
}

variable "frontend_memory" {
  description = "Memory (in MB) for frontend Fargate task"
  type        = number
  default     = 1024
}

variable "backend_desired_count" {
  description = "Initial number of running backend tasks"
  type        = number
  default     = 2
}

variable "frontend_desired_count" {
  description = "Initial number of running frontend tasks"
  type        = number
  default     = 2
}

variable "db_name" {
  description = "PostgreSQL Database Name"
  type        = string
  default     = "nextrole_db"
}

variable "db_user" {
  description = "PostgreSQL Master Username"
  type        = string
  default     = "nextrole_admin"
}

variable "db_password" {
  description = "PostgreSQL Master Password (must be overridden in production secrets)"
  type        = string
  sensitive   = true
  default     = "ChangeMeInProdSecure123!"
}

variable "db_instance_class" {
  description = "RDS instance size (cost-optimized db.t4g.micro for dev/staging, db.r6g.large for prod)"
  type        = string
  default     = "db.t4g.micro"
}

variable "groq_api_key" {
  description = "Groq Cloud LLM API Key (injected as an encrypted environment variable)"
  type        = string
  sensitive   = true
  default     = ""
}