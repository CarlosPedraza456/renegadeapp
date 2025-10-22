# Documentation

Welcome to the comprehensive documentation for the Renegade App (rng-webapp). This guide will help you understand the project structure, development processes, and deployment workflows.

## 📋 Table of Contents

- [Getting Started](#-getting-started)
- [Development](#-development)
- [Architecture](#-architecture)
- [CI/CD & Deployment](#-cicd--deployment)
- [Processes & Workflows](#-processes--workflows)

---

## 🚀 Getting Started

Start here if you're new to the project:

- **[Onboarding Guide](development/onboarding.md)** - Step-by-step setup for new developers
- **[Project Structure](../readme.md#project-structure)** - Overview of the codebase organization
- **[Environment Setup](../readme.md#getting-started)** - Installation and initial configuration

---

## 💻 Development

### Best Practices
- **[Base Components](development/best-practices/base-components.md)** - Component architecture patterns
- **[Styling Guidelines](../src/sass/readme.md)** - SCSS and BEM methodology
- **[Layout System](../src/layouts/readme.md)** - When and how to use layouts

### Development Guides
- **[API Requests with Ky](development/ky-request-library.md)** - HTTP client usage and patterns
- **[Creating Pages](../src/views/readme.md)** - Page component development

### Features & Components
- **[Creating Pages](development/features/create-page.md)** - Page creation workflow
- **[Guided Tours](development/features/guided-tours-with-driver-js.md)** - Interactive user onboarding
- **[Pull to Refresh](development/features/pull-to-refresh.md)** - Native mobile interactions

---

## 🏗️ Architecture

- **[Feature Flags](architecture/feature-flags.md)** - Feature toggle system and usage

---

## 🚀 CI/CD & Deployment

### Continuous Integration
- **[Git Workflow](ci/git-workflow.md)** - Branching strategy and merge policies
- **[CI Pipeline](ci/ci-pipeline.md)** - Automated build and test processes
- **[Deployment Pipeline](ci/deployment-pipeline.md)** - Release and deployment automation

### Release Management
- **[Release Schedule](deployment/release-schedule.md)** - Release planning and timeline

---

## 📋 Processes & Workflows

### Team Processes
- **[Scrum Process](processes/scrum-process.md)** - Sprint planning and execution
- **[Quality Framework](processes/quality-week-framework.md)** - Quality assurance practices
- **[Jira Management](processes/jira-cleanup-plan.md)** - Issue tracking and cleanup

---

## 🔧 Quick Reference

### Common Commands
```bash
# Development
pnpm dev                    # Start development server
pnpm start:dev             # Start with dev environment
pnpm start:prod            # Start with prod environment

# Building
pnpm build                 # Web production build
pnpm build:android:dev     # Android dev build
pnpm build:ios:prod        # iOS production build

# Testing & Quality
pnpm test:unit             # Run unit tests
pnpm test:e2e              # Run E2E tests
pnpm lint                  # Lint code
pnpm format                # Format code
pnpm storybook             # Component development
```

### Key Technologies
- **Frontend**: Vue.js 3 + Ionic Vue + TypeScript
- **Build**: Vite + Capacitor
- **State**: Pinia
- **Testing**: Vitest + Cypress + Storybook
- **Styling**: SCSS + BEM
- **CI/CD**: GitHub Actions

---

## 📝 Contributing

Before contributing, please read:
1. **[Git Workflow](ci/git-workflow.md)** - Branch and merge policies
2. **[Development Best Practices](development/best-practices/)** - Coding standards
3. **[Testing Guidelines](../readme.md#code-quality-tools)** - Testing requirements

---

## 📞 Need Help?

- **Development Issues**: Check the [development guides](development/)
- **CI/CD Problems**: See [CI documentation](ci/)
- **Process Questions**: Review [team processes](processes/)
- **Architecture Decisions**: Consult [architecture docs](architecture/)

---

*Last updated: 19.06.2025 | Maintained by: Development Team*
