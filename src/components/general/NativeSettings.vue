<template>
	<span class="native-settings icon-settings" @click="invokeNativeSettings"></span>
</template>

<script lang="ts" setup>
import { useIonRouter } from '@ionic/vue'

const router = useIonRouter()

/*interface IProps {
	native?: boolean
}

const props = withDefaults(defineProps<IProps>(), {
	native: true,
})*/

async function invokeNativeSettings() {
	return router.push({ name: 'settings' })

	// if (!props.native) return
	//
	// try {
	// 	if (window?.webkit?.messageHandlers) return await window.webkit.messageHandlers.openSettings.postMessage(null)
	// 	else if (Android) return Android?.openSettings()
	// } catch (e) {}
}
</script>

<script lang="ts">
export default {
	name: 'native-settings',
}
</script>

<style lang="sass" scoped>
<<<<<<< HEAD
@use "src/sass/abstracts/mixins" as mixins
@use "src/sass/abstracts/variables" as variables
@use "../../sass/base/placeholders"
=======
@use "/src/sass/abstracts/mixins" as mixins
@use "/src/sass/abstracts/variables" as variables
@use "/src/sass/base/placeholders" as placeholders
>>>>>>> develop

.native-settings
	font-size: 20px
</style>
