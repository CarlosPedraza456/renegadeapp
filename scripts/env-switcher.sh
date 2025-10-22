#!/bin/sh

env=$1

targetFile=$PWD/.env
filePath=$PWD/.env.$1.full

echo REPLACING FILE ENVIRONMENT : "$1"
cp "$filePath" "$targetFile"

# Replace vite.config proxies
viteConfigFile=$PWD/vite.config.ts

if [ "$env" = "dev" ]; then
  NODE_ENV="development"
  echo "Replacing 'api' with 'api-develop' for production environment"
  sed -i '' 's/api.myrenegade.net/api-develop.myrenegade.net/g' "$viteConfigFile"
elif [ "$env" = "prod" ]; then
  NODE_ENV="production"
  echo "Replacing 'api-develop' with 'api' for development environment"
  sed -i '' 's/api-develop.myrenegade.net/api.myrenegade.net/g' "$viteConfigFile"
else
  echo "Invalid environment specified. Please specify 'dev' or 'prod'."
  exit 1
fi

echo "Environment setup complete."
