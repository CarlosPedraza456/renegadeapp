<template>
	<div>
		<div class="sign-up__counter">{{ $t('singUp.checkInbox.counter') }} {{ formattedTime }}</div>

		<slot :timeLeft="timeLeft" />
	</div>
</template>
<script setup lang="ts">
import { computed, onUnmounted, ref } from 'vue'
import { onIonViewDidLeave } from '@ionic/vue'

const emit = defineEmits(['countdown-finished'])
const timeoutId = ref<typeof setTimeout | null>(null)

// const countdownTime: number = 10
const countdownTime: number = 5 * 60
const timeLeft = ref(countdownTime)

const formattedTime = computed(() => {
	const minutes = Math.floor(timeLeft.value / 60)
	const seconds = timeLeft.value % 60
	return `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`
})

function initCountDown() {
	timeLeft.value = countdownTime

	if (timeoutId.value) clearTimeout(timeoutId.value)

	timeoutId.value = setTimeout(() => {
		if (timeLeft.value > 0) timeLeft.value--

		setTimeout(() => {
			startCountdown()
		}, 1000)
	}, 1000)
}

function startCountdown() {
	if (timeoutId.value) clearTimeout(timeoutId.value)

	timeoutId.value = setTimeout(() => {
		if (timeLeft.value > 0) {
			timeLeft.value--
			startCountdown()
		} else emit('countdown-finished')
	}, 1000)
}

function resetToZero() {
	if (timeoutId.value) clearTimeout(timeoutId.value)
	timeLeft.value = 0
}

onIonViewDidLeave(() => {
	if (timeoutId.value) clearInterval(timeoutId.value)
})

onUnmounted(() => {
	if (timeoutId.value) clearInterval(timeoutId.value)
})

defineExpose({
	startCountdown: initCountDown,
	resetToZero,
})
</script>

<style lang="sass" scoped>
@use "/src/sass/abstracts/mixins" as mixins
@use "/src/sass/abstracts/variables" as variables


.sign-up
	display: flex
	flex-direction: column

	&__counter
		color: #F0ECEC
<<<<<<< HEAD
		@include mixins.h7
		@include mixins.semi-bold
=======
>>>>>>> develop
		margin-top: 33px
		text-align: center
		@include mixins.h7
		@include mixins.semi-bold
</style>
