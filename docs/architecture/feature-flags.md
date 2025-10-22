# Adding Feature Flags with LaunchDarkly in Vue

This guide explains how to add and manage **feature flags** using **LaunchDarkly** for projects with multiple environments, such as `renegade-staging` and `renegade-production`.

---

## **What are Feature Flags?**

Feature flags (or toggles) allow developers to enable/disable specific features in an application without deploying new code. LaunchDarkly is a robust platform specifically designed for feature flag management.

---

## **Setup LaunchDarkly**

### **1. Configure LaunchDarkly for Multiple Environments**

Make sure you already have LaunchDarkly projects set up with environments for **staging** and **production**.

### **2. Set Up Feature Flags in LaunchDarkly Dashboard**

1. **Go to the LaunchDarkly Dashboard**:
   - Select your project.

2. **Navigate to Feature Flags**:
   - Click on **Feature Flags** in the main navigation.

3. **Add Features Flags**:
   - Create a new flag: `isStrigaOnboardingAvailable`.
   - Set its default value to `false` (or `true`).
   - Configure targeting rules for different environments (e.g., `staging` vs `production`).

---

## **Using Feature Flags in Your Code**

Once LaunchDarkly is configured, you can access feature flags using the Vue SDK.

### **Access Feature Flags in Components**

Use the LaunchDarkly Vue SDK's composables to access flags in your components:

```typescript
import { useLDFlag } from 'launchdarkly-vue-client-sdk'

// Create a reactive reference to the feature flag
const isStrigaAvailable = useLDFlag('isStrigaOnboardingAvailable', false)

export { isStrigaAvailable }
```

---

## **Example Usage**

```
<template>
  <div>
    <h1>Welcome to Renegade!</h1>
    <div v-if="isStrigaAvailable">
      <button @click="onboardStriga">Start Striga Onboarding</button>
    </div>
    <div v-else>
      <p>Striga Onboarding is not available at the moment.</p>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { useLDFlag } from 'launchdarkly-vue-client-sdk'

// The second parameter is the default value if flag cannot be fetched
const isStrigaAvailable = useLDFlag('isStrigaOnboardingAvailable', false)

const onboardStriga = () => {
  console.log('Starting Striga onboarding...');
};
</script>
```

### **Key Notes for Example:**
- The button is conditionally rendered based on the `isStrigaAvailable` flag.
- The `isStrigaAvailable` feature flag is reactively updated when changes occur in LaunchDarkly.

---

## **Testing Feature Flags**

1. **Test in Staging**:
   - Deploy the app to staging.
   - Change the `isStrigaOnboardingAvailable` flag in LaunchDarkly for the staging environment and verify the behavior.

2. **Test in Production**:
   - Deploy the app to production.
   - Toggle the flag in production and confirm the app reflects the changes.

3. **Use LaunchDarkly's Debugger** (Optional):
   - LaunchDarkly provides debugging tools to see which flags a user receives and why.

---

## **Best Practices**

1. **Default Fallback Values**:
   - Always provide fallback values when using `useLDFlag` to handle cases where LaunchDarkly is unavailable.

2. **Separate LaunchDarkly Environments**:
   - Keep staging and production environments isolated to avoid accidental flag changes.

3. **Context Attributes**:
   - Use meaningful context attributes to enable powerful targeting rules.

4. **Documentation and Consistency**:
   - Maintain a list of active feature flags and their behavior to keep the team informed.

5. **Secure Flags**:
   - Use LaunchDarkly's targeting capabilities to secure sensitive features based on user attributes.

6. **Wait for Flags to Load**:
   - Use the `useLDReady` composable to ensure flags are loaded before making critical decisions:

```typescript
import { useLDReady } from 'launchdarkly-vue-client-sdk'

const ldReady = useLDReady()
```

---

With these steps, you can effectively manage and toggle feature flags in the app using LaunchDarkly for both staging and production environments.
