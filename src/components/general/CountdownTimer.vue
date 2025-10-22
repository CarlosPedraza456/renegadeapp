<template>
	<div class="countdown-timer">
		<span v-if="!isExpired">{{ $t('strigaOnboard.countdownTimer.notExpired', { time: remainingTime }) }}</span>
		<span v-else>{{ $t('strigaOnboard.countdownTimer.expired') }}</span>
	</div>
</template>

<script lang="ts" setup>
import { ref, onMounted, onBeforeUnmount, watch } from 'vue'

interface Props {
	expiryDate: string;
}

const props = defineProps<Props>()
const emit = defineEmits(['expired'])

const remainingTime = ref<string>('')
const isExpired = ref<boolean>(false)
let intervalId: number | null = null

const calculateTime = () => {
	const now = new Date()
	const expiry = new Date(props.expiryDate)
	const timeDiff = expiry.getTime() - now.getTime()

	if (timeDiff <= 0) {
		isExpired.value = true
		remainingTime.value = ''
		if (intervalId !== null)
			clearInterval(intervalId)

		emit('expired')
	} else {
		const minutes = Math.floor(timeDiff / 1000 / 60)
		const seconds = Math.floor((timeDiff / 1000) % 60)
		remainingTime.value = `${minutes}:${seconds.toString().padStart(2, '0')}`
	}
}

onMounted(() => {
	calculateTime()
	intervalId = window.setInterval(calculateTime, 1000)
})

onBeforeUnmount(() => {
	if (intervalId !== null)
		clearInterval(intervalId)

})

watch(() => props.expiryDate, calculateTime)
</script>

<style scoped lang="sass">
.countdown-timer
	color: #FFF
	font-family: Satoshi, sans-serif
	font-size: 14px !important
	font-style: normal
	font-weight: 500
	line-height: 28px
</style>