resource "random_id" "bucket_suffix" {
  byte_length = 4
}

resource "aws_s3_bucket" "resumes" {
  bucket        = "${var.app_name}-${var.environment}-resumes-${random_id.bucket_suffix.hex}"
  force_destroy = var.environment != "production"

  tags = {
    Name       = "${var.app_name}-${var.environment}-resumes"
    DataClass  = "Confidential"
    Compliance = "SOC2"
  }
}
resource "aws_s3_bucket_public_access_block" "resumes" {
  bucket = aws_s3_bucket.resumes.id

  block_public_acls       = true
  block_public_policy     = true
  ignore_public_acls      = true
  restrict_public_buckets = true
}

resource "aws_s3_bucket_server_side_encryption_configuration" "resumes" {
  bucket = aws_s3_bucket.resumes.id

  rule {
    apply_server_side_encryption_by_default {
      sse_algorithm = "AES256"
    }
  }
}
resource "aws_s3_bucket_versioning" "resumes" {
  bucket = aws_s3_bucket.resumes.id
  versioning_configuration {
    status = "Enabled"
  }
}

resource "aws_s3_bucket_lifecycle_configuration" "resumes" {
  bucket = aws_s3_bucket.resumes.id

  rule {
    id     = "archive-historical-resumes"
    status = "Enabled"

    filter {}

    transition {
      days          = 30
      storage_class = "STANDARD_IA"
    }

    transition {
      days          = 90
      storage_class = "GLACIER"
    }

    expiration {
      days = 365
    }
  }
}

resource "aws_s3_bucket" "frontend_assets" {
  bucket        = "${var.app_name}-${var.environment}-assets-${random_id.bucket_suffix.hex}"
  force_destroy = true

  tags = {
    Name = "${var.app_name}-${var.environment}-assets"
  }
}

resource "aws_s3_bucket_website_configuration" "frontend_assets" {
  bucket = aws_s3_bucket.frontend_assets.id

  index_document {
    suffix = "index.html"
  }

  error_document {
    key = "index.html"
  }
}

resource "aws_s3_bucket_public_access_block" "frontend_assets" {
  bucket = aws_s3_bucket.frontend_assets.id

  block_public_acls       = false
  block_public_policy     = false
  ignore_public_acls      = false
  restrict_public_buckets = false
}

resource "aws_s3_bucket_policy" "frontend_assets" {
  bucket     = aws_s3_bucket.frontend_assets.id
  depends_on = [aws_s3_bucket_public_access_block.frontend_assets]

  policy = jsonencode({
    Version = "2012-10-17"
    Statement = [{
      Sid       = "PublicReadGetObject"
      Effect    = "Allow"
      Principal = "*"
      Action    = "s3:GetObject"
      Resource  = "${aws_s3_bucket.frontend_assets.arn}/*"
    }]
  })
}

locals {
  mime_types = {
    "html" = "text/html"
    "css"  = "text/css"
    "js"   = "application/javascript"
    "json" = "application/json"
    "png"  = "image/png"
    "jpg"  = "image/jpeg"
    "svg"  = "image/svg+xml"
    "ico"  = "image/x-icon"
  }
}

resource "aws_s3_object" "frontend_static_files" {
  for_each     = fileset("${path.module}/../frontend/dist", "**/*")
  bucket       = aws_s3_bucket.frontend_assets.id
  key          = each.value
  source       = "${path.module}/../frontend/dist/${each.value}"
  etag         = filemd5("${path.module}/../frontend/dist/${each.value}")
  content_type = lookup(local.mime_types, split(".", each.value)[length(split(".", each.value)) - 1], "application/octet-stream")
}

resource "aws_s3_object" "frontend_bundle" {
  bucket       = aws_s3_bucket.frontend_assets.id
  key          = "frontend_dist.tar.gz"
  source       = "${path.module}/frontend_dist.tar.gz"
  etag         = filemd5("${path.module}/frontend_dist.tar.gz")
  content_type = "application/gzip"
}

resource "aws_s3_object" "frontend_nginx_conf" {
  bucket       = aws_s3_bucket.frontend_assets.id
  key          = "default.conf"
  source       = "${path.module}/../frontend/nginx.conf"
  etag         = filemd5("${path.module}/../frontend/nginx.conf")
  content_type = "text/plain"
}