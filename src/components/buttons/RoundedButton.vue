<template>
	<div ref="switcherEl" :class="{ loading: isLoading }" class="rounded-button" @click="softHaptics">
		<div :class="{ 'blue-placeholder': isLoading }" class="rounded-button__button">
			<span v-if="!isLoading" :class="icon"></span>
		</div>
		<div :class="{ placeholder: isLoading }" class="rounded-button__text">
			<span v-if="!isLoading">{{ $t(label) }}</span>
		</div>
	</div>
</template>
<script lang="ts">
export default {
	name: 'RoundedButton',
}
</script>

<script lang="ts" setup>
import { softHaptics } from '@/composables/haptics.utils'
import { nextTick, onMounted, ref } from 'vue'
import { driver } from 'driver.js'
import { useStorage } from '@vueuse/core'
import { useI18n } from 'vue-i18n'
import { App } from '@capacitor/app'

const props = defineProps({
	isLoading: {
		type: Boolean,
		default: false,
		required: false,
	},
	icon: {
		type: String,
		required: true,
	},
	label: {
		type: String,
		default: '',
		required: false,
	},
	popupTextI18n: {
		type: String,
		default: '',
		required: false,
	},
})

const { t } = useI18n()

const switcherEl = ref<HTMLDivElement | null>(null)

const SwitcherCardLinked = useStorage<boolean>(props.popupTextI18n, false)

function invokeTour() {
	nextTick(() => {
		if (!switcherEl.value) return

		const driverObj = driver()

		const onDeselected = () => {
			if (driverObj) driverObj.destroy()

			SwitcherCardLinked.value = true
		}

		App.addListener('backButton', () => {
			onDeselected()
		})

		switcherEl.value.addEventListener('click', onDeselected)

		driverObj.highlight({
			element: switcherEl.value,
			onDeselected,
			popover: {
				side: 'bottom',
				description: t(props.popupTextI18n),
				onPopoverRender: (popover) => {
					const infoIconDiv = document.createElement('div')
					infoIconDiv.className = 'icon-info'
					infoIconDiv.setAttribute('style', 'color:#66526E ')

					popover.wrapper.addEventListener('click', onDeselected)

					popover.wrapper.prepend(infoIconDiv)
				},
			},
		})
	})
}

onMounted(() => {
	if (props.popupTextI18n && !SwitcherCardLinked.value) setTimeout(invokeTour, 1000)
})
</script>

<style lang="sass" scoped>
@use "/src/sass/abstracts/mixins" as mixins
@use "/src/sass/abstracts/variables" as variables
@use "../../sass/base/placeholders" as placeholders

.rounded-button
<<<<<<< HEAD
	@include mixins.flex-center
=======
>>>>>>> develop
	gap: 8px
	width: 90px
	justify-content: flex-start !important
	flex-direction: column
	@include mixins.flex-center

	&.loading
		user-select: none

	&__button
<<<<<<< HEAD
		@include mixins.flex-center
=======
>>>>>>> develop
		width: 42px
		height: 42px
		border-radius: 90px
		padding: 10px
		background: variables.$background-card
		font-size: 22px
		@include mixins.flex-center

	&__text
<<<<<<< HEAD
		@include mixinssemi-bold
		@include mixins.h7
=======
>>>>>>> develop
		text-align: center
		@include mixins.semi-bold
		@include mixins.h7

		&.placeholder
			width: 70px
			height: 14px

@include mixins.medium-huge
	.rounded-button
		&:hover
			cursor: pointer
		&__button
			width: 56px
			height: 56px

			& span
				font-size: 30px
</style>
