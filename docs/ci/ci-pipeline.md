# CI Pipeline Documentation

## Overview

The Renegade App uses a comprehensive GitHub Actions pipeline that handles building, testing, and deployment across multiple platforms (Web, Android, iOS). The pipeline is designed for mobile app development with automated version management and deployment to various distribution channels.

## 🔧 Pipeline Triggers

### Branch-Based Triggers
```yaml
on:
  push:
    branches:
      - main
      - staging
      - develop
```

### Concurrency Control
```yaml
concurrency:
  group: ${{ github.workflow }}-${{ github.ref }}
  cancel-in-progress: true
```
- Prevents multiple pipeline runs on the same branch
- Cancels in-progress runs when new commits are pushed
- Saves CI resources and reduces conflicts

---

## 🏗️ Pipeline Architecture

### Job Dependencies
```mermaid
graph TD
    A[Build] --> B[Publish Web]
    A --> C[Build Android AAB]
    A --> D[Build Android APK]
    A --> E[Build iOS]
    C --> F[Deploy Play Store]
    D --> G[Deploy Obtainium]
    E --> H[Deploy TestFlight & App Store]
    A --> I[Create Release Branch]
```

---

## 📦 Jobs Overview

| Job | Platform | Purpose | Artifacts | Dependencies |
|-----|----------|---------|-----------|--------------|
| `build` | Web | Main build & test | Web dist, version info | None |
| `publish-web` | Web | Deploy to Cloudflare | None | `build` |
| `build-android-aab` | Android | Play Store build | `.aab` file | `build` |
| `build-android-apk` | Android | Direct install build | `.apk` file | `build` |
| `build-ios` | iOS | App Store build | `.ipa` file | `build` |
| `deploy-testflight-and-app-store` | iOS | Apple deployment | None | `build-ios` |
| `deploy-play-store` | Android | Google Play deployment | None | `build-android-aab` |
| `deploy-obtainium` | Android | Alternative distribution | None | `build-android-apk` |
| `create-release-branch` | Git | Automated release management | None | Multiple |

---

## 🔨 Build Job (Core)

### Purpose
Primary build job that:
- Sets up Node.js environment
- Installs dependencies with pnpm
- Runs tests and linting
- Generates version information
- Creates web build artifacts

### Key Steps
```yaml
- name: Setup Node.js
  uses: actions/setup-node@v4
  with:
    node-version: '20'
    cache: 'pnpm'

- name: Install dependencies
  run: pnpm install --frozen-lockfile

- name: Run tests
  run: pnpm test:unit

- name: Build web app
  run: pnpm build
```

### Environment Variables
```yaml
env:
  NODE_ENV: production
  WALLETCONNECT_PROJECT_ID: ${{ secrets.WALLETCONNECT_PROJECT_ID }}
  WEB3AUTH_CLIENT_ID: ${{ secrets.WEB3AUTH_CLIENT_ID }}
  FIREBASE_API_KEY: ${{ secrets.FIREBASE_API_KEY }}
  SENTRY_AUTH_TOKEN: ${{ secrets.SENTRY_AUTH_TOKEN }}
  VERSION_NUMBER: ${{ steps.version.outputs.version }}
  COMPILATION_NUMBER: ${{ steps.version.outputs.build_id }}
```

### Outputs
- `VERSION_NAME`: Full version string (e.g., "v1.2.3-build.456")
- `VERSION_NAME_BASIC`: Basic version (e.g., "1.2.3")

---

## 🌐 Web Deployment

### Cloudflare Pages Integration
```yaml
publish-web:
  needs: build
  runs-on: ubuntu-latest
  steps:
    - uses: cloudflare/pages-action@v1
      with:
        apiToken: ${{ secrets.CLOUDFLARE_API_TOKEN }}
        accountId: ${{ secrets.CLOUDFLARE_ACCOUNT_ID }}
        projectName: rng-webapp
        directory: dist
```

---

## 📱 Android Builds

### AAB (Play Store) Build
```yaml
build-android-aab:
  needs: build
  if: github.ref == 'refs/heads/main' || github.ref == 'refs/heads/staging'
  runs-on: ubuntu-latest
```

**Process:**
1. Setup Java 21 environment
2. Install Node.js and dependencies
3. Capacitor sync and build
4. Generate Google Services config
5. Build AAB with Gradle
6. Sign with release keystore

