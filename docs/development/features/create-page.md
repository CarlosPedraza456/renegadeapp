# **How to Create a Page in the Project**
This guide provides a step-by-step overview of creating pages in the project, including how to use layouts, organize the page structure, and implement key features like headers and back actions. Follow these guidelines to maintain consistency and adhere to the project's standards.
---
## **Steps to Create a Page**
### 1. **Choose and Implement a Layout**
Layouts define the overall structure and functionality of a page. Based on the nature of the page, you can select the appropriate layout:
- **`DefaultPageLayout`**: For general-purpose pages with centralized content.
- **`MobileAdapterLayout`**: For mobile-first designs, especially when scrolling or adaptability is required.
- **`FormPageLayout`**: For structure-heavy, form-centric pages with branding elements.
#### How to Use a Layout
1. Import the selected layout into the page file.
2. Wrap the page content with the layout component.
3. Use `slot` elements to insert specific sections, such as the header or main content.
Example:
```vue template
<template>
    <mobile-adapter-layout>
        <!-- Header slot -->
        <template #header>
            <HeaderComponent />
        </template>

        <!-- Main content -->
        <template #default>
            <MainPageContent />
        </template>
    </mobile-adapter-layout>
</template>
```
[More info about layouts](/src/layouts/readme.md)
---
### 2. **Set Up Padding with Global Variables**
To ensure consistent spacing, the project uses **CSS variables** for padding and layout alignment. These variables are predefined in the global Sass configuration.
#### Common Variables:
- **`--screen-padding`**: Controls padding for the page content.
- **`--screen-sides-padding`**: Adds horizontal spacing on each side (without top or bottom padding).
- **`--tabs-height`**: Adjusts for the height of any tab bars (if applicable).
- **`--header-height`**: Adjusts for the height of a page header.
There are more variables that may help you on the page creation, all variables are in the sass folder, the file is called **_variables.sass**
#### Example for Applying Page Padding
Set padding for the page using the predefined global variables:
```sass
.page-class
    padding: var(--screen-padding)
    width: 100%
    height: calc(100dvh - var(--tabs-height) - var(--header-height))
```
The `calc` function ensures the page content dynamically adjusts to avoid overlaps with headers or tabs.
---
### 3. **Organize the Page Structure**
A well-organized page includes modular sections that are easy to maintain and extend. The project follows a structure where the page is divided into distinct sections using `article` and `section` tags.
#### Common Structure:
- **`<main>`**: Main container for the entire page.
    - Serves as the root structural element for the page layout.
    - Contains the core structure and acts as a wrapper for all page content.
    - Typically spans the full viewport height and applies global padding or margins using predefined CSS variables.
- **`<article>`**: Main content area within the page.
    - Acts as a high-level container to group related content logically.
    - Used to improve semantics and accessibility where a logical content grouping is necessary (e.g., dashboard, form wrapper, or primary page content).
    - Often styled for full width and aligned centrally.
- **`<section>`**: Subcontainers for individual sections like tools, content blocks, or forms.
    - Further divides the content inside the `<article>` into meaningful sections.
    - Each section encapsulates a specific feature or content block, such as a toolbar, cards, forms, or tiles.
    - Designed to create modular and reusable parts, improving maintainability and organization.
