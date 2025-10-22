<template>
	<section class="numpad">
		<div class="numpad__row">
			<div :class="{ disabled: disabled }" class="numpad__row--button" @click="clickNumber(1)" @touchend="touchNumber(1)">1</div>
			<div :class="{ disabled: disabled }" class="numpad__row--button" @click="clickNumber(2)" @touchend="touchNumber(2)">2</div>
			<div :class="{ disabled: disabled }" class="numpad__row--button" @click="clickNumber(3)" @touchend="touchNumber(3)">3</div>
		</div>

		<div class="numpad__row">
			<div :class="{ disabled: disabled }" class="numpad__row--button" @click="clickNumber(4)" @touchend="touchNumber(4)">4</div>
			<div :class="{ disabled: disabled }" class="numpad__row--button" @click="clickNumber(5)" @touchend="touchNumber(5)">5</div>
			<div :class="{ disabled: disabled }" class="numpad__row--button" @click="clickNumber(6)" @touchend="touchNumber(6)">6</div>
		</div>

		<div class="numpad__row">
			<div :class="{ disabled: disabled }" class="numpad__row--button" @click="clickNumber(7)" @touchend="touchNumber(7)">7</div>
			<div :class="{ disabled: disabled }" class="numpad__row--button" @click="clickNumber(8)" @touchend="touchNumber(8)">8</div>
			<div :class="{ disabled: disabled }" class="numpad__row--button" @click="clickNumber(9)" @touchend="touchNumber(9)">9</div>
		</div>

		<div class="numpad__row">
			<div :class="{ disabled: disabled }" class="numpad__row--biometrics">
				<span v-if="biometrics && biometricInfo?.isAvailable" @click="emit('select:biometrics')" :class="getBiometricIcon"></span>
			</div>
			<div :class="{ disabled: disabled }" class="numpad__row--button" @touchend="touchNumber(0)" @click="clickNumber(0)">0</div>
			<div @click="clickDelete" @touchend="touchDelete">
				<span :class="{ disabled: disabled }" class="numpad__row--delete icon-erase"></span>
			</div>
		</div>
	</section>
</template>

<script setup lang="ts">
import { computed, onBeforeMount, ref } from 'vue'
import { softHaptics } from '@/composables/haptics.utils'
import { Capacitor } from '@capacitor/core'
import { BiometricAuth, BiometryType, CheckBiometryResult } from '@aparajita/capacitor-biometric-auth'

const emit = defineEmits(['numberPress', 'delete', 'select:biometrics'])
const biometricInfo = ref<CheckBiometryResult>(null)

defineProps({ disabled: { type: Boolean, default: false }, biometrics: { type: Boolean, default: false } })

const getBiometricIcon = computed(() => {
	if (
		biometricInfo.value?.biometryTypes?.includes(BiometryType.faceId) ||
		biometricInfo.value?.biometryTypes?.includes(BiometryType.faceAuthentication)
	)
		return 'icon-face-id'
	else return 'icon-fingerprint'
})

function clickNumber(number: number) {
	const platform = Capacitor.getPlatform()
	if (platform !== 'web') return

	emit('numberPress', number)
	softHaptics()
}

function clickDelete() {
	const platform = Capacitor.getPlatform()
	if (platform !== 'web') return

	emit('delete')
	softHaptics()
}

function touchNumber(number: number) {
	const platform = Capacitor.getPlatform()
	if (platform === 'web') return

	emit('numberPress', number)
	softHaptics()
}

function touchDelete() {
	const platform = Capacitor.getPlatform()
	if (platform === 'web') return

	emit('delete')
	softHaptics()
}

onBeforeMount(async () => {
	biometricInfo.value = await BiometricAuth.checkBiometry()
})
</script>

<script lang="ts">
export default {
	name: 'NumpadComponent',
}
</script>

<style scoped lang="sass">
<<<<<<< HEAD
@use "src/sass/abstracts/mixins" as mixins
@use "src/sass/abstracts/variables" as variables
=======
@use "/src/sass/abstracts/mixins" as mixins
@use "/src/sass/abstracts/variables" as variables
>>>>>>> develop

.numpad
	display: flex
	flex-direction: column
	gap: 32px

	&__row
		display: grid
		justify-content: center
		align-items: center
		grid-template-columns: 1fr 1fr 1fr
		gap: 24px

		&--button
<<<<<<< HEAD
			@include mixins.h6
			@include mixins.bold
=======
>>>>>>> develop
			width: 70px
			height: 70px
			background: variables.$background-card
			border-radius: 70px
			border: 1px solid rgba(43, 89, 195, 0.1)
			transition: scale 0.1s ease-in-out, opacity 0.2s ease-in-out
			user-select: none
			@include mixins.h6
			@include mixins.bold

			&.disabled
				opacity: 0.4
				pointer-events: none

			&:active
				scale: 0.94

		&--delete
			font-size: 42px
			color: rgba(43, 89, 195, 1)
			transition: scale 0.1s ease-in-out


		&--button, &--delete, &--biometrics
<<<<<<< HEAD
			@include mixins.flex-center
			& span
				font-size: 44px
				color: variables.$blue-link
=======
			& span
				font-size: 44px
				color: variables.$blue-link
			@include mixins.flex-center
>>>>>>> develop

			&.disabled
				opacity: 0.4
				pointer-events: none

			&:active
				scale: 0.94

@include mixins.medium-huge
	.numpad
		&__row
			&--button
				cursor: pointer

				&:hover:not(.disabled)
					background: rgba(43, 89, 195, 0.1)
					transform: scale(1.05)

			&--delete
				&:hover:not(.disabled)
					transform: scale(1.05)
					cursor: pointer
</style>
