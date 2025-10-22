<template>
	<main v-if="isTimeLeft" class="access-unavailable">
		<h5 class="access-unavailable__title">{{ $t('logIn.unavailable.title') }}</h5>
		<p class="access-unavailable__content">
			{{ title }}
		</p>
		<p v-if="!isBlocked" class="access-unavailable__contact">{{ $t('logIn.unavailable.subtitle') }}</p>
		<a class="access-unavailable__mail" href="mailto:support@myrenegade.net">support@myrenegade.net</a>

		<a class="access-unavailable__logout" @click="logOut"> {{ $t('logOut.header') }}</a>
	</main>
</template>

<script setup lang="ts">
import { logOut } from '@/composables/auth/auth.utils'
import { computed, ref } from 'vue'
import { Toasts } from '@/composables/Toasts'
import { useI18n } from 'vue-i18n'
import { UserPin } from '@/models/zypto/UserPin'
import moment from 'moment'

interface IProps {
	userPin: UserPin
}

const props = defineProps<IProps>()

const timeoutId = ref<NodeJS.Timeout | null>(null)

const isTimeLeftCountDown = ref(true)

const { t } = useI18n()

const startCountDown = async () => {
	const checkTime = () => {
		const coldTimeNotPass = moment().isBefore(moment(props.userPin.blockedToDate))

		isTimeLeftCountDown.value = !coldTimeNotPass
	}

	const timeoutCb = () => {
		checkTime()

		if (isTimeLeftCountDown.value) return

		if (timeoutId.value) clearTimeout(timeoutId.value)

		timeoutId.value = setTimeout(() => {
			timeoutCb()
		}, 1000)
	}

	isTimeLeftCountDown.value = false

	checkTime()

	if (isTimeLeftCountDown.value) return

	if (timeoutId.value) clearTimeout(timeoutId.value)

	timeoutId.value = setTimeout(async () => {
		timeoutCb()
	}, 1000)
}

const isBlocked = computed(() => props.userPin.attempts >= 16)

const title = computed(() => {
	if (props.userPin.attempts <= 4)
		return `${t('logIn.unavailable.subtitleStep')} ${t('logIn.unavailable.minutes', {
			minutes: 5,
		})}`

	if (props.userPin.attempts > 4 && props.userPin.attempts <= 8)
		return `${t('logIn.unavailable.subtitleStep')} ${t('logIn.unavailable.minutes', {
			minutes: 30,
		})}`

	if (props.userPin.attempts > 8 && props.userPin.attempts <= 12)
		return `${t('logIn.unavailable.subtitleStep')} ${t('logIn.unavailable.hour', {
			hour: 1,
		})}`

	if (props.userPin.attempts > 12 && props.userPin.attempts >= 16) return `${t('logIn.unavailable.blocked')}`

	return ''
})

const isTimeLeft = computed(() => {
	let leftAttempt = 0

	if (props.userPin.attempts <= 4) leftAttempt = 4 - props.userPin.attempts

	if (props.userPin.attempts > 4 && props.userPin.attempts <= 8) leftAttempt = 8 - props.userPin.attempts

	if (props.userPin.attempts > 8 && props.userPin.attempts <= 12) leftAttempt = 12 - props.userPin.attempts

	if (props.userPin.attempts > 12 && props.userPin.attempts <= 16) leftAttempt = 16 - props.userPin.attempts

	if (props.userPin.attempts >= 16) return true

	if (leftAttempt !== 0) return false

	startCountDown()

	return !isTimeLeftCountDown.value
})

const showWarning = () => {
	let leftAttempt = 0

	if (props.userPin.attempts <= 4) leftAttempt = 4 - props.userPin.attempts
	if (props.userPin.attempts > 4 && props.userPin.attempts <= 8) leftAttempt = 8 - props.userPin.attempts
	if (props.userPin.attempts > 8 && props.userPin.attempts <= 12) leftAttempt = 12 - props.userPin.attempts
	if (props.userPin.attempts > 12 && props.userPin.attempts <= 16) leftAttempt = 16 - props.userPin.attempts

	if (leftAttempt !== 0)
		Toasts.invokeErrorToast({
			message: t('toasts.attemptsRemaining', { value: leftAttempt }, leftAttempt),
		})
}

defineExpose({
	showWarning
})
</script>

<style scoped lang="sass">
@use "/src/sass/abstracts/mixins" as mixins
@use "/src/sass/abstracts/variables" as variables

.access-unavailable
<<<<<<< HEAD
	@include mixins.flex-center
=======
>>>>>>> develop
	flex-direction: column
	gap: 4px
	position: absolute
	top: 0
	left: 0
	width: 100dvw
	height: 100dvh
	background: rgba(0, 0, 0, 0.75)
	backdrop-filter: blur(5px)
	animation: fade-in 0.5s ease-in-out
	@include mixins.flex-center

	&__title
<<<<<<< HEAD
		@include mixins.h5
		@include mixins.extra-bold
=======
>>>>>>> develop
		line-height: 170.5%
		@include mixins.h5
		@include mixins.extra-bold
	&__content
		@include mixins.p
		@include mixins.extra-bold
	&__contact
<<<<<<< HEAD
		@include mixins.h7
		color: rgba(255, 255, 255, 0.75)
		@include mixins.extra-bold
=======
		color: rgba(255, 255, 255, 0.75)
>>>>>>> develop
		padding-top: 3px
		@include mixins.h7
		@include mixins.extra-bold

	&__mail
<<<<<<< HEAD
		@include mixins.p
		@include mixins.extra-bold
=======
>>>>>>> develop
		padding-top: 6px
		color: #0085FF
		line-height: normal
		@include mixins.p
		@include mixins.extra-bold
	&__logout
<<<<<<< HEAD
		@include mixins.extra-bold
		@include mixins.p
=======
>>>>>>> develop
		position: absolute
		bottom: 200px
		color: #0085FF
		@include mixins.extra-bold
		@include mixins.p


@include mixins.medium-huge
	.access-unavailable
		&__logout
			bottom: 300px !important
			@include mixins.extra-bold
</style>
