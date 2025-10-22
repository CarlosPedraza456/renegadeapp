# Renegade App (cross-platform)
An **Ionic application** built with **Vue** and **TypeScript**. This project incorporates a modern tech stack using **Vite**, **Capacitor**, **Pinia**, and other cutting-edge tools like **Storybook**, **Vitest**, and more. The app is optimized for Android, iOS, and web platforms.

## Table of Contents
- [Introduction](#introduction)
- [Features](#features)
- [Technology Stack](#technology-stack)
- [Requirements](#requirements)
- [Getting Started](#getting-started)
- [Command Scripts](#command-scripts)
- [Environment Variables](#environment-variables)
- [Project Structure](#project-structure)
- [Styling](#styling)
- [Code Quality Tools](#code-quality-tools)
- [Contributing](#contributing)


## Introduction
`rng-webapp` is designed to provide a high-quality, performant mobile app experience while maintaining robust functionality for the web. Built with **Ionic Vue**, the project effortlessly bridges mobile and web experiences using **Capacitor** to deploy native features.
## Features
![Ionic](https://img.shields.io/badge/Ionic-%233880FF.svg?style=for-the-badge&logo=Ionic&logoColor=white)
![Vue badge](https://img.shields.io/badge/Vue%20js-35495E?style=for-the-badge&logo=vuedotjs&logoColor=4FC08D)
![Typescript badge](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)
![Storybook](https://img.shields.io/badge/-Storybook-FF4785?style=for-the-badge&logo=storybook&logoColor=white)


- **Capacitor Integration**: Access native device features for Android and iOS.
- **State Management**: Built using **Pinia** for predictable, modern state management.
- **Internationalization**: Seamless support using **Vue-i18n**.
- **Testing Suite**: E2E tests with **Cypress** and unit tests with **Vitest**.
- **Storybook**: Visualize and test UI components in isolation.
- **Multiple Build Environments**: Easily switch between `dev` and `prod`.
- **Modern Workflow**: Supports formatting with **Prettier**, linting with **ESLint**, and hooks with **Husky**.

## Technology Stack
![Vue.js](https://img.shields.io/badge/vuejs-%2335495e.svg?style=for-the-badge&logo=vuedotjs&logoColor=%234FC08D)
![Ionic](https://img.shields.io/badge/Ionic-%233880FF.svg?style=for-the-badge&logo=Ionic&logoColor=white)
![Vite](https://img.shields.io/badge/vite-%23646CFF.svg?style=for-the-badge&logo=vite&logoColor=white)
![cypress](https://img.shields.io/badge/-cypress-%23E5E5E5?style=for-the-badge&logo=cypress&logoColor=058a5e)
![Vitest](https://img.shields.io/badge/-Vitest-252529?style=for-the-badge&logo=vitest&logoColor=FCC72B)
![Storybook](https://img.shields.io/badge/-Storybook-FF4785?style=for-the-badge&logo=storybook&logoColor=white)


- **Framework**: [Vue.js 3]() & [Ionic Vue]()
- **Build Tool**: [Vite]()
- **State Management**: [Pinia]()
- **Internationalization**: [Vue-i18n]()
- **Native Features**: [Capacitor]() Plugins
- **Testing**: [Cypress]() (E2E), [Vitest]() (Unit), [Storybook]() (Component)

## Requirements
![NodeJS](https://img.shields.io/badge/node.js-6DA55F?style=for-the-badge&logo=node.js&logoColor=white)
![PNPM](https://img.shields.io/badge/pnpm-%234a4a4a.svg?style=for-the-badge&logo=pnpm&logoColor=f69220)
![Ionic](https://img.shields.io/badge/Ionic-%233880FF.svg?style=for-the-badge&logo=Ionic&logoColor=white)

Before running the project, ensure your environment meets the following requirements:
- **Node.js**: v20+ _(LTS recommended)_
- **pnpm**: v9.0.0+ _(required for dependency management)_
- **Ionic CLI**: Install globally using:
``` sh
  npm install -g @ionic/cli
```
- **Android/iOS Development**:
    - Android Studio (for Android builds)
    - Xcode (for iOS builds)

## Getting Started
Follow these steps to get started:
1. **Clone the repository**:
``` sh
   git clone https://github.com/MyRenegadeApp/rng-webapp.git
```
2. **Navigate to the project directory**:
``` sh
   cd rng-webapp
```
3. **Install dependencies** (using `pnpm`):
``` sh
   pnpm install
```
4. **Start the development server**:
``` sh
   pnpm start:dev
```
5. **Get `google-services` folder and `.env.*.full` files from team**
6. **Preview the app in a browser**:
   Visit [http://localhost:5173]().

## Command Scripts
Here’s a summary of key `pnpm` commands available in the project:

| Command | Description |
| --- | --- |
| `pnpm dev` | Start development server with live reload. |
| `pnpm build` | Generate production-ready build files for web deployment. |
| `pnpm serve` | Serve the `dist` folder locally for testing production builds. |
| `pnpm start:dev` | Start the app in **dev environment**, with environment-specific configurations. |
| `pnpm start:prod` | Start the app in **production environment**. |
| `pnpm format` | Format the codebase using **Prettier**. |
| `pnpm lint` | Run **ESLint** to lint and fix code issues. |
| `pnpm test:unit` | Run unit tests using **Vitest**. |
| `pnpm test:e2e` | Run **Cypress** E2E tests (headless mode). |
| `pnpm storybook` | Start **Storybook** to visualize components. |
| `pnpm build-storybook` | Build the Storybook project for deployment. |
| `pnpm build:android:dev` | Build the app for Android in **dev environment**. |
| `pnpm build:ios:prod` | Build the app for iOS in **prod environment** _(requires Xcode)_. |
## Environment Variables
The app uses environment variables to configure behavior for different environments. Add these in a `.env` file:
``` env
# Example Configuration
VITE_APP_BASE_URL=https://api.example.com
VITE_APP_ENV=development
FIXER_API_KEY=<insert_key_here>
```
## Project Structure
Here’s an overview of the main folders in the project:
``` 
.
├── android
├── assets
├── coverage
├── dist
├── docs
├── google-services
├── icons
├── ios
├── node_modules
├── public
├── scripts
├── src
│   ├── adapters
│   ├── api
│   ├── assets
│   ├── components
│   ├── composables
│   ├── config
│   ├── constants
│   ├── layouts
│   ├── locales
│   ├── models
│   ├── router
│   ├── sass
│   ├── stores
│   ├── theme
│   ├── utils
│   ├── validator
└───└── views
```
## Styling

![SASS badge](https://img.shields.io/badge/Sass-CC6699?style=for-the-badge&logo=sass&logoColor=white)

[SASS](https://sass-lang.com/) has been chosen to be the default CSS extension language.
Styling will follow the [BEM](https://getbem.com/) methodology to maintain a readable and reusable code


### Code quality tools

![ESLint badge](https://img.shields.io/badge/eslint-3A33D1?style=for-the-badge&logo=eslint&logoColor=white)
![Prettier badge](https://img.shields.io/badge/prettier-1A2C34?style=for-the-badge&logo=prettier&logoColor=F7BA3E)
![Cypress badge](https://img.shields.io/badge/Cypress-17202C?style=for-the-badge&logo=cypress&logoColor=white)
![Storybook](https://img.shields.io/badge/-Storybook-FF4785?style=for-the-badge&logo=storybook&logoColor=white)

We are using [vitest](https://vitest.dev/) and [cypress](https://www.cypress.io/) to create both unit, [component](https://docs.cypress.io/guides/component-testing/overview) and [E2E](https://docs.cypress.io/guides/end-to-end-testing/writing-your-first-end-to-end-test) tests.

For an extra code-quality layer, [ESLint](https://eslint.org/), [Prettier](https://prettier.io/) and [Husky](https://typicode.github.io/husky/) are already set up and will be executed on the pre-commit hook.

## Contributing
We welcome contributions! Please ensure your code adheres to the following guidelines:
- **Run Linter**:
``` sh
  pnpm lint
```
- **Write/Update Tests**:
  Add/update unit tests and storybook story (for components only) for any code changes.
- **Follow Commit Guidelines**: Use [Conventional Commits](https://www.conventionalcommits.org/en/v1.0.0/).
- All features and fixes should be added with a PR to at least 1 of the team members

## 📚 Documentation

**[📖 Complete Documentation →](docs/README.md)**

### Quick Start Guides
- **[Onboarding Guide](docs/development/onboarding.md)** - New developer setup
- **[Git Workflow](docs/ci/git-workflow.md)** - Branching strategy and deployment
- **[Environment Setup](docs/deployment/environments.md)** - Dev, staging, and production

### Development Guides
- **[Base Components](docs/development/best-practices/base-components.md)** - Component architecture
- **[Styling Guidelines](src/sass/readme.md)** - SCSS and BEM methodology  
- **[Layout System](src/layouts/readme.md)** - Page layout components
- **[Page Creation](src/views/readme.md)** - Building new pages

### Feature Implementation
- **[API Requests](docs/development/ky-request-library.md)** - HTTP client usage
- **[Guided Tours](docs/development/features/guided-tours-with-driver-js.md)** - User onboarding
- **[Pull to Refresh](docs/development/features/pull-to-refresh.md)** - Mobile interactions

### CI/CD & Deployment
- **[CI Pipeline](docs/ci/ci-pipeline.md)** - Build and test automation
- **[Deployment Process](docs/ci/deployment-pipeline.md)** - Release management
- **[Release Schedule](docs/deployment/release-schedule.md)** - Planning and timeline

