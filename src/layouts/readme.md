# **Layouts Documentation**

## **Overview**

Layouts are essential to creating consistent user experiences throughout the application. They provide a structural foundation that helps maintain a uniform look and feel across different routes/pages while catering to specific design and functional needs.

This guide explains:
- How to use layouts in the project.
- When to use each available layout.
- How to incorporate headers within layouts.

---

## **Available Layouts**

### 1. **Default Page Layout**
The `DefaultPageLayout` is a versatile and general-purpose layout designed for most screens. It provides a standardized structure suitable for typical content-heavy pages.

#### Features:
- **Centralized content area**: Ensures a clean, centralized layout with padding.
- **Background flares**: Decorative background visuals.
- **Keyboard-aware positioning**: Dynamically adjusts some flare positions when the keyboard is visible.

#### When to Use:
- Use for pages that primarily display information or general UI components.
- Ideal for dashboards, content detail screens, or settings pages.

#### How to Use:
1. Wrap your page content in the `DefaultPageLayout`.
2. Use slots to insert specific sections, such as the header or main content:
    - **`header` slot**: For sticky headers or toolbars positioned at the top.
    - **`default` slot**: For the main page content.

Example Structure:
```vue template
<DefaultPageLayout>
  <template #header>
    <HeaderComponent />
  </template>
  <template #default>
    <MainContent />
  </template>
</DefaultPageLayout>
```

---

### 2. **Mobile Adapter Layout**
The `MobileAdapterLayout` is specifically designed to enhance the user experience on mobile devices. By providing container flexibility and scrollable options, it enables smooth functionality and adaptability for smaller screens.

#### Features:
- **Scrollable content area**: Allows for extended content pages and avoids fixed scroll issues on small screens.
- **Keyboard-awareness**: Adjusts background flare visuals based on keyboard visibility.

#### When to Use:
- Use for pages focused on mobile-first designs where scrolling content is expected.
- Perfect for list views, mobile form submissions, or compact screens.

#### How to Use:
1. Wrap your page content in the `MobileAdapterLayout`.
2. Use the `scrollable` prop if the content requires scrolling space.
3. Leverage header and default slots to organize content.

Props:
- **`scrollable`** (Boolean): Adds padding and adjusts behavior for scrolling.

Example:
```vue template
<MobileAdapterLayout scrollable>
  <template #header>
    <HeaderComponent />
  </template>
  <template #default>
    <ScrollableContent />
  </template>
</MobileAdapterLayout>
```

---

### 3. **Form Page Layout**
The `FormPageLayout` is tailored for form-heavy pages that require high visual clarity and precise alignment. It includes specific sections for branding, decorative elements, and the form itself.

#### Features:
- **Two-column design** (for larger screens): Splits the layout into branding/decorative visuals and the form.
- **Mobile-friendly fallback**: Adjusts to a single-column layout on small screens.
- **Decorative elements**: Supports decorative images, backgrounds, and branding imagery.
- **Keyboard-awareness**: Dynamically adjusts background flares when the on-screen keyboard is open.

#### When to Use:
- Use for authentication pages (e.g., login, registration, multi-step forms).
- Ideal for form-centric flows or input-intensive pages.

#### How to Use:
1. Wrap your form content in the `FormPageLayout`.
2. Use the `header` slot to add the title or page header.
3. Use the `default` slot for the main form component.

Example:
```vue template
<FormPageLayout>
  <template #header>
    <h1>Sign In</h1>
  </template>
  <template #default>
    <FormComponent />
  </template>
</FormPageLayout>
```

---

## **Headers in Layouts**

Headers are a fundamental part of many pages and should be consistent across the application. In the layouts, headers are handled via the `header` slot. Each layout ensures that headers are properly positioned and styled.

### Guidelines for Using Headers:
- Always use the **`header` slot** to define headers.
- Ensure that headers are lightweight and visually cohesive with the layout.
- If a page does not require a visible header, the layout automatically adjusts padding/margins (e.g., safe area handling).

### Example Usage:
Using a custom header with `DefaultPageLayout`:
```vue template
<DefaultPageLayout>
  <template #header>
    <HeaderComponent :title="'My Page'" />
  </template>
  <template #default>
    <MainContent />
  </template>
</DefaultPageLayout>
```

---

### Layout Comparison Table

| **Layout**             | **Purpose**                          | **Features**                                  | **Slots**         | **Best Use Case**                                                                 |
|-------------------------|--------------------------------------|-----------------------------------------------|-------------------|-----------------------------------------------------------------------------------|
| **DefaultPageLayout**   | General-purpose page layout          | Centralized content, background flares        | `header`, `default` | Dashboards, general pages, settings                                             |
| **MobileAdapterLayout** | Mobile-specific layout               | Scrollable content, keyboard adjustments      | `header`, `default` | Mobile-first designs, lists, compact UI                                         |
| **FormPageLayout**      | Form-focused layout                  | Two-column layout (desktop), branding visuals | `header`, `default` | Authentication pages (login, signup), multi-step forms, input-intensive flows   |

---

## **Dynamic Adjustments**

### Background Flares:
Each layout contains **decorative flares** (visual elements like blurred shapes) that adapt dynamically depending on:
- Keyboard visibility: Flares reposition or fade when the on-screen keyboard is opened.
- Device size: Desktop and mobile flares differ to optimize design across devices.

### Keyboard Responsiveness:
Layouts subscribe to the **keyboard store** to dynamically adjust flare positions or hide redundant visuals when necessary.

---

## **Recommendations for Layout Selection**

1. **Start with `DefaultPageLayout`**:
    - Most pages will use this layout unless there are specific requirements.

2. **Use `MobileAdapterLayout` for mobile-first designs**:
    - Ideal for content-rich pages and is tailored for smaller screens.

3. **Opt for `FormPageLayout` for branding-heavy or form-centric flows**:
    - Brings decorative and structural focus to forms.

By thoughtfully selecting and applying the appropriate layout, you ensure that your application maintains a consistent, user-friendly experience across all pages.
