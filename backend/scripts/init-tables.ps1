$Endpoint = "http://localhost:4566"
$Region = "us-east-1"

aws --endpoint-url $Endpoint dynamodb create-table `
  --table-name Fields `
  --attribute-definitions AttributeName=id,AttributeType=S `
  --key-schema AttributeName=id,KeyType=HASH `
  --billing-mode PAY_PER_REQUEST `
  --region $Region

aws --endpoint-url $Endpoint dynamodb create-table `
  --table-name Readings `
  --attribute-definitions AttributeName=fieldId,AttributeType=S AttributeName=ts,AttributeType=S `
  --key-schema AttributeName=fieldId,KeyType=HASH AttributeName=ts,KeyType=RANGE `
  --billing-mode PAY_PER_REQUEST `
  --region $Region

aws --endpoint-url $Endpoint dynamodb create-table `
  --table-name Alerts `
  --attribute-definitions AttributeName=fieldId,AttributeType=S AttributeName=ts,AttributeType=S `
  --key-schema AttributeName=fieldId,KeyType=HASH AttributeName=ts,KeyType=RANGE `
  --billing-mode PAY_PER_REQUEST `
  --region $Region

aws --endpoint-url $Endpoint dynamodb list-tables

