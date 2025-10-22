#!/bin/bash
# Unified script to build Android/iOS apps in dev/prod environments.

# Exit immediately if a command exits with a non-zero status.
set -e

# Function to display usage
function show_help() {
  echo "Usage: ./scripts/build-native-app.sh [platform] [environment]"
  echo ""
  echo "Arguments:"
  echo "  platform        android | ios"
  echo "  environment     dev | prod"
  echo "  --help          Show this help message and exit"
  echo ""
  echo "Examples:"
  echo "  ./scripts/build.sh android dev"
  echo "  ./scripts/build.sh ios prod"
}

# Handle --help flag before other checks
if [[ "$1" == "--help" || "$1" == "-h" ]]; then
  show_help
  exit 0
fi

# Check if correct number of arguments are provided
if [ $# -ne 2 ]; then
  echo "Error: Invalid number of arguments."
  show_help
  exit 1
fi

PLATFORM=$1
ENV=$2

# define the project directory variable based on the selected platform
PROJECT_DIR=""
if [ "$PLATFORM" == "android" ]; then
  PROJECT_DIR="android"
elif [ "$PLATFORM" == "ios" ]; then
  PROJECT_DIR="ios/App"
fi

# Validate platform argument
if [[ "$PLATFORM" != "android" && "$PLATFORM" != "ios" ]]; then
  echo "Error: Invalid platform. Use 'android' or 'ios'."
  show_help
  exit 1
fi

# Validate environment argument
if [[ "$ENV" != "dev" && "$ENV" != "prod" ]]; then
  echo "Error: Invalid environment. Use 'dev' or 'prod'."
  show_help
  exit 1
fi

echo "Starting $PLATFORM build in $ENV environment..."

# Step 1: Switch environment
bash ./scripts/env-switcher.sh "$ENV"

# Step 2: Set npm client to pnpm
ionic config set -g npmClient pnpm

# Step 3: switch google-services
if [ "$PLATFORM" == "android" ]; then
  GOOGLE_SERVICES_PATH="google-services/$PLATFORM/$ENV/google-services.json"
  DESTINATION_PATH="google-services.json"
elif [ "$PLATFORM" == "ios" ]; then
  GOOGLE_SERVICES_PATH="google-services/$PLATFORM/$ENV/GoogleService-Info.plist"
  DESTINATION_PATH="GoogleService-Info.plist"
fi

if [ -f "$GOOGLE_SERVICES_PATH" ]; then
  echo "Copying $GOOGLE_SERVICES_PATH to $DESTINATION_PATH..."
  cp "$GOOGLE_SERVICES_PATH" "$DESTINATION_PATH"
else
  echo "Error: File not found at $GOOGLE_SERVICES_PATH"
  exit 1
fi

# Step 4: Build app using Capacitor
echo "Building $PLATFORM app with Capacitor..."
  NODE_OPTIONS=--max-old-space-size=8192 ionic capacitor build "$PLATFORM" --no-open --no-build

# Step 5: Use Trapeze to sign/protect APK/IPA
echo "Running Trapeze..."
    pnpm exec trapeze run trapeze.config."$ENV".yaml -y --"$PLATFORM"-project "$PROJECT_DIR"

# Step 6: Generate Capacitor assets
echo "Generating Capacitor assets..."
pnpm exec capacitor-assets generate --assetPath assets/"$ENV" --"$PLATFORM"

echo "$PLATFORM build in $ENV environment completed successfully."
