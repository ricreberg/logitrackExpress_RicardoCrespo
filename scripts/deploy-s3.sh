#!/bin/sh
# publico dist/ como web estática en un bucket S3 del emulador de AWS
set -eu

BUCKET="${BUCKET:-logitrack-express}"
DIST_DIR="${DIST_DIR:-/dist}"

aws sts get-caller-identity

if ! aws s3api head-bucket --bucket "$BUCKET" >/dev/null 2>&1; then
  aws s3 mb "s3://$BUCKET"
fi

# un bucket nace privado como en AWS real, para una web hay que permitir la lectura
aws s3api put-public-access-block --bucket "$BUCKET" --public-access-block-configuration \
  BlockPublicAcls=true,IgnorePublicAcls=true,BlockPublicPolicy=false,RestrictPublicBuckets=false
aws s3api put-bucket-policy --bucket "$BUCKET" --policy \
  "{\"Version\":\"2012-10-17\",\"Statement\":[{\"Effect\":\"Allow\",\"Principal\":\"*\",\"Action\":\"s3:GetObject\",\"Resource\":\"arn:aws:s3:::$BUCKET/*\"}]}"
aws s3 website "s3://$BUCKET" --index-document index.html --error-document index.html
aws s3 sync "$DIST_DIR" "s3://$BUCKET" --delete --no-progress

aws s3 ls "s3://$BUCKET" --recursive --human-readable --summarize
echo "Web publicada en http://localhost:8089"
