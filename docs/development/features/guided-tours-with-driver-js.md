# Creating a Guided Tour with Driver.js

Driver.js is a lightweight and highly customizable library to create guided tours, showcasing important features of your application. This guide explains how to integrate Driver.js with a Vue 3 project and create a guided tour experience.

---



### **Initializing Driver.js**

Driver.js allows you to define steps or highlight specific elements in your UI. In a Vue 3 component:

1. Import `driver.js`.
2. Create an instance of Driver.js.
3. Define a list of steps with selectors and corresponding popovers.
4. Use the `highlight()` or `defineSteps()` methods to register the steps.

---

## **Implementation Example**

Below is an example guided tour for your `home` layout:

### **Template Setup with Highlightable Elements**

Add `id` or `class` attributes to the elements you want to highlight in the tour.

```vue
<template>
  <mobile-adapter-layout id="home">
    <template #header>
      <rng-header>
        <template v-slot:left>
          <div id="header-greeting">
            <span class="p extra-bold">{{ $t('home.header') }}</span>
            <span class="p home__name extra-bold">{{ capitalizeName(userStore?.user?.firstName) }}</span>
          </div>
        </template>
        <template v-slot:right>
          <native-settings class="header__icon" id="settings-icon" />
        </template>
      </rng-header>
    </template>

    <article class="home">
      <section class="home__dashboard">
        <div class="home__dashboard--account" id="main-dashboard">
          <swiper-container
            ref="slider"
            :slides-per-view="sliderRatio"
            :space-between="8"
            centered-slides
            @swiperslidechange="({ detail }) => (swiperIndex = detail[0].realIndex)">
            <swiper-slide>
              <div id="dashboard-card" class="swiper-slide-card">Card 1</div>
            </swiper-slide>
          </swiper-container>
        </div>
      </section>

      <button id="start-tour" @click="startTour">Start Tour</button>
    </article>
  </mobile-adapter-layout>
</template>
```

---

### **Vue Script: Driver.js Integration**

Import and create a Driver.js tour in the component.

```ts
<script lang="ts" setup>
import { ref } from 'vue';
import { driver } from 'driver.js';
import 'driver.js/dist/driver.min.css';

// Define a Driver.js instance
const startTour = () => {
  const tourDriver = driver();

  tourDriver.defineSteps([
    {
      element: '#header-greeting', // Highlight the greeting in the header
      popover: {
        title: 'Header Greeting',
        description: 'This is where we welcome users with their name.',
        position: 'bottom',
      },
    },
    {
      element: '#settings-icon', // Highlight the settings icon
      popover: {
        title: 'Settings',
        description: 'Access your settings here.',
        position: 'bottom',
      },
    },
    {
      element: '#main-dashboard', // Highlight the main dashboard
      popover: {
        title: 'Dashboard',
        description: 'This is the main dashboard where you can access your information.',
        position: 'top',
      },
    },
    {
      element: '#start-tour', // Highlight the tour start button
      popover: {
        title: 'Start Tour Button',
        description: 'Click here to start the tour anytime.',
        position: 'right',
      },
    },
  ]);

  // Start the tour
  tourDriver.start();
};
</script>
```

---

### **Customizing the Tour**

Driver.js provides several ways to customize your guided tours.

#### **Popover Options**
- **title**: Title of the popover box.
- **description**: Description or message for the highlighted element.
- **position**: Position of the popover relative to the element (`top`, `bottom`, `left`, `right`).
- **onPopoverRender**: Hook that is called when the popover is rendered.

Example:

```js
popover: {
  title: 'Dashboard Insights',
  description: 'Here you can see important metrics related to your account.',
  side: 'right',
  onPopoverRender: (popover) => {
    console.log('Popover is rendered:', popover);
  },
},
```

#### **Element Highlighting Options**
To provide custom configurations, add:

```js
{
  element: '#element-selector',
  stageBackground: 'rgba(0, 123, 255, 0.4)', // Background color outside the highlighted element
  opacity: 0.5,
}
```

---

### **Invoking the Tour Upon Page Load**

If you want to automatically start the tutorial on specific conditions, such as first-time visits:

```ts
import { onMounted } from 'vue';

onMounted(() => {
  const isFirstTime = localStorage.getItem('tourCompleted') !== 'true';

  if (isFirstTime) {
    startTour();
    localStorage.setItem('tourCompleted', 'true');
  }
});
```

---

### **Styling Overrides**

You can customize the Driver.js popover and highlighting styles by overriding its default styles:

```css
.driver-popover-title {
  font-size: 1.2rem;
  font-weight: bold;
}

.driver-popover-description {
  font-size: 1rem;
  color: #6c757d;
}

.driver-highlighted-element {
  border: 2px solid #007bff;
  border-radius: 5px;
}
```

---

## **Advanced Features**

### **Dynamic Popovers**
Driver.js supports functional hooks like `onPopoverRender`. Dynamically modify the popover appearance based on element content:

```js
onPopoverRender: (popover) => {
  const customIcon = document.createElement('span');
  customIcon.className = 'icon-information';
  popover.wrapper.prepend(customIcon);
},
```

### **Responsive Guides**
Ensure your guides work across devices by checking screen size before invoking a step:

```ts
const isMobile = window.innerWidth < 768;
if (!isMobile) startTour(); // Start tour only if on a non-mobile device
```

---

## **Conclusion**

This document provides a comprehensive overview of integrating Driver.js with a Vue 3 application. By using Driver.js, you can create intuitive onboarding flows or feature walkthroughs. You can customize and expand the implementation as needed for any application UI.
