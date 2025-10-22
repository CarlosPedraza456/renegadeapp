# MyRenegade Scrum Process

## Overview

This document defines the Scrum framework for MyRenegade development team, designed to improve delivery predictability, code quality, and team collaboration while addressing the current challenges with scattered projects and unmanaged bug reports.

## Sprint Structure

### Sprint Duration & Schedule
- **Sprint Length**: 2 weeks (10 working days)
- **Sprint Start**: Every Tuesday (aligned with release schedule)
- **Sprint End**: Monday (2 weeks later)

### Sprint Calendar Integration
```
Tuesday Week 1: Sprint Planning + Sprint Start
Wednesday-Friday Week 1: Development
Monday-Friday Week 2: Development
Monday Week 3: Sprint Review + Retrospective + Next Sprint Planning
Tuesday Week 3: New Sprint Start
```

## Team Structure

### Scrum Roles

#### Product Owner
- **Responsibilities**:
  - Maintain and prioritize Product Backlog
  - Define acceptance criteria for User Stories
  - Make scope decisions during sprint
  - Accept/reject completed work
  - Stakeholder communication

#### Scrum Master
- **Responsibilities**:
  - Facilitate Scrum ceremonies
  - Remove impediments
  - Coach team on Scrum practices
  - Protect team from external distractions
  - Maintain Jira boards and metrics

#### Development Team
- **Composition**:
  - Frontend Developers (Vue.js/Ionic)
  - Backend Developers
  - Mobile Developers (iOS/Android)
  - QA Engineers
- **Responsibilities**:
  - Estimate story points
  - Commit to sprint goals
  - Self-organize work
  - Maintain code quality standards

## Jira Configuration

### Issue Hierarchy
```
Epic (Business Goals)
├── Story (User Features)
│   ├── Task (Implementation work)
│   └── Sub-task (Specific technical work)
├── Bug (Defects)
└── Technical Task (Non-user facing work)
```

### Issue Types & Purpose
- **Epic**: Large business initiatives (3+ sprints)
- **Story**: User-facing features (1-2 sprints)
- **Task**: Implementation work without user story
- **Bug**: Defects needing fixes
- **Sub-task**: Breakdown of Stories/Tasks
- **Technical Task**: Refactoring, infrastructure, tools

### Components
- **Frontend** (Vue.js/Ionic)
- **Backend** (API/Services)
- **Mobile-iOS** (Capacitor iOS)
- **Mobile-Android** (Capacitor Android)
- **Admin-Panel** (Admin interface)
- **Desktop** (Webapp)
- **Infrastructure** (DevOps/CI/CD)

### Labels
```yaml
Priority Labels:
- critical-bug: Production-breaking issues
- user-pain-point: High user impact issues
- technical-debt: Code quality improvements
- performance: Performance optimizations
- security: Security-related work

Source Labels:
- user-feedback: Issues from user support
- analytics: Issues from monitoring/analytics
- quality-week: Selected for Quality Week

Platform Labels:
- ios: iOS-specific issues
- android: Android-specific issues
- web: Web application issues
```

### Custom Fields
- **Story Points**: Fibonacci scale (1,2,3,5,8,13,21)
- **Business Value**: High/Medium/Low
- **User Impact**: Critical/High/Medium/Low
- **Technical Risk**: High/Medium/Low
- **Platform**: iOS/Android/Desktop/Web/All

## Sprint Ceremonies

### 1. Sprint Planning (2 hours max for 2-week sprint)

#### Timing: Monday before sprint starts
#### Participants: Entire Scrum team

#### Agenda (Part 1 - 1 hours): What?
1. **Review Sprint Goal** (5 min)
   - Product Owner presents sprint objective
   - Team discusses and refines goal

2. **Backlog Review** (10 min)
   - Review top-priority stories
   - Clarify acceptance criteria
   - Discuss dependencies

3. **Capacity Planning** (30 min)
   - Team availability review
   - Account for holidays, PTO, meetings
   - Quality Week planning (if applicable)

4. **Story Selection** (15 min)
   - Select stories based on priority and capacity
   - Ensure sprint goal alignment

#### Agenda (Part 2 - 1 hours): How?
1. **Story Breakdown** (30 min)
   - Break stories into tasks
   - Identify technical approach
   - Estimate tasks in hours

