# Base components
The **Base-Variant Component Pattern** aims to simplify complex component design by breaking components down into a simple **base component** while creating more specific **variant components** as needed.
As applications grow, keeping a single component highly customizable leads to excessive complexity. Instead, this pattern proposes **abstracting components into a minimal base component** and **building variants that extend its functionality or style.**
This guide expands on the pattern, provides detailed explanations, and demonstrates how to apply it.
## **Why Use the Base-Variant Component Pattern?**
### Problems with Overly Complex Components:
- Components with too many `props` and `slots` become less maintainable and harder to understand.
- Logic for different states (e.g., disabled, loading, or variants like "primary" or "secondary") may lead to sprawling conditionals in templates and styles.
- Styling and functionality for different use cases become intertwined, limiting flexibility.

### Benefits of the Pattern:
- **Simplifies the Base Component:** Base components serve as the foundation and handle only the core logic/styling/functionality.
- **Encourages Reusable Variants:** More complex or specific versions of a base component can be created as variants (e.g., `IconButton`, `DisabledButton`), keeping the base component cleaner and focused.
- **Promotes Composability:** Variants are composable and fully leverage the base component through inheritance, composition, and slots.
- **Easier Maintenance and Scalability:** New variants can be added without bloating the base component.

## **Implementation Guide**
### 1. **The Base Component**
The **base component** is the foundation for all its variants. It handles reusable logic, emits events, and ensures that the minimal functionality and styling are implemented.
Let's take the example of `BaseButton`.
#### BaseButton.vue (Base Component)
This is the simplest version of a button, focusing only on core functionality like slot support, default styles, and some basic props.
``` vue
<template>
  <button
    class="base"
    type="button"
    :disabled="disabled"
    @click="onClick"
  >
    <slot />
  </button>
</template>

<script setup>
const props = defineProps({
  disabled: {
    type: Boolean,
    default: false,
  },
})

const emit = defineEmits(['click'])

const onClick = (event) => {
  if (!props.disabled) {
    emit('click', event)
  }
}
</script>

<style scoped lang="sass">
.base
  padding: 10px
  border: none
  border-radius: 4px
  font-weight: bold
  cursor: pointer

  &:disabled
    background-color: #ccc
    cursor: not-allowed
</style>
```
### 2. **Adding Variants**
#### Variant: DisabledButton.vue
The **Disabled Button** variant demonstrates how we extend the `BaseButton`. In this case, we can set it to always use the `disabled` state.
``` vue
<template>
  <BaseButton :disabled="true">
    <slot />
  </BaseButton>
</template>
```
The logic is minimal because the `BaseButton` already handles the `disabled` state.
#### Variant: PrimaryButton.vue
The **Primary Button** variant applies a custom style. While we can use classes or props directly on the base, variants enable greater reusability, encapsulation, and consistency.
``` vue
<template>
  <BaseButton :class="'primary'">
    <slot />
  </BaseButton>
</template>

<style scoped lang="sass">
.primary
  background-color: #007bff
  color: white
  &:hover
    background: darkblue
</style>
```
#### Variant: IconButton.vue
The **Icon Button** variant is a button tailored to include an icon, showcasing how easily slots can be leveraged for advanced use cases.
``` vue
<template>
  <BaseButton>
    <span class="icon">
      <slot name="icon" />
    </span>
    <slot />
  </BaseButton>
</template>

<style scoped lang="sass">
.icon
  margin-right: 8px
</style>
```
Usage:
``` vue
<template>
  <IconButton>
    <template #icon>
      <img src="path/to/icon.png" alt="Icon" />
    </template>
    Click Me
  </IconButton>
</template>
```
#### Variant: LoadingButton.vue
A **Loading Button** is another common case where we extend the base component and add behavior for a specific use case.
``` vue
<template>
  <BaseButton :disabled="true">
    <span v-if="loading" class="spinner"></span>
    <slot v-else />
  </BaseButton>
</template>

<script setup>
const props = defineProps({
  loading: {
    type: Boolean,
    default: false,
  },
})
</script>

<style scoped lang="sass">
.spinner
  width: 16px
  height: 16px
  border: 2px solid #ccc
  border-top-color: #007bff
  border-radius: 50%
  animation: spin 0.5s linear infinite

@keyframes spin
  from
    transform: rotate(0deg)
  to
    transform: rotate(360deg)
</style>
```
Usage:
``` vue
<template>
  <LoadingButton :loading="true">
    Loading...
  </LoadingButton>
</template>
```
## **When to Use This Pattern**
Use the Base-Variant Component Pattern when:
- Components have multiple variations with distinct logic or styles.
- A growing application requires multiple similar components (e.g., different types of buttons, inputs, etc.).
- You want to centralize styling, make new components easy to extend, and reduce repetition.

Avoid this pattern for:
- Small, static components with no variations.
- Rare edge cases where a single use case doesn't justify additional abstraction.

**Conclusion:**
The Base-Variant Component Pattern is an excellent method for managing scalable, reusable UI components in Vue 3. By abstracting base functionality into simple components and building specific variants, you can keep your project modular, maintainable, and easy to extend over time. Follow this pattern to ensure consistency and flexibility as your app evolves.
