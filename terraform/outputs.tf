output "alb_dns_name" {
  description = "Public Load Balancer URL for accessing NextRole web application"
  value       = "http://${aws_lb.main.dns_name}"
}

output "api_endpoint" {
  description = "Direct NextRole FastAPI backend endpoint"
  value       = "http://${aws_lb.main.dns_name}/api/v1"
}

output "metrics_endpoint" {
  description = "Public Prometheus metrics endpoint"
  value       = "http://${aws_lb.main.dns_name}/metrics"
}

output "rds_endpoint" {
  description = "Private PostgreSQL database connection endpoint"
  value       = aws_db_instance.postgres.endpoint
  sensitive   = true
}

output "s3_bucket_name" {
  description = "Name of the secure S3 resume storage bucket"
  value       = aws_s3_bucket.resumes.bucket
}

output "ecs_cluster_name" {
  description = "ECS Fargate Cluster Name"
  value       = aws_ecs_cluster.main.name
}

output "website_s3_url" {
  description = "Direct AWS S3 Static Website URL for NextRole Frontend"
  value       = "http://${aws_s3_bucket_website_configuration.frontend_assets.website_endpoint}"
}