### APK (Direct Install) Build
```yaml
build-android-apk:
  needs: build
  if: github.ref == 'refs/heads/develop' || startsWith(github.ref, 'refs/heads/release/')
  runs-on: ubuntu-latest
```

**Process:**
1. Similar to AAB but generates APK
2. Uses debug signing for development
3. Optimized for sideloading/testing

### Signing Process
```yaml
- name: Sign APK
  uses: r0adkll/sign-android-release@v1
  with:
    releaseDirectory: android/app/build/outputs/apk/release
    signingKeyBase64: ${{ secrets.ANDROID_SIGNING_KEY }}
    alias: ${{ secrets.ANDROID_KEY_ALIAS }}
    keyStorePassword: ${{ secrets.ANDROID_KEYSTORE_PASSWORD }}
    keyPassword: ${{ secrets.ANDROID_KEY_PASSWORD }}
```

---

## 🍎 iOS Builds

### Build Environment
```yaml
build-ios:
  needs: build
  if: github.ref == 'refs/heads/main' || github.ref == 'refs/heads/staging'
  runs-on: macos-latest
```

### Certificate & Provisioning
```yaml
- name: Install certificates and provisioning profiles
  env:
    BUILD_CERTIFICATE_BASE64: ${{ secrets.IOS_BUILD_CERTIFICATE_BASE64 }}
    P12_PASSWORD: ${{ secrets.IOS_P12_PASSWORD }}
    BUILD_PROVISION_PROFILE_BASE64: ${{ secrets.IOS_BUILD_PROVISION_PROFILE_BASE64 }}
  run: |
    # Create keychain
    security create-keychain -p "$KEYCHAIN_PASSWORD" build.keychain

    # Import certificate
    echo -n "$BUILD_CERTIFICATE_BASE64" | base64 --decode -o build_certificate.p12
    security import build_certificate.p12 -k build.keychain -P "$P12_PASSWORD"

    # Install provisioning profile
    echo -n "$BUILD_PROVISION_PROFILE_BASE64" | base64 --decode -o build_pp.mobileprovision
    mkdir -p ~/Library/MobileDevice/Provisioning\ Profiles
    cp build_pp.mobileprovision ~/Library/MobileDevice/Provisioning\ Profiles
```

### Xcode Build Process
```yaml
- name: Build iOS app
  run: |
    cd ios/App
    xcodebuild -workspace App.xcworkspace \
               -scheme App \
               -configuration Release \
               -destination generic/platform=iOS \
               -archivePath App.xcarchive \
               archive

    xcodebuild -exportArchive \
               -archivePath App.xcarchive \
               -exportPath . \
               -exportOptionsPlist ../../archive.plist
```

---

## 🚀 Deployment Jobs

### TestFlight & App Store
```yaml
deploy-testflight-and-app-store:
  needs: build-ios
  runs-on: macos-latest
  steps:
    - name: Upload to TestFlight
      run: |
        xcrun altool --upload-app \
                     --type ios \
                     --file "$IPA_PATH" \
                     --username "$APPLE_ID" \
                     --password "$APP_SPECIFIC_PASSWORD"

    - name: Submit to App Store
      run: |
        xcrun altool --upload-app \
                     --type ios \
                     --file "$IPA_PATH" \
                     --username "$APPLE_ID" \
                     --password "$APP_SPECIFIC_PASSWORD"
```

### Google Play Store
```yaml
deploy-play-store:
  needs: build-android-aab
  runs-on: ubuntu-latest
  steps:
    - uses: r0adkll/upload-google-play@v1
      with:
        serviceAccountJsonPlainText: ${{ secrets.GOOGLE_PLAY_SERVICE_ACCOUNT_JSON }}
        packageName: com.renegade.app
        releaseFiles: android/app/build/outputs/bundle/release/*.aab
        track: internal  # or 'production' for main branch
```

### Obtainium (Alternative Android Distribution)
```yaml
deploy-obtainium:
  needs: [build-android-apk, build]
  runs-on: ubuntu-latest
  steps:
    - uses: ncipollo/release-action@v1
      with:
        repo_name: MyRenegadeApp/rng-obtainium
        file: android/app/build/outputs/apk/release/*.apk
        tag: v${{ needs.build.outputs.VERSION_NAME_BASIC }}
```

---

## 🔄 Automated Release Management

