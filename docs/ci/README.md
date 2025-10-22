# CI/CD Documentation

## Overview

This section contains comprehensive documentation for the Renegade App's Continuous Integration and Continuous Deployment (CI/CD) processes. Our CI/CD pipeline is built with GitHub Actions and supports multi-platform deployment (Web, Android, iOS) with automated testing, building, and deployment.

## 📋 Table of Contents

### Core Documentation
- **[Git Workflow](git-workflow.md)** - Branching strategy, merge policies, and development workflow
- **[CI Pipeline](ci-pipeline.md)** - Build processes, testing, and artifact generation
- **[Deployment Pipeline](deployment-pipeline.md)** - Release management and deployment automation

### Related Documentation
- **[Environment Management](../deployment/environments.md)** - Dev, staging, and production environments
- **[Release Schedule](../deployment/release-schedule.md)** - Release planning and timeline

---

## 🚀 Quick Start

### For New Developers
1. **Read**: [Git Workflow](git-workflow.md) - Understand our branching strategy
2. **Setup**: [Environment Management](../deployment/environments.md) - Configure your development environment
3. **Practice**: Create a feature branch and submit your first PR

### For DevOps/Infrastructure
1. **Review**: [CI Pipeline](ci-pipeline.md) - Understand build processes
2. **Monitor**: [Deployment Pipeline](deployment-pipeline.md) - Deployment automation
3. **Maintain**: Regular pipeline maintenance and optimization

---

## 🌳 Git Workflow Summary

### Branch Strategy
```
main (production)
├── staging (pre-production)
│   ├── release/v1.2.3 (automated)
│   │   ├── develop (integration)
│   │   │   ├── feature/RNG-123-new-feature
│   │   │   └── bugfix/RNG-456-bug-fix
│   │   └── hotfix/RNG-789-critical-fix
```

### Merge Policies
- **Feature → Develop**: Squash merge (clean history)
- **Release → Staging → Main**: Normal merge (deployment tracking)
- **Automated**: Release branches created from develop

### Key Benefits
- ✅ Clean integration history
- ✅ Automated release management
- ✅ Clear deployment paths
- ✅ Easy rollback procedures

---

## 🔨 CI Pipeline Overview

### Pipeline Jobs
```mermaid
graph TD
    A[Build & Test] --> B[Web Deploy]
    A --> C[Android AAB]
    A --> D[Android APK]
    A --> E[iOS Build]
    C --> F[Play Store]
    D --> G[Obtainium]
    E --> H[App Store]
    A --> I[Release Branch]
```

### Key Features
- **Multi-platform**: Web, Android, iOS builds
- **Automated testing**: Unit tests, linting, builds
- **Version management**: Automatic version generation
- **Parallel execution**: Optimized for speed
- **Artifact management**: Secure storage and distribution

---

## 🚀 Deployment Strategy

### Deployment Types
- **Web**: Cloudflare Pages (instant deployment)
- **Mobile**: App Store, Google Play, alternative distribution (Obtainium)
- **Rollback**: Automated rollback capabilities

### Quality Gates
- All tests must pass
- Code review required
- Staging validation

---

## 🛠️ Common Commands

### Development Workflow
```bash
# Start feature development
git checkout develop
git pull origin develop
git checkout -b feature/RNG-123-my-feature

# Development
pnpm dev                    # Start development server
pnpm test:unit             # Run unit tests
pnpm lint                  # Check code quality
pnpm build                 # Test production build

# Submit changes
git add .
git commit -m "feat: add new feature"
git push origin feature/RNG-123-my-feature
# Create PR to develop (squash merge)
```

### Build Commands
```bash
# Web builds
pnpm build                 # Production web build
pnpm build:dev            # Development build
pnpm build:staging        # Staging build

# Mobile builds
pnpm build:android:dev    # Android development
pnpm build:android:prod   # Android production
pnpm build:ios:dev        # iOS development
pnpm build:ios:prod       # iOS production
```

### Testing Commands
```bash
pnpm test:unit            # Unit tests with Vitest
pnpm test:e2e             # E2E tests with Cypress
pnpm test:e2e:dev         # E2E tests against dev
pnpm storybook            # Component testing
```

---

## 🔐 Security & Compliance

### Secret Management
- **GitHub Secrets**: Centralized secret storage
- **Environment-specific**: Different secrets per environment
- **Access Control**: Role-based access to secrets

### Code Signing
- **Android**: Release keystore with secure storage
- **iOS**: Apple Developer certificates with 2FA
- **Web**: SSL/TLS via Cloudflare

---

## 🚨 Troubleshooting

### Common Issues

#### "CI Pipeline Failing"
1. Check GitHub Actions logs
2. Verify environment variables
3. Test build locally
4. Check for dependency conflicts

#### "Deployment Failed"
1. Review deployment logs
2. Check environment health
3. Verify secrets/certificates
4. Execute rollback if needed

#### "Mobile Build Issues"
1. Verify platform-specific configuration
2. Check signing certificates
3. Test on local emulator/device
4. Review platform requirements

### Getting Help
- **Documentation**: Check relevant docs first
- **Team Chat**: `#dev-team` for general help

---

## 📈 Best Practices

### Development
- **Branch Naming**: Use descriptive names with ticket numbers
- **Commit Messages**: Follow conventional commit format
- **Code Review**: Thorough review before merge
- **Testing**: Write tests for new features

### CI/CD
- **Pipeline Efficiency**: Optimize for speed and reliability
- **Resource Management**: Use appropriate runner types
- **Caching**: Implement aggressive caching strategies
- **Monitoring**: Proactive monitoring and alerting

### Security
- **Access Control**: Principle of least privilege

---

## 🔄 Continuous Improvement

### Regular Reviews
- **Monthly**: Pipeline performance review
- **Quarterly**: Security and compliance audit
- **Annually**: Architecture and strategy review

### Optimization Opportunities
- **Build Performance**: Optimize build times
- **Resource Usage**: Efficient runner utilization
- **Developer Experience**: Streamline workflows
- **Cost Management**: Optimize CI/CD costs

### Feedback Loop
- **Developer Feedback**: Regular team input
- **Metrics Analysis**: Data-driven improvements
- **Industry Best Practices**: Stay current with trends
- **Tool Evaluation**: Assess new tools and technologies

---

## 📚 Additional Resources

### External Documentation
- [GitHub Actions Documentation](https://docs.github.com/en/actions)
- [Capacitor CI/CD Guide](https://capacitorjs.com/docs/guides/ci-cd)
- [Cloudflare Pages Docs](https://developers.cloudflare.com/pages/)
- [Conventional Commits](https://www.conventionalcommits.org/)

### Team Resources
- [Development Onboarding](../development/onboarding.md)
- [Architecture Documentation](../architecture/)
- [Process Documentation](../processes/)
- [Project README](../../readme.md)

### Tools & Services
- **GitHub Actions**: CI/CD pipeline automation
- **Cloudflare Pages**: Web hosting and CDN
- **Sentry**: Error monitoring and performance
- **Firebase**: Mobile analytics and crash reporting

---

*Last updated: 21.06.2025 | Pipeline Status: [Operational/Under Maintenance] | Next Review: [Date]*
