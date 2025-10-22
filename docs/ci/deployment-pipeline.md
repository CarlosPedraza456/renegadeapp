# Deployment Pipeline Documentation

## Overview

The Renegade App deployment pipeline automates the release process across multiple platforms and environments. It supports web deployment to Cloudflare Pages, mobile app distribution to App Store and Google Play, and alternative distribution channels like Obtainium.

## 🌍 Environment Strategy

### Environment Hierarchy
```
Development → Staging → Production
     ↓           ↓        ↓
   Dev Site   Staging   Production
             TestFlight  App Store
             Internal    Play Store
```

### Environment Mapping

| Environment | Branch | Mobile | Purpose |
|-------------|--------|--------|---------|
| **Development** | `develop` | APK(Obtainium Dev), Renegade Dev(App Store Connect) | Feature testing |
| **Staging** | `staging` | Renegade(TestFlight), Internal testing (GPlay-Console), APK(Obtainium) | Pre-production testing |
| **Production** | `main` | App Store, Play Store | Live users |

---

## 🚀 Deployment Triggers

### Manual Deployments
- **Release branch → Staging**: Requires PR approval
- **Staging → Production**: Requires PR approval

---

## 🌐 Web Deployment

### Cloudflare Pages Integration

#### Configuration
```yaml
deploy-web:
  uses: cloudflare/pages-action@v1
  with:
    apiToken: ${{ secrets.CLOUDFLARE_API_TOKEN }}
    accountId: ${{ secrets.CLOUDFLARE_ACCOUNT_ID }}
    projectName: renegade-app
    directory: dist
    gitHubToken: ${{ secrets.GITHUB_TOKEN }}
```

#### Deployment Process
1. **Build Artifacts**: Generated from main build job
2. **Asset Optimization**: Automatic minification and compression
3. **CDN Distribution**: Global edge deployment
4. **DNS Updates**: Automatic subdomain routing
5. **SSL/TLS**: Automatic certificate management

#### Environment Variables
```bash
# Development
VITE_APP_ENV=development
VITE_APP_BASE_URL=https://api-dev.renegadeapp.com

# Staging
VITE_APP_ENV=staging
VITE_APP_BASE_URL=https://api-staging.renegadeapp.com

# Production
VITE_APP_ENV=production
VITE_APP_BASE_URL=https://api.renegadeapp.com
```

#### Rollback Strategy
```bash
# Cloudflare Pages automatic rollback
# Previous deployment remains available
# Instant rollback via Cloudflare dashboard
# Or re-deploy previous commit
```

---

## 📱 Mobile App Deployment

### Android Deployment

#### Google Play Store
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
        track: internal  # staging
        # track: production  # main branch
