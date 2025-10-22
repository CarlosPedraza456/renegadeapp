# MyRenegade Developer Onboarding Guide

Welcome to the MyRenegade development team! This comprehensive onboarding guide will help you get up to speed with our development processes, tools, and best practices.

## Table of Contents

1. [Getting Started](#getting-started)
2. [Development Environment Setup](#development-environment-setup)
3. [Project Overview](#project-overview)
4. [Development Process](#development-process)
5. [Code Standards & Best Practices](#code-standards--best-practices)
6. [Tools & Integrations](#tools--integrations)
7. [Quality Assurance](#quality-assurance)
8. [Communication & Collaboration](#communication--collaboration)
9. [Release Process](#release-process)
10. [Ongoing Resources](#ongoing-resources)

## Getting Started

### Pre-Onboarding Checklist

At your first day, ensure you have access to:
- [ ] **GitHub Repository**: rng-webapp
- [ ] **Jira Project**: RNG (MyRenegade Development)
- [ ] **Slack Workspace**: #development, #bug-reports, #quality-week channels
- [ ] **LaunchDarkly**: Feature flag management
- [ ] **Development Environment**: Staging and production access

### Day 1: Orientation

#### Morning (9:00 AM - 12:00 PM)
- [ ] **Local development setup** (see setup guide below)

#### Afternoon (1:00 PM - 5:00 PM)
- [ ] **Attend daily standup** (1:00 PM CET)
- [ ] **Jira training**: Understanding our project structure
- [ ] **Slack channels**: Join relevant channels and understand communication patterns
- [ ] **Code review**: Review recent PRs to understand our standards

## Development Environment Setup

### Prerequisites

```bash
# Required software
- Node.js (v18 LTS recommended)
- pnpm
- Git
- VS Code (recommended)
- Ionic CLI
- Capacitor CLI (for mobile development)
```

### Local Setup

```bash
# Clone repository
git clone https://github.com/MyRenegadeApp/rng-webapp.git
cd rng-webapp

# Install dependencies
pnpm install

# Set up environment variables
You get the full env variables from a developer!

# Start development server
pnpm start:dev
```

## Project Overview

### Technology Stack

- **Frontend**: Vue.js 3 with Composition API
- **Mobile**: Ionic with Capacitor
- **TypeScript**: Full TypeScript implementation
- **HTTP Client**: Ky (migrated from Axios)
- **Feature Flags**: LaunchDarkly
- **State Management**: Pinia
- **Testing**: Vitest (unit), Cypress (E2E)
- **Styling**: SCSS/Sass

### Architecture Patterns

#### Base-Variant Component Pattern
We use a base-variant pattern for component design:

```vue
<!-- BaseButton.vue -->
<template>
  <button class="base" :disabled="disabled" @click="onClick">
    <slot />
  </button>
</template>

<!-- PrimaryButton.vue -->
<template>
  <BaseButton class="primary">
    <slot />
  </BaseButton>
</template>
```

**Key Principles:**
- Base components handle core functionality
- Variant components extend base components
- Promotes reusability and maintainability
- Reduces component complexity

#### HTTP Requests with Ky

We've migrated from Axios to Ky for modern fetch-based requests:

```typescript
// API calls to our backend
await renegadeKy.get('users/user').json()
await renegadeKy.patch('users/user', { json: data }).json()

// External API calls
await ky.get('https://example.com').json()
```

**Key Differences from Axios:**
- Uses native fetch API
- Better service worker support
- JSON body: `{ json: data }` instead of `data`
- Response parsing: `.json()` method
- Query params: `{ searchParams: { limit: 10 } }`

## Development Process

### Scrum Framework

We follow a structured Scrum process:

#### Sprint Structure
- **Duration**: 2 weeks (10 working days)
- **Start**: Every Tuesday
- **Ceremonies**:
  - **Sprint Planning**: Monday before sprint (2 hours)
  - **Daily Standup**: Every day at 1:00 PM CET (15 minutes)
  - **Sprint Review**: Monday after sprint (30 minutes)
  - **Sprint Retrospective**: Monday after sprint review (1.5 hours)

#### Team Roles
- **Product Owner**: Maintains backlog, defines acceptance criteria
- **Scrum Master**: Facilitates ceremonies, removes impediments
- **Development Team**: Estimates work, commits to sprint goals

### Issue Management

#### Jira Project Structure
```yaml
Project: RNG (MyRenegade Development)
Components:
  - Frontend (Vue.js/Ionic)
  - Backend (API/Services)
  - Mobile-iOS (Capacitor iOS)
  - Mobile-Android (Capacitor Android)
  - Admin-Panel
  - Desktop (Webapp)
  - Infrastructure (DevOps/CI/CD)
```

#### Issue Types
- **Epic**: Large business initiatives (3+ sprints)
- **Story**: User-facing features (1-2 sprints)
- **Task**: Implementation work
- **Bug**: Defects needing fixes
- **Technical Task**: Infrastructure, refactoring, tools

#### Labels
```yaml
Priority: critical-bug, user-pain-point, technical-debt, performance, security
Source: slack-report, user-feedback, analytics, quality-week
Platform: ios, android, desktop, web
```

### Definition of Ready (DoR)

Stories must meet these criteria before sprint planning:

**User Stories:**
- [ ] Written in user story format
- [ ] Acceptance criteria defined
- [ ] Dependencies identified
- [ ] Estimated with story points
- [ ] Mockups/designs available (if UI changes)
- [ ] Testable and demonstrable

**Bugs:**
- [ ] Steps to reproduce documented
- [ ] Expected vs actual behavior clear
- [ ] Platform/environment specified
- [ ] Priority and severity assigned

### Definition of Done (DoD)

Work is only complete when ALL criteria are met:

**Code Quality:**
- [ ] Code follows Vue.js/Ionic best practices
- [ ] TypeScript types properly defined
- [ ] ESLint and Prettier rules passing
- [ ] No console.log statements in production

**Testing:**
- [ ] Unit tests for new functionality (Vitest)
- [ ] Component tests for Vue components
- [ ] E2E tests for critical flows (Cypress)
- [ ] Manual testing on target platforms

**Code Review:**
- [ ] Reviewed and approved by team member
- [ ] Security considerations reviewed
- [ ] Performance impact assessed
- [ ] Mobile platform testing completed

**Documentation:**
- [ ] API documentation updated
- [ ] Component documentation updated
- [ ] User-facing changes documented

## Code Standards & Best Practices

### Vue.js Best Practices

#### Composition API
```typescript
<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'

// Use TypeScript for better type safety
const count = ref<number>(0)
const doubleCount = computed(() => count.value * 2)

// Proper lifecycle management
onMounted(() => {
  console.log('Component mounted')
})
</script>
```

#### Component Structure
```vue
<template>
  <!-- Use semantic HTML -->
  <article class="feature">
    <header class="feature__header">
      <h1>{{ title }}</h1>
    </header>
    <main class="feature__content">
      <slot />
    </main>
  </article>
</template>

<script setup lang="ts">
// Props with proper typing
interface Props {
  title: string
  isActive?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  isActive: false
})
</script>

<style scoped lang="scss">
.feature {
  &__header {
    // Use BEM methodology
  }
  
  &__content {
    // Scoped styles
  }
}
</style>
```

### Feature Flags with LaunchDarkly

```typescript
import { useLDFlag } from 'launchdarkly-vue-client-sdk'

// Use feature flags for gradual rollouts
const isStrigaAvailable = useLDFlag('isStrigaOnboardingAvailable', false)
```

**Best Practices:**
- Always provide fallback values
- Document feature flag usage
- Remove unused flags regularly
- Use meaningful flag names

### UI Enhancement Features

#### Pull-to-Refresh Implementation
```typescript
import PullToRefresh from 'pulltorefreshjs'

onIonViewDidEnter(() => {
  PullToRefresh.init({
    mainElement: '.main-content',
    onRefresh: async () => {
      await refreshData()
    }
  })
})

onIonViewWillLeave(() => {
  PullToRefresh.destroyAll()
})
```

#### Guided Tours with Driver.js
```typescript
import { driver } from 'driver.js'

const startTour = () => {
  const tourDriver = driver()
  
  tourDriver.defineSteps([
    {
      element: '#main-feature',
      popover: {
        title: 'Main Feature',
        description: 'This is how you use the main feature.',
        position: 'bottom'
      }
    }
  ])
  
  tourDriver.start()
}
```

## Tools & Integrations

### Jira Integration
- **Ticket Linking**: Link PRs to Jira tickets
- **Status Updates**: Automatic status updates on PR merge
- **Sprint Planning**: Use Jira for sprint planning and tracking

### Slack Integration

#### Bug Reporting Process
gets revamped

#### Channel Guidelines
- **#development**: Technical discussions
- **#bug-reports**: All bug reports
- **#quality-week**: Quality Week discussions
- **daily-updates**: Quick Dev updates 

### GitHub Workflow

#### Branch Strategy
```bash
# Feature branches
git checkout -b feature/RNG-123-new-feature

# Bug fix branches
git checkout -b fix/RNG-456-critical-bug

# Hotfix branches
git checkout -b hotfix/RNG-789-production-issue
```

#### Pull Request Process
1. **Create PR** with descriptive title
2. **Link Jira ticket** in description
3. **Request reviews** from team members
4. **Address feedback** promptly
5. **Squash and merge** after approval and CI passes

## Quality Assurance

### Quality Week Framework

Every 6 weeks (every 3rd sprint), we conduct a **Quality Week**:

#### Goals
- Improve application stability
- Address user pain points
- Reduce technical debt
- Strengthen team focus

#### Process
1. **Issue Collection** (2 weeks prior)
2. **Prioritization** (1 week prior)
3. **Execution** (1 full week)
4. **Review & Retrospective**

#### Issue Categories
- 🔥 **Critical Bugs**: App crashes, security issues
- 😤 **User Pain Points**: Consistent user frustrations
- 🐛 **High-Impact Bugs**: Issues affecting many users
- ⚡ **Performance Issues**: Optimization opportunities
- 🧹 **Technical Debt**: Code cleanup, refactoring

### Testing Strategy

#### Unit Testing (Vitest)
```typescript
import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import BaseButton from '@/components/BaseButton.vue'

describe('BaseButton', () => {
  it('renders correctly', () => {
    const wrapper = mount(BaseButton, {
      slots: { default: 'Click me' }
    })
    expect(wrapper.text()).toBe('Click me')
  })
})
```

#### E2E Testing (Cypress)
```typescript
describe('User Flow', () => {
  it('should complete login process', () => {
    cy.visit('/login')
    cy.get('[data-cy=email]').type('user@example.com')
    cy.get('[data-cy=password]').type('password')
    cy.get('[data-cy=submit]').click()
    cy.url().should('include', '/dashboard')
  })
})
```

## Communication & Collaboration

### Daily Standup Guidelines

Every day at 1:00 PM CET, answer:
1. **Yesterday**: What did I complete?
2. **Today**: What will I work on?
3. **Blockers**: What impediments do I have?

**Rules:**
- Keep it brief (15 minutes max)
- Focus on sprint goal progress
- Detailed discussions happen after standup
- Update Jira before standup

### Code Review Best Practices

#### As a Reviewer:
- **Respond within 24 hours**
- **Focus on functionality, security, performance**
- **Check mobile compatibility**
- **Verify acceptance criteria are met**
- **Be constructive and respectful**

#### as a Reviewee:
- **Provide context** in PR description
- **Address feedback promptly**
- **Ask questions** if feedback is unclear
- **Test thoroughly** before requesting review

### Slack Communication

#### Channel Etiquette:
- **Use threads** for detailed discussions
- **@channel sparingly** (emergencies only)
- **Search before asking** (avoid duplicates)
- **Use appropriate channels** for different topics

#### Emoji Reactions:
- 👀 **Seen/Acknowledged**
- 🔍 **Investigating**
- ✅ **Approved/Completed**
- ❌ **Rejected/Invalid**
- 🚀 **Deployed/Released**

## Release Process

### Release Schedule

- **Development Releases**: Every Tuesday (merge to develop)
- **Staging Releases**: Bi-weekly Tuesdays (develop → staging)
- **Production Releases**: Tuesday after staging (staging → main)

### Release Checklist

#### Pre-Release:
- [ ] All sprint commitments completed
- [ ] Code review completed
- [ ] Testing completed (unit, E2E, manual)
- [ ] Documentation updated
- [ ] Stakeholder approval

#### Release:
- [ ] Merge to appropriate branch
- [ ] CI/CD pipeline passes
- [ ] Deployment verification
- [ ] Smoke testing
- [ ] Monitor for issues

#### Post-Release:
- [ ] Update Jira ticket status
- [ ] Notify stakeholders
- [ ] Monitor error rates
- [ ] User feedback collection

## Ongoing Resources

### Documentation
- **API Documentation**: Internal API docs
- **Component Library**: Storybook documentation
- **Architecture Decisions**: ADR documents
- **Process Updates**: This onboarding guide

### Learning Resources
- **Vue.js Documentation**: [vuejs.org](https://vuejs.org)
- **Ionic Documentation**: [ionicframework.com](https://ionicframework.com)
- **TypeScript Handbook**: [typescriptlang.org](https://typescriptlang.org)
- **Scrum Guide**: [scrumguides.org](https://scrumguides.org)

### Team Contacts
- **Team Lead**: [Name and contact]
- **Scrum Master**: [Name and contact]
- **Product Owner**: [Name and contact]
- **DevOps**: [Name and contact]

### Support Channels
- **Technical Questions**: #development channel
- **Process Questions**: Direct message Scrum Master
- **Urgent Issues**: #bug-reports channel
- **General Help**: #general channel

## Week 1 Checklist

### Day 1-2: Environment Setup
- [ ] Complete local development setup
- [ ] Join all relevant Slack channels
- [ ] Set up Jira notifications
- [ ] Review codebase structure

### Day 3-5: Process Integration
- [ ] Attend daily standups
- [ ] Participate in sprint ceremonies

### Week 2-4: Full Integration
- [ ] Take on first story from sprint backlog
- [ ] Implement feature using base-variant pattern
- [ ] Write tests for new functionality
- [ ] Create comprehensive PR

## Continuous Improvement

### Monthly Check-ins
- Review process effectiveness
- Gather feedback on onboarding experience
- Update documentation based on lessons learned
- Identify areas for improvement

---

**Welcome to the team!** 🎉

This onboarding guide is a living document. Please provide feedback on your experience and suggest improvements. Your input helps us create a better onboarding experience for future team members.

For questions or clarifications, reach out to your team lead or post in the #dev-team channel.

Happy coding! 🚀