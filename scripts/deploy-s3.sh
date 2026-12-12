#!/bin/sh
# publico dist/ como web estática en un bucket S3 (LocalStack en local y en CI)
set -eu

BUCKET="${BUCKET:-logitrack-express}"
ENDPOINT="${AWS_ENDPOINT_URL:-http://localhost:4566}"
DIST_DIR="${DIST_DIR:-dist}"

if ! aws --endpoint-url "$ENDPOINT" s3api head-bucket --bucket "$BUCKET" 2>/dev/null; then
  aws --endpoint-url "$ENDPOINT" s3 mb "s3://$BUCKET"
fi
aws --endpoint-url "$ENDPOINT" s3 website "s3://$BUCKET" --index-document index.html --error-document index.html
aws --endpoint-url "$ENDPOINT" s3 sync "$DIST_DIR" "s3://$BUCKET" --delete

echo "Web publicada en http://$BUCKET.s3-website.localhost.localstack.cloud:4566/"
