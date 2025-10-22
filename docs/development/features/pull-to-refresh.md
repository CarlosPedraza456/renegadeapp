# Implementing Pull-to-Refresh

This guide explains how to implement a pull-to-refresh feature using the `PullToRefresh` library and how to properly clean up the behavior when leaving the view to avoid unnecessary listeners or memory leaks.

---

### **How to Implement Pull-to-Refresh**

The pull-to-refresh functionality allows users to refresh the page's content by pulling it downward, adding an intuitive interaction method for refreshing balances, fetching data, or re-initializing the view.

#### **Steps to Add Pull-to-Refresh:**

1. **Import and Initialize `PullToRefresh`:**
   Ensure you have the `PullToRefresh` library installed in your project. Initialize it when the page or view is loaded.

2. **Identify the Main Element:**
   Choose the primary container on which the pull-to-refresh behavior should operate. This container should define the scrollable content area.

3. **Customize the Configuration:**
   Configure the behavior of `PullToRefresh` to suit your needs, including specifying the refresh trigger, icons, and the actual refresh logic.

4. **Provide the Refresh Action:**
   Implement the logic you want to execute when users trigger the pull-to-refresh event (e.g., refreshing balances or fetching new data).

---

#### **Example: Adding Pull-to-Refresh**

```vue
<script setup lang="ts">
import PullToRefresh from 'pulltorefreshjs'
import logger from '@/config/loggers'

// Refresh function for fetching updated data
async function refreshBalances() {
	try {
		// Example: Fetch updated balances or data
		console.log('Refreshing balances...')
		// Add your API calls or data updates here
	} catch (error) {
		logger.error('Error refreshing balances:', error)
	}
}

// Initialize Pull-to-Refresh when the view is entered
onIonViewDidEnter(() => {
	PullToRefresh.init({
		mainElement: '.home__tools--visibility', // Target the scrollable element
		triggerElement: '.mobile-adapter', // The visual "pull" happens on this element
		iconArrow: ' ', // Customize or remove the arrow icon as needed
		iconRefreshing: ' ', // Customize or remove the refreshing icon as needed
		shouldPullToRefresh: () => {
			// Ensure refreshing only triggers when the scroll position is at the top
			const ionContent = document.querySelector('ion-content#home')
			const innerScroll = ionContent?.shadowRoot?.querySelector('.inner-scroll')
			if (!innerScroll) return false
			return !innerScroll.scrollTop
		},
		onRefresh: async () => {
			// Fetch updated balances or perform desired action
			await refreshBalances()
		},
	})
})
</script>
```

---

### **How to Remove Pull-to-Refresh When Leaving the View**

It's important to cleanly remove the `PullToRefresh` behavior when the user navigates away from the current view to prevent memory leaks or leftover event listeners.

#### **Steps to Remove:**

1. Use `PullToRefresh.destroyAll()` when the view is about to leave.
2. Place this logic inside the lifecycle event for leaving the view, such as `onIonViewWillLeave`.

---

#### **Example: Removing Pull-to-Refresh**

```vue
<script setup lang="ts">
// Clean up Pull-to-Refresh listeners when leaving the view
onIonViewWillLeave(() => {
	PullToRefresh.destroyAll()
	console.log('Pull-to-Refresh destroyed')
})
</script>
```

---

### **Complete Example: Implementing and Removing Pull-to-Refresh**

```vue
<script setup lang="ts">
import PullToRefresh from 'pulltorefreshjs'
import logger from '@/config/loggers'

// Function to refresh content
async function refreshBalances() {
	try {
		console.log('Refreshing balances...')
		// Example: Fetch or update data
	} catch (error) {
		logger.error('Error refreshing:', error)
	}
}

// Initialize Pull-to-Refresh on view enter
onIonViewDidEnter(() => {
	PullToRefresh.init({
		mainElement: '.home__tools--visibility', // Element to attach this behavior
		triggerElement: '.mobile-adapter', // Triggering the pull interaction
		iconArrow: ' ', // Customize or remove the arrow icon
		iconRefreshing: ' ', // Customize or remove the refreshing icon
		shouldPullToRefresh: () => {
			const ionContent = document.querySelector('ion-content#home')
			const innerScroll = ionContent?.shadowRoot?.querySelector('.inner-scroll')
			if (!innerScroll) return false
			return !innerScroll.scrollTop // Trigger only at the top of the scroll
		},
		onRefresh: async () => {
			await refreshBalances() // Action to refresh the content
		},
	})
})

// Destroy Pull-to-Refresh on view leave
onIonViewWillLeave(() => {
	PullToRefresh.destroyAll()
	console.log('Pull-to-Refresh destroyed')
})
</script>
```

---

### **Key Considerations**
- **Element Selection:** Be specific with your `mainElement` to avoid unintentionally refreshing unrelated areas.
- **Memory Management:** Always destroy `PullToRefresh` on view leave to prevent memory leaks.
- **User Feedback:** Provide visual cues (e.g., updating icons or displaying a loading spinner) during the refresh action.
- **Scroll Conditions:** Ensure refreshing is only possible at the top of the scrollable content area using the `shouldPullToRefresh` option.

By following this process, you can efficiently add and remove the pull-to-refresh functionality, creating an intuitive and seamless user experience while ensuring memory and performance optimization in your application.