### Release Branch Creation
```yaml
create-release-branch:
  if: github.ref == 'refs/heads/develop'
  needs: [build, publish-web, build-android-apk, build-ios]
  runs-on: ubuntu-latest
  steps:
    - name: Create release branch
      run: |
        git checkout -b release/v${{ env.APP_VERSION_BUILD_ID }}
        git push origin release/v${{ env.APP_VERSION_BUILD_ID }}

    - name: Create PR to staging
      run: |
        gh pr create \
          --title "Release v${{ env.APP_VERSION_BUILD_ID }}" \
          --body "Automated release branch created from develop" \
          --base staging \
          --head release/v${{ env.APP_VERSION_BUILD_ID }}
```

---

## 📊 Version Management

### Version Generation Strategy
```javascript
// Based on build number and commit metadata
const buildNumber = process.env.GITHUB_RUN_NUMBER;
const shortSha = process.env.GITHUB_SHA.substring(0, 7);
const branch = process.env.GITHUB_REF_NAME;

// Examples:
// develop: v1.0.123-dev.abc1234
// staging: v1.0.123-staging.abc1234
// main: v1.0.123
```

### Platform-Specific Versions
- **iOS**: Uses CFBundleVersion and CFBundleShortVersionString
- **Android**: versionCode (integer) and versionName (string)
- **Web**: Package.json version + build metadata

---

## 🔐 Secrets Management

### Required Secrets
```yaml
# Web Deployment
CLOUDFLARE_API_TOKEN
CLOUDFLARE_ACCOUNT_ID

# Android Signing
ANDROID_SIGNING_KEY          # Base64-encoded keystore
ANDROID_KEYSTORE_PASSWORD    # Keystore password
ANDROID_KEY_ALIAS           # Key alias
ANDROID_KEY_PASSWORD        # Key password

# iOS Signing
IOS_BUILD_CERTIFICATE_BASE64 # P12 certificate
IOS_P12_PASSWORD            # Certificate password
IOS_BUILD_PROVISION_PROFILE_BASE64 # Provisioning profile

# App Store Connect
APPLE_ID                    # Apple developer account
APP_SPECIFIC_PASSWORD       # App-specific password
API_KEY                     # App Store Connect API key
API_ISSUER                  # API issuer ID

# Google Play
GOOGLE_PLAY_SERVICE_ACCOUNT_JSON # Service account for Play Console

# Third-party Services
WALLETCONNECT_PROJECT_ID
WEB3AUTH_CLIENT_ID
FIREBASE_API_KEY
SENTRY_AUTH_TOKEN
```

---

## 📈 Pipeline Optimization

### Parallel Execution
- Android and iOS builds run in parallel
- Web deployment happens independently
- Only release branch creation waits for all builds

### Resource Management
- Uses appropriate runner types (ubuntu-latest, macos-latest)
- Implements concurrency controls


---

## 🐛 Troubleshooting

### Common Issues

#### "Build failed on dependency installation"
```bash
# Check pnpm-lock.yaml conflicts
# Clear cache and retry
rm -rf node_modules pnpm-lock.yaml
pnpm install
```

#### "Android signing failed"
```bash
# Verify keystore secrets are correct
# Check key alias and passwords
# Ensure keystore is valid base64
```

#### "iOS build certificate invalid"
```bash
# Verify certificate hasn't expired
# Check provisioning profile matches app ID
# Ensure certificate is properly base64 encoded
```

#### "Version conflict in App Store"
```bash
# Increment build number manually
# Check TestFlight for existing versions
# Verify bundle ID matches
```

### Pipeline Monitoring
- **GitHub Actions**: Built-in logs and status checks
- **Sentry**: Error tracking and performance monitoring
- **Grafana**: Custom metrics and dashboards

---

## 📚 Additional Resources

- [GitHub Actions Documentation](https://docs.github.com/en/actions)
- [Capacitor CI/CD Guide](https://capacitorjs.com/docs/guides/ci-cd)
- [Android App Bundle Guide](https://developer.android.com/guide/app-bundle)
- [iOS Distribution Guide](https://developer.apple.com/documentation/xcode/distributing-your-app-for-beta-testing-and-releases)

---

## 📋 Pipeline Checklist

### Before Pipeline Changes
- [ ] Test changes in feature branch
- [ ] Verify secrets are up to date
- [ ] Check certificate expiration dates
- [ ] Review resource usage limits

### Pipeline Maintenance
- [ ] Quarterly dependency updates
- [ ] Regular artifact cleanup

---

*Last updated: 25.06.2025 | Pipeline Status: ✅*