- Class names follow BEM conventions for clarity.
Example Template:
```vue template
<template>
    <mobile-adapter-layout>
        <template #header>
            <HeaderComponent />
        </template>
        <main class="page">
            <section class="page__section">
                <!-- Section content -->
            </section>
            <section class="page__another-section">
                <!-- Another section -->
            </section>
        </main>
    </mobile-adapter-layout>
</template>
```
Use [BEM methodology](/src/sass/readme.md#1-bem-methodology) to name classes (`block__element--modifier`), ensuring consistency across the project.
---
### 4. **Add a Header**
The header is an essential part of most pages, providing navigation context or quick actions. Headers in the project typically use a predefined component such as `RngHeader`.
#### How to Add a Header:
1. Use the `header` slot inside the layout.
2. Insert the `RngHeader` component or a custom header component.
3. If needed, add slots within the header for additional content or actions, such as icons or buttons.
Example Header Implementation:
```vue template
<template>
    <mobile-adapter-layout>
        <template #header>
            <rng-header>
                <!-- Left-aligned content -->
                <template #left>
                    <div>
                        <span class="header-title">Page Title</span>
                    </div>
                </template>
                <!-- Right-aligned content -->
                <template #right>
                    <native-settings class="header__icon" />
                </template>
            </rng-header>
        </template>
    </mobile-adapter-layout>
</template>
```
#### Header Customization:
- Use prebuilt slots in the `RngHeader` for left and right-aligned content.
- Add icons, titles, or additional elements as needed.
---
### 5. **Enable Back Actions**
To handle navigation and provide intuitive back actions for users, the project utilizes the `rng-header` component, which includes a built-in `BackButton`. This component simplifies the implementation of back actions by utilizing its `canGoBack` prop to toggle the visibility of the back button.
#### How to Enable Back Actions:
1. Add the `rng-header` component to your page inside the `header` slot.
2. Use the `canGoBack` prop to determine if the back button should be displayed.
3. The `BackButton` component automatically handles navigation using the Ionic `router.back()` functionality.
---
#### Example: Header with Back Actions
```vue
<template>
    <mobile-adapter-layout>
        <template #header>
            <rng-header :canGoBack="true">
                <template #left>
                    <!-- You can add additional content here if needed -->
                </template>
            </rng-header>
        </template>
        <!-- Main page content -->
        <article class="page">
            <section class="page__content">
                <p>Page Content Goes Here...</p>
            </section>
        </article>
    </mobile-adapter-layout>
</template>
```
---
#### Behind the Scenes
1. The `rng-header` component uses a `BackButton` to handle back navigation:
    - When `canGoBack` is set to `true`, the back button is visible and automatically listens for user interactions.
    - The `BackButton` is pre-configured to call the `router.back()` function.
2. This ensures minimal effort while maintaining consistent project standards for back navigation.
---
### When to Use Back Actions
- Use back actions on pages that are sub-navigations or are expected to return users to the previous page.
- Avoid displaying the back button (`canGoBack: false`) on primary navigation pages (e.g., home or dashboard pages) where back navigation may not be intuitive.
By using the `rng-header` component's built-in back functionality, you maintain seamless navigation control with minimal setup.
---
### 6. **Implement Stateful Elements**
Many page elements, such as toggles or sliders, rely on reactive data. Define **state** variables and implement **computed properties** or **methods** for dynamic updates.
#### Example:
```vue template
<script setup lang="ts">
import { ref } from 'vue'
const isVisible = ref(true)
</script>
<template>
    <section class="visibility-toggle">
        <visibility-toggle :is-visible="isVisible" @update:state="(value) => (isVisible = value)" />
    </section>
</template>
```
---
### 7. **Internationalization (i18n)**
Localize text within the page using the i18n composable (`useI18n`) and the `$t` translation method.
#### Example:
```vue template
<script setup>
import { useI18n } from 'vue-i18n'
const { t } = useI18n()
</script>
<template>
    <span>{{ t('page.title') }}</span>
</template>
```
---
### 8. **Add Pull-to-Refresh Behavior**
For pages requiring dynamic data fetches, implement the `PullToRefresh` library for a pull-to-refresh experience.
#### Steps:
1. Import and initialize `PullToRefresh` in the page's lifecycle hooks.
2. Define a specific refresh action using a method.
Example:
```javascript
import PullToRefresh from 'pulltorefreshjs'
PullToRefresh.init({
    mainElement: '#page-content-container',
    onRefresh: () => {
        // Fetch new data
    },
})
```
[More information about how to implement pull to refresh](/docs/page-related-features/pull-to-refresh.md)
---
### Summary of Key Points:
| **Feature**                | **Description**                                                                 |
|----------------------------|-------------------------------------------------------------------------------|
| **Layout**                 | Use the appropriate layout (`DefaultPageLayout`, `MobileAdapterLayout`, etc.)|
| **Global Padding**         | Use CSS variables (`--screen-padding`, etc.) for consistent spacing.         |
| **Page Organization**      | Organize sections using `article`/`section` with BEM class names.            |
| **Header**                 | Add headers using the `header` slot and `RngHeader`.                        |
| **Back Actions**           | Use `useIonRouter` to enable back navigation.                               |
| **Stateful Elements**      | Use Vue's reactive features for dynamic UI updates (e.g., toggles, sliders).|
| **Internationalization**   | Localize text with the i18n `$t` function.                                  |
| **Pull-to-Refresh**        | Enable dynamic refresh with `PullToRefresh`.                                |
By following these steps and adhering to the guidelines, you can develop maintainable and user-friendly pages aligned with the project's design system.
