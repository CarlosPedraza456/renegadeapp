# Git Workflow Documentation

## Overview

This project uses a **hybrid Git workflow** that combines the best aspects of Git Flow and GitHub Flow, optimized for mobile app development with automated CI/CD pipelines.

## 🌳 Branch Strategy

### Branch Hierarchy
```
main (production)
├── staging (pre-production)
│   ├── release/v1.2.3 (automated release branches)
│   │   ├── develop (integration)
│   │      ├── feature/RNG-123-user-auth
│   │      ├── feature/RNG-456-payment-flow
│   │      └── bugfix/RNG-789-crash-fix
│   │
```

### Branch Purposes

| Branch | Purpose | Deployment Target | Merge Policy |
|--------|---------|------------------|--------------|
| `main` | Production-ready code | Production (App Store, Play Store) | Normal merge |
| `staging` | Pre-production testing | Staging environment | Normal merge |
| `release/v*` | Release preparation | Staging deployment | Auto-created |
| `develop` | Integration branch | Development environment | Squash merge |

---

## 🔄 Merge Policies

### Squash and Merge (Feature → Develop)
- **When**: Feature branches merging into `develop`
- **Why**: Keeps develop history clean and linear
- **Result**: All commits from PR become a single commit
- **Benefits**:
  - Clean history for bisecting
  - Easy to revert entire features
  - Simplified release notes

### Normal Merge (Release → Staging → Main)
- **When**: Release branches and production deployments
- **Why**: Preserves deployment history and enables rollbacks
- **Result**: Creates merge commits showing branch relationships
- **Benefits**:
  - Clear deployment tracking
  - Easy rollback to previous releases
  - Maintains branch context for debugging

---

## 🤖 Automated Processes

### Release Branch Creation
```yaml
# Triggered on push to develop
create-release-branch:
  if: github.ref == 'refs/heads/develop'
  runs-on: ubuntu-latest
```

**What happens:**
1. Push to `develop` triggers CI
2. CI creates `release/v{VERSION}` branch automatically
3. Release branch gets pull request to `staging`

### Version Management
- **Automatic**: Version numbers generated from conventional commit
- **Format**: `v{major}.{minor}.{build-number}`
- **Build ID**: Incremental number based on CI runs

### Deployment Triggers
- **Develop**: Auto-deploy to dev environment
- **Release branches**: Auto-deploy to staging
- **Main**: Auto-deploy to production (App Store, Play Store, Web)

---

## 👨‍💻 Developer Workflow

### 1. Feature Development
```bash
# Start from latest develop
git checkout develop
git pull origin develop

# Create feature branch
git checkout -b feature/RNG-123-user-authentication

# Work on feature
git add .
git commit -m "feat: add user authentication flow"
git push origin feature/RNG-123-user-authentication

# Create PR to develop (will be squash merged)
```

### 2. Code Review Process
1. **Create PR** to `develop` branch
2. **Automated checks** run (linting, tests, builds)
3. **Code review** by team members
4. **Squash merge** into develop
5. **Release branch** automatically created
6. **Staging deployment** happens automatically

### 3. Production Release
```bash
# After testing on staging
# Create PR from release/v1.2.3 to main
# This requires manual approval and normal merge
```

---

## 📋 Branch Naming Conventions

### Feature Branches
```
feature/RNG-{ticket-number}-{short-description}
feature/RNG-123-user-authentication
feature/RNG-456-payment-integration
```

### Bug Fix Branches
```
bugfix/RNG-{ticket-number}-{short-description}
bugfix/RNG-789-login-crash
bugfix/RNG-101-ui-alignment
```

### Release Branches (Auto-generated)
```
release/v{major}.{minor}.{build}
release/v1.2.345
release/v2.0.123
```

---

## 🔍 Why This Workflow?

### Benefits of Hybrid Approach

1. **Clean Integration History**
   - Squash merges keep develop clean
   - Easy to track feature additions
   - Simplified debugging and bisecting

2. **Deployment Traceability**
   - Normal merges preserve deployment context
   - Clear rollback paths
   - Audit trail for compliance

3. **Automated Release Management**
   - No manual release branch creation
   - Consistent versioning
   - Reduced human error

4. **Mobile App Constraints**
   - App store review process
   - Staged rollouts
   - Version compliance requirements

### Trade-offs

**Pros:**
- ✅ Clean history
- ✅ Automated processes
- ✅ Clear deployment paths
- ✅ Easy rollbacks

**Cons:**
- ❌ More complex than simple GitHub Flow
- ❌ Requires understanding of merge strategies
- ❌ Additional CI/CD complexity

---

## 🛠️ Troubleshooting

### Common Issues

#### "Release branch already exists"
```bash
# Delete existing release branch
git push origin --delete release/v1.2.3
git branch -D release/v1.2.3

# Re-trigger CI on develop
git checkout develop
git commit --allow-empty -m "trigger: recreate release branch"
git push origin develop
```

#### "Merge conflicts in PR"
```bash
# Update feature branch with latest develop
git checkout feature/RNG-123-my-feature
git fetch origin
git merge origin/develop
# Resolve conflicts
git add .
git commit -m "resolve: merge conflicts with develop"
git push origin feature/RNG-123-my-feature
```

#### "CI failing on release branch"
```bash
# Check CI logs first, then if needed:
git checkout release/v1.2.3
git merge origin/develop  # Get latest fixes
git push origin release/v1.2.3
```

---

## 📚 Additional Resources

- [GitHub Actions Workflow](../../.github/workflows/app-deploy.yaml)
- [Release Schedule](../deployment/release-schedule.md)
- [Environment Management](../deployment/environments.md)
- [Contributing Guidelines](../../readme.md#contributing)

---

## 📝 Workflow Checklist

### Before Starting Work
- [ ] Pull latest `develop`
- [ ] Create feature branch with proper naming
- [ ] Verify Jira ticket is assigned

### Before Creating PR
- [ ] Run tests locally (`pnpm test:unit`)
- [ ] Run linter (`pnpm lint`)
- [ ] Check build passes (`pnpm build`)
- [ ] Update documentation if needed

### Before Merging to Main
- [ ] Staging tests passed
- [ ] Product approval received
- [ ] Release notes updated
- [ ] Deployment plan reviewed

---

*Last updated: 23.06.2025 | Questions? Contact the Development Team*