2. **Sprint Commitment** (30 min)
   - Final sprint backlog review
   - Team commits to sprint goal
   - Identify potential risks

#### Sprint Planning Output:
- Sprint Goal defined
- Sprint Backlog committed
- All stories have acceptance criteria
- Tasks estimated and assigned

### 2. Daily Standup (15 minutes max)

#### Timing: Every day at 1:00 PM CET
#### Participants: Development team + Scrum Master

#### Format:
Each team member answers:
1. **Yesterday**: What did I complete?
2. **Today**: What will I work on?
3. **Blockers**: What impediments do I have?

#### Focus Areas:
- Progress toward sprint goal
- Impediments and blockers
- Collaboration opportunities
- Scope changes or risks

#### Standup Rules:
- Stand up (or virtual equivalent)
- Time-boxed to 15 minutes
- Details discussions happen after
- Update Jira board before standup

### 3. Sprint Review (30 minutes)

#### Timing: Monday after sprint ends
#### Participants: Scrum team + stakeholders

#### Agenda:
1. **Sprint Summary** (10 min)
   - Sprint goal achievement
   - Velocity and burndown review
   - Key metrics and outcomes

2. **Demo** (10 min)
   - Demonstrate completed features
   - Show user-facing improvements
   - Quality Week results (if applicable)

3. **Feedback & Next Steps** (10 min)
   - Stakeholder feedback
   - Product backlog updates
   - Upcoming priorities discussion

### 4. Sprint Retrospective (1.5 hours)

#### Timing: Monday after sprint review
#### Participants: Development team + Scrum Master

#### Format: Start-Stop-Continue
1. **Data Gathering** (30 min)
   - What went well? (Start/Continue)
   - What didn't go well? (Stop)
   - What should we try? (Start)

2. **Insights Generation** (30 min)
   - Group similar items
   - Identify root causes
   - Prioritize improvements

3. **Action Items** (30 min)
   - Select 1-3 improvement actions
   - Assign owners and deadlines
   - Define success criteria

#### Retrospective Topics:
- Code quality and technical debt
- Process efficiency
- Team collaboration
- Tool effectiveness
- Customer feedback impact

## Definition of Ready (DoR)

Stories must meet these criteria before sprint planning:

### User Stories:
- [ ] Written in user story format: "As a [user], I want [goal] so that [benefit]"
- [ ] Acceptance criteria defined and understood
- [ ] Dependencies identified and resolved
- [ ] Estimated with story points
- [ ] Mockups/designs available (if UI changes)
- [ ] Non-functional requirements specified
- [ ] Testable and demonstrable

### Bugs:
- [ ] Steps to reproduce documented
- [ ] Expected vs actual behavior clear
- [ ] Platform/environment specified
- [ ] Priority and severity assigned
- [ ] Screenshots/logs attached (if applicable)

### Technical Tasks:
- [ ] Clear objective and scope
- [ ] Technical approach outlined
- [ ] Impact assessment completed
- [ ] Acceptance criteria defined

## Definition of Done (DoD)

Work is only complete when all criteria are met:

### Code Quality:
- [ ] Code implemented according to requirements
- [ ] Code follows Vue.js/Ionic best practices
- [ ] TypeScript types properly defined
- [ ] ESLint and Prettier rules passing
- [ ] No console.log statements in production code

### Testing:
- [ ] Unit tests written for new functionality (Vitest)
- [ ] Component tests for Vue components (Storybook)
- [ ] E2E tests for critical user flows (Cypress)
- [ ] Manual testing completed on target platforms
- [ ] Accessibility testing completed

### Code Review:
- [ ] Code reviewed and approved by at least one team member
- [ ] Security considerations reviewed
- [ ] Performance impact assessed
- [ ] Mobile platform testing completed (iOS/Android)

### Documentation:
- [ ] API documentation updated (if applicable)
- [ ] Component documentation updated (Storybook)
- [ ] User-facing changes documented
- [ ] Configuration changes documented

### Deployment:
- [ ] Merged to develop branch
- [ ] Deployed to dev environment successfully
- [ ] Smoke tests passing
- [ ] Ready for staging deployment

## Bug Management Process

### Bug Report Flow (from Slack)

