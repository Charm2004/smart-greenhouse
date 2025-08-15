terraform {
  required_version = ">= 1.3.0"
  required_providers {
    aws = {
      source  = "hashicorp/aws"
      version = "~> 5.0"
    }
  }
}

provider "aws" {
  region = var.region
}

variable "region" { type = string }
variable "iot_endpoint" { type = string }
variable "project" { type = string  default = "smart-greenhouse" }
variable "email_alert" { type = string }

# DynamoDB table
resource "aws_dynamodb_table" "telemetry" {
  name         = "${var.project}-telemetry"
  billing_mode = "PAY_PER_REQUEST"
  hash_key     = "deviceId"
  range_key    = "timestamp"

  attribute { name = "deviceId"  type = "S" }
  attribute { name = "timestamp" type = "N" }
}

# SNS topic + subscription
resource "aws_sns_topic" "alerts" {
  name = "${var.project}-alerts"
}

resource "aws_sns_topic_subscription" "email" {
  topic_arn = aws_sns_topic.alerts.arn
  protocol  = "email"
  endpoint  = var.email_alert
}

# IAM role for Lambda
resource "aws_iam_role" "lambda_role" {
  name = "${var.project}-lambda-role"
  assume_role_policy = jsonencode({
    Version = "2012-10-17"
    Statement = [{
      Effect = "Allow"
      Principal = { Service = "lambda.amazonaws.com" }
      Action = "sts:AssumeRole"
    }]
  })
}

resource "aws_iam_role_policy_attachment" "basic_exec" {
  role       = aws_iam_role.lambda_role.name
  policy_arn = "arn:aws:iam::aws:policy/service-role/AWSLambdaBasicExecutionRole"
}

resource "aws_iam_policy" "lambda_policy" {
  name = "${var.project}-lambda-policy"
  policy = jsonencode({
    Version = "2012-10-17",
    Statement = [
      {
        Effect = "Allow",
        Action = ["sns:Publish"],
        Resource = aws_sns_topic.alerts.arn
      },
      {
        Effect = "Allow",
        Action = ["iot:Publish"],
        Resource = "*"
      }
    ]
  })
}

resource "aws_iam_role_policy_attachment" "attach_lambda_policy" {
  role       = aws_iam_role.lambda_role.name
  policy_arn = aws_iam_policy.lambda_policy.arn
}

# Lambda function (Node.js 20)
data "archive_file" "lambda_zip" {
  type        = "zip"
  source_dir  = "${path.module}/../lambda_automation"
  output_path = "${path.module}/lambda.zip"
}

resource "aws_lambda_function" "automation" {
  function_name = "${var.project}-automation"
  role          = aws_iam_role.lambda_role.arn
  handler       = "index.handler"
  runtime       = "nodejs20.x"
  filename      = data.archive_file.lambda_zip.output_path
  timeout       = 10

  environment {
    variables = {
      AWS_REGION      = var.region
      IOT_ENDPOINT    = var.iot_endpoint
      ALERT_TOPIC_ARN = aws_sns_topic.alerts.arn
    }
  }
}

# IoT rule: store to DynamoDB and invoke Lambda
resource "aws_iot_topic_rule" "telemetry_rule" {
  name        = "${var.project}-telemetry-rule"
  description = "Persist telemetry and trigger automation"
  enabled     = true
  sql         = "SELECT * FROM 'greenhouse/telemetry'"
  sql_version = "2016-03-23"

  dynamodbv2 {
    role_arn = aws_iam_role.lambda_role.arn
    put_item {
      table_name = aws_dynamodb_table.telemetry.name
    }
  }

  lambda {
    function_arn = aws_lambda_function.automation.arn
  }
}

output "dynamodb_table" { value = aws_dynamodb_table.telemetry.name }
output "sns_topic_arn"  { value = aws_sns_topic.alerts.arn }
output "lambda_name"    { value = aws_lambda_function.automation.function_name }