```

**Track Strategy:**
- **Internal Track** (staging): Team testing, closed alpha
- **Production Track** (main): Public release, staged rollout

#### Alternative Distribution (Obtainium)
```yaml
deploy-obtainium:
  needs: [build-android-apk, build]
  runs-on: ubuntu-latest
  steps:
    - uses: ncipollo/release-action@v1
      with:
        repo_name: MyRenegadeApp/rng-obtainium
        repo_token: ${{ secrets.OBTAINIUM_REPO_TOKEN }}
        file: android/app/build/outputs/apk/release/*.apk
        release_name: Release v${{ env.APP_VERSION_NAME }}
        tag: v${{ env.APP_VERSION_NAME }}
```

### iOS Deployment

#### TestFlight (Staging)
```yaml
deploy-testflight:
  env:
    APPLE_ID: ${{ secrets.APPLE_ID }}
    APP_SPECIFIC_PASSWORD: ${{ secrets.APP_SPECIFIC_PASSWORD }}
    IPA_PATH: ios/App/App.ipa
  run: |
    xcrun altool --upload-app \
                 --type ios \
                 --file "$IPA_PATH" \
                 --username "$APPLE_ID" \
                 --password "$APP_SPECIFIC_PASSWORD" \
                 --asc-provider "$API_ISSUER"
```

#### App Store (Production)
```yaml
deploy-app-store:
  env:
    API_KEY: ${{ secrets.APP_STORE_CONNECT_API_KEY }}
    API_ISSUER: ${{ secrets.APP_STORE_CONNECT_API_ISSUER }}
    PRIVATE_KEY: ${{ secrets.APP_STORE_CONNECT_PRIVATE_KEY }}
  run: |
    xcrun altool --upload-app \
                 --type ios \
                 --file "$IPA_PATH" \
                 --apiKey "$API_KEY" \
                 --apiIssuer "$API_ISSUER"
```

---

## 🔄 Release Management

### Automated Release Flow
```mermaid
graph TD
    A[Push to develop] --> B[Create release branch]
    B --> C[Deploy to staging]
    C --> D[Create PR to main]
    D --> E[Manual approval]
    E --> F[Deploy to production]
    F --> G[Create GitHub release]
```

### Version Management
```javascript
// Version format: {major}.{minor}.{build}
const version = {
  major: 1,      // Manual increment for breaking changes
  minor: 2,      // Manual increment for features
  build: 345     // Auto-increment from CI run number
}

// Examples:
// develop: 1.2.345-dev.abc1234
// staging: 1.2.345-staging.abc1234
// main: 1.2.345
```

### Release Branch Strategy
```bash
# Auto-created from develop
release/v1.2.345

# Contains:
# - Version bumps
# - Build configurations
# - Platform-specific settings
# - Deployment artifacts
```

---

## 🎯 Deployment Strategies

### Web Deployment Strategy
- **Blue-Green**: Instant switchover via CDN
- **Canary**: Gradual traffic routing (manual)
- **Feature Flags**: Runtime feature toggling

### Mobile Deployment Strategy
- **Staged Rollout**: Gradual user percentage increase
- **A/B Testing**: Feature comparison testing
- **Phased Release**: Region-based rollout

### Rollback Strategies

#### Web Rollback
```bash
# Option 1: Cloudflare Pages rollback
# Via dashboard - instant rollback to previous deployment

# Option 2: Git-based rollback
git checkout main
git revert <commit-hash>
git push origin main
# Triggers automatic re-deployment
```

#### Mobile Rollback
```bash
# Android Play Store
# - Reduce rollout percentage to 0%
# - Promote previous version
# - Submit new version with fixes

# iOS App Store
# - Submit expedited review with previous version
# - Use App Store Connect rollback features
# - Prepare hotfix version
```

---

## 📊 Deployment Monitoring

### Health Checks
```yaml
# Web deployment validation
- name: Validate deployment
  run: |
    curl -f https://app.renegadeapp.com/health
    curl -f https://app.renegadeapp.com/api/status
```

### Performance Monitoring
- **Sentry**: Error tracking and performance monitoring
- **Grafana**: Custom metrics and dashboards
- **Lighthouse**: Web performance scoring
- **Firebase**: Mobile app analytics

### Deployment Metrics
- **Deployment Frequency**: Daily/weekly release cadence
- **Lead Time**: Commit to production time
- **MTTR**: Mean time to recovery
- **Change Failure Rate**: Percentage of deployments causing issues

---

## 🔐 Security & Compliance

### Secrets Management
```yaml
# Deployment secrets stored in GitHub Secrets
# Rotated quarterly
# Access controlled by team permissions
# Audit logs maintained
```

### Code Signing
- **Android**: Release keystore with hardware security
- **iOS**: Apple Developer certificates with 2FA
- **Web**: SSL/TLS certificates via Cloudflare

### Compliance Requirements
- **GDPR**: Data protection and privacy
- **App Store Guidelines**: Platform-specific requirements
- **Security Audits**: Regular penetration testing

---

## 🛠️ Deployment Configuration

### Environment Configuration Files
```bash
# Web environments
.env.development
.env.staging
.env.production

# Mobile configurations
capacitor.config.dev.ts
capacitor.config.prod.ts

# Build configurations
vite.config.ts
ionic.config.json
```

### Platform-Specific Settings
```typescript
// iOS configuration
export const iosConfig = {
  bundleId: 'com.renegade.app',
  displayName: 'Renegade',
  version: process.env.APP_VERSION,
  buildNumber: process.env.BUILD_NUMBER
}

// Android configuration
export const androidConfig = {
  packageName: 'com.renegade.app',
  versionName: process.env.APP_VERSION,
  versionCode: parseInt(process.env.BUILD_NUMBER)
}
```

---

## 🚨 Incident Response

### Deployment Failure Response
1. **Immediate**: Stop rollout if possible
2. **Assess**: Determine impact and root cause
3. **Communicate**: Notify stakeholders via Slack
4. **Rollback**: Execute appropriate rollback strategy
5. **Fix**: Address root cause in hotfix branch
6. **Post-mortem**: Document lessons learned

### Emergency Deployment Process
```bash
# Hotfix deployment bypass
git checkout main
git checkout -b hotfix/critical-issue
# Make fix
git commit -m "fix: critical security issue"
git push origin hotfix/critical-issue

# Create emergency PR to main
# Skip staging for critical fixes
# Requires tech lead approval
```

### Communication Channels
- **Slack**: `#deployments` channel for status updates
- **Email**: Stakeholder notifications for production issues
- **Status Page**: Public status for customer communication

---

## 📋 Deployment Checklist

### Pre-Deployment
- [ ] All tests passing (unit, integration, E2E)
- [ ] Code review completed and approved
- [ ] Staging environment tested and validated
- [ ] Release notes prepared
- [ ] Rollback plan confirmed
- [ ] Stakeholders notified of deployment window

### During Deployment
- [ ] Monitor deployment pipeline progress
- [ ] Validate health checks pass
- [ ] Check error rates and performance metrics
- [ ] Verify functionality in production
- [ ] Monitor user feedback and crash reports

### Post-Deployment
- [ ] Confirm deployment success across all platforms
- [ ] Update documentation if needed
- [ ] Close related tickets/issues
- [ ] Communicate successful deployment
- [ ] Monitor for 24 hours post-deployment

---

## 📈 Deployment Optimization

### Performance Improvements
- **Caching**: Aggressive caching strategies
- **CDN**: Global content distribution
- **Compression**: Asset minification and gzip
- **Lazy Loading**: Component and route-based code splitting

### Pipeline Optimization
- **Parallel Builds**: Android and iOS builds run concurrently
- **Caching**: Dependencies and build artifacts cached
- **Incremental Builds**: Only rebuild changed components
- **Resource Management**: Appropriate CI runner sizing

### Cost Optimization
- **Cloudflare**: Free tier for web hosting
- **GitHub Actions**: Optimized runner usage
- **Build Minutes**: Efficient pipeline design
- **Storage**: Artifact retention policies

---

## 📚 Resources & References

### Documentation
- [Cloudflare Pages Docs](https://developers.cloudflare.com/pages/)
- [Google Play Console](https://developer.android.com/distribute/console)
- [App Store Connect](https://developer.apple.com/app-store-connect/)
- [Capacitor Deployment Guide](https://capacitorjs.com/docs/guides/deploying-updates)

### Tools & Services
- **GitHub Actions**: CI/CD pipeline
- **Cloudflare Pages**: Web hosting and CDN
- **Sentry**: Error monitoring
- **Firebase**: Mobile analytics
- **Grafana**: Custom metrics and dashboards

### Support Contacts
- **DevOps Team**: Pipeline and infrastructure issues
- **Mobile Team**: App store and signing issues
- **Frontend Team**: Web deployment issues
- **On-Call Engineer**: Production emergencies

---

*Last updated: [Date] | Deployment Status: [Active/Maintenance] | Next Release: [Date]*