#### 1. Bug Reports (new Report happening)
```
🐛 **Bug Report Template**
**Title**: Brief description
**Platform**: iOS/Android/Desktop/Web
**Environment**: Dev/Staging/Production
**Severity**: Critical/High/Medium/Low

**Steps to Reproduce**:
1. Step 1
2. Step 2
3. Step 3

**Expected Result**: What should happen
**Actual Result**: What actually happens
**Screenshots**: [Attach if applicable]
**User Email**: [If from user report]
```

#### 2. Triage Process (Daily)
- **Reviewer**: Scrum Master or designated team member
- **Timeline**: Within 24 hours of report
- **Actions**:
  1. Create Jira ticket with label
  2. Assign severity and priority
  3. Add to appropriate component
  4. Assign to current sprint (if critical) or backlog

#### 3. Bug Prioritization
```yaml
Critical (P1):
  - App crashes
  - Data loss
  - Security vulnerabilities
  - Payment/transaction failures

High (P2):
  - Core feature failures
  - Significant UX issues
  - Performance degradation

Medium (P3):
  - Minor feature issues
  - Cosmetic problems
  - Edge case failures

Low (P4):
  - Nice-to-have improvements
  - Very minor issues
```

## Estimation Guidelines

### Story Point Scale (Fibonacci)
- **1 point**: Simple UI changes, configuration updates
- **2 points**: Small features, minor bug fixes
- **3 points**: Medium features, moderate complexity
- **5 points**: Complex features, multiple components
- **8 points**: Large features, significant complexity
- **13 points**: Very large features (should be broken down)
- **21+ points**: Epic-level work (must break down)

### Estimation Factors:
- **Complexity**: Technical difficulty
- **Uncertainty**: Unknown requirements or technical risk
- **Effort**: Time required for implementation
- **Dependencies**: External dependencies or team coordination

### Planning Poker Process:
1. Product Owner reads story and acceptance criteria
2. Team asks clarifying questions
3. Each team member selects estimate privately
4. Reveal estimates simultaneously
5. Discuss differences and re-estimate if needed
6. Reach consensus on final estimate

## Quality Week Integration

### Quality Week Sprint Planning
- **Frequency**: Every 6 weeks (every 3rd sprint)
- **Duration**: Full 2-week sprint
- **Focus**: Bug fixes, user pain points, technical debt
- **Process**: Follow normal sprint ceremonies with Quality Week backlog

### Quality Week Backlog Management
- **Epic**: "Quality Week [Month Year]"
- **Selection Criteria**: User impact, effort, strategic value
- **Capacity**: 80% normal velocity (account for testing/validation time)

## Metrics & Reporting

### Sprint Metrics
- **Velocity**: Story points completed per sprint
- **Burndown**: Daily progress toward sprint goal
- **Scope Creep**: Stories added mid-sprint
- **Sprint Goal Achievement**: % of sprint goals met

### Quality Metrics
- **Bug Escape Rate**: Bugs found in production
- **Cycle Time**: Time from start to done
- **Lead Time**: Time from request to delivery
- **Technical Debt**: Code quality metrics

### Team Health Metrics
- **Team Satisfaction**: Quarterly team surveys
- **Retrospective Actions**: % of improvements implemented
- **Impediment Resolution**: Average time to resolve blockers

## Tools & Automation

### Jira Automation Rules
1. **Auto-assign Component**: Based on file paths in commits
2. **Update Status**: When PR is merged
3. **Notify Stakeholders**: When stories are completed
4. **Quality Week Labeling**: Auto-add quality-week label during QW sprints

### Integration with Development Tools
- **GitHub**: Link PRs to Jira tickets
- **CI/CD**: Update Jira status on deployment

## Best Practices

### Sprint Planning
- Keep sprint goals simple and focused
- Don't over-commit - leave 20% buffer
- Include technical debt in every sprint
- Plan for Quality Week every 3rd sprint

### Daily Standups
- Focus on sprint goal progress
- Identify collaboration opportunities
- Keep discussions brief and focused
- Update Jira before standup

### Code Review
- Review within 24 hours
- Focus on functionality, security, performance
- Check mobile compatibility
- Verify acceptance criteria met

### Technical Debt Management
- Allocate 20% of sprint capacity to technical debt
- Prioritize debt that impacts velocity
- Document debt in Jira with technical-debt label
- Address debt during Quality Week

---

*This process should be reviewed and updated monthly based on team feedback and changing needs.*
