# **Styling Guidelines for the Project**

This project uses **Sass** for styling, following the **7-1 architecture pattern** to organize reusable styles, scoped component styles, and global themes. The approach ensures maintainable and modular code while leveraging **BEM methodologies** for CSS class conventions. It also includes helper mixins to handle responsiveness and reusable style patterns like placeholders, typography, and flexbox utilities.

---

## **Sass Folder Structure**

The project’s Sass folder is located under `src/assets/sass` and follows the **7-1 architecture pattern**, which organizes files into specific subfolders based on their role:

```
sass/
├── abstracts/          # Global variables, mixins, functions, and keyframes
│   ├── _variables.sass
│   ├── _mixins.sass
│   ├── _keyframes.sass
│   └── _breakpoints.sass
├── base/               # Reset, base styles, and typography
│   ├── _reset.sass
│   ├── _base.sass
│   ├── _typography.sass
│   └── _placeholders.sass
├── components/         # Component-specific styles
│   ├── _inputs.sass
│   ├── _pull-to-refresh.sass
├── main.sass           # Main Sass entry file
└── vueform-theme.sass  # Theme overrides for VueForm (if applicable)
```

### **Subfolders Overview**
1. **`abstracts/`**: Contains reusable helpers like variables, mixins, and keyframes to ensure consistent styles across the project.
2. **`base/`**: Defines base styles like resets, global typography, placeholders, and default styles for HTML elements.
3. **`components/`**: Includes styles scoped specifically to individual components.
4. **`main.sass`**: Imports the contents of all subdirectories and serves as the entry point for the Sass files.

---

## **Key Styling Guidelines**

### 1. **BEM Methodology**
We follow the **Block-Element-Modifier (BEM)** convention for naming CSS classes. This ensures clarity and scalability in class management:
- **Block**: The root of a component (e.g., `button`).
- **Element**: A child or part of the block (e.g., `button__icon`).
- **Modifier**: A variation or state of the block or element (e.g., `button--primary` or `button--disabled`).

#### Example:
```sass
.button           // Block
.button__icon     // Element
.button--primary  // Modifier
```

> Note: Though scoped styles are used for most Vue components, BEM conventions make the CSS more readable and reusable, especially for larger components or shared styles.

---

### 2. **Reusable Styles in `abstracts/`**

Reusable styles like variables, mixins, keyframes, and breakpoints are encapsulated in the `abstracts/` folder. These are imported into other files as needed.

#### Variables
Centralized variables promote consistent theming, including colors, font families, and spacing.

Example from `_variables.sass`:
```sass
$primary-color: #007bff
$base-padding: 16px
$white: hsl(0, 0%, 98%)
```

#### Mixins
Mixins reduce code repetition for media queries, typography, and utility functions:

- **Media Queries**: Use predefined mixins for responsive design:
```sass
// media query for desktop mode
@include medium-huge
  background-color: lightblue

// media query for mobile devices
@include small-medium
  background-color: darkblue

```

- **Flexbox Utilities**: Simplify flexbox layouts:
```sass
@mixin flex-center
  display: flex
  align-items: center
  justify-content: center

@include flex-center
  height: 100vh
  width: 100vw
```

- **Typography**: Use consistent font sizes and fonts:
```sass
@include h1
  margin-bottom: 24px;
```

---

### 3. **Base Styles in `base/`**

The `base/` folder contains styles for foundational elements like resets, base typography, and placeholders.

#### `_reset.sass`
The reset file removes default browser styling to ensure uniform design across browsers:
```sass
html, body, div, span, applet, object, iframe,
h1, h2, h3, h4, h5, h6, p, blockquote, pre,
a, abbr, acronym, address, big, cite, code,
del, dfn, em, img, ins, kbd, q, s, samp,
small, strike, strong, sub, sup, tt, var, b,
u, i, center, dl, dt, dd, ol, ul, li,
fieldset, form, label, legend, table, caption,
tbody, tfoot, thead, tr, th, td,
article, aside, canvas, details, embed, 
figure, figcaption, footer, header, hgroup, 
menu, nav, output, ruby, section, summary,
time, mark, audio, video
  margin: 0
  padding: 0
  border: 0
```

#### `_typography.sass`
This file imports fonts and defines typography styles for headings (`h1`, `h2`, etc.) and paragraphs:

```sass
h1, .h1
  font-size: 56px
  font-family: "Poppins", sans-serif

p, .p
  font-size: 16px
  @include regular
```

#### `_placeholders.sass`
Defines common styles for temporary elements or loaders. Example:
```sass
.placeholder
  animation: pulse 2s ease-in-out infinite
```

---

### 4. **Component Styles**

Each component has its own corresponding file in `components/`. These styles are **scoped** to avoid clashes with other components.

#### Example: Scoped Component Styles
Define styles for a button component in `BaseButton`:
```sass
.button
  padding: 8px 16px
  border-radius: 4px
  cursor: pointer
  background-color: $primary-color

.button--disabled
  background-color: $grey-3
  cursor: not-allowed
```

---

### 5. **Responsive Design**

Responsive design is handled via **Sass mixins** and **container queries**. Breakpoints are predefined in `_breakpoints.sass` and used with mixins for consistency.

#### Example:
```sass
$breakpoints: (
  medium: 768px,
  large: 1024px,
  huge: 1200px,
)

// Usage in a mixin:
@mixin medium
  @media (min-width: map-get($breakpoints, medium))
    @content

@include medium
  font-size: 18px
```

---

### 6. **Media/Container Queries**

For container-specific and media-responsive adjustments, use the query mixins:

Example for media adjust:
```sass
@include medium
  font-size: 18px

@include huge
  font-size: 24px
```

---

## **Project Usage Guidelines**

1. **Modular Structure**:
    - Add component-specific styles to the `components/` folder while keeping globally reusable styles in `abstracts/` and `base/`.

2. **Scoped Styles with Vue**:
    - Always scope styles in `.vue` components unless you're working on the base Sass files for global styles.

3. **Responsive Utility**:
    - Use mixins for breakpoints or container queries to define responsiveness quickly.

4. **Typography Consistency**:
    - Always use predefined mixins or variables for consistent font sizes and families.

---

## **Key Advantages of This Styling System**

- **Separation of Concerns**: Each subfolder and file is responsible for specific styling functionality (e.g., typography, variables, mixins).
- **Customization via Variables**: Centralized control over the theme through variables.
- **Scalability**: New styles or components can be added without disruption.
- **Consistency**: Reusable patterns ensure a unified design language.

By following this structured approach, your project's styling will remain modular, clean, and maintainable as the application grows.
