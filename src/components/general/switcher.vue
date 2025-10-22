<template>
	<div class="main-box" :class="{ disabled: isLoading }">
		<div
			v-for="tab in tabs"
			:key="tab.name"
			:class="{ active: tab.name === activeTab }"
			class="main-box__element h9"
			@click="updateTab(tab.name)">
			{{ tab?.title ?? tab.name }}
		</div>
	</div>
</template>

<script lang="ts" setup>
import { onMounted, PropType } from 'vue'
import { softHaptics } from '@/composables/haptics.utils'

defineProps({
	tabs: {
		required: true,
		type: Array as PropType<
			{
				name: string
				title?: string
			}[]
		>,
	},
	activeTab: {
		required: true,
		type: String,
	},
	isLoading: {
		required: true,
		type: Boolean,
	},
})

const emit = defineEmits(['update:tab'])

function updateTab(tabName) {
	emit('update:tab', tabName)
	softHaptics()
}

onMounted(() => {})
</script>

<script lang="ts">
export default {
	name: 'switcher-tab',
}
</script>
<style lang="sass" scoped>
<<<<<<< HEAD
@use "src/sass/abstracts/mixins" as mixins
@use "src/sass/abstracts/variables" as variables
=======
@use "/src/sass/abstracts/mixins" as mixins
@use "/src/sass/abstracts/variables" as variables
>>>>>>> develop

.main-box
	display: flex
	width: 152px
	height: 26px
	border-radius: 16px
	background-color: #091D46

	&.disabled
		opacity: 0.4
		user-select: none
		pointer-events: none

	&__element
<<<<<<< HEAD
		@include mixins.flex-center
		@include mixins.bold
=======
>>>>>>> develop
		width: 77px
		height: 26px
		border-radius: 16px
		color: rgba(240, 236, 236, 0.35)
		transition: background-color 0.2s ease-in-out, color 0.2s ease-in-out
		@include mixins.flex-center
		@include mixins.bold

		&.active
			background: rgba(0, 133, 255, 0.17)
			color: rgba(240, 236, 236, 1)
</style>
