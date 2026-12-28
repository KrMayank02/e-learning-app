locals {
  services = ["frontend", "course-service", "enrollment-service"]
}

resource "aws_ecr_repository" "microservices" {
  for_each             = toset(local.services)
  name                 = "elearning/${each.key}"
  image_tag_mutability = "MUTABLE"
  force_delete         = true # Allows clean 'terraform destroy' even if images exist

  image_scanning_configuration {
    scan_on_push = true
  }
}
