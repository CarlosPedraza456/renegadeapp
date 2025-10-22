<template>
	<LogInWrapper :logo="false">
		<template #form>
			<rng-header class="mobile-header" :can-go-back="true">
				<template v-slot:left>
					<div>
						<span class="p extra-bold">{{ $t('forgotPassword.header') }}</span>
					</div>
				</template>
			</rng-header>

			<div class="forgot-password">
				<h2 class="forgot-password__title">{{ $t('forgotPassword.inputOTP.title') }}</h2>
				<p class="forgot-password__subtitle">
					{{ $t('forgotPassword.inputOTP.subtitle') }}
					<span class="bold">{{ props.email }}</span>
				</p>

				<CodeInput ref="codeInput" :currentCode="otpCode" @update:value="(value) => (otpCode = value)" />

				<p class="forgot-password__expired">{{ $t('forgotPassword.inputOTP.codeExpire') }} {{ formatTime(remainingTime) }}</p>
				<p class="forgot-password__resend" @click="onResend">Resend code</p>
			</div>
		</template>

		<template v-slot:action>
			<div class="forgot-password__next-wrapper">
				<secondary-button class="forgot-password__back" @click="emits('back')">
					{{ $t('singUp.actions.goBack') }}
				</secondary-button>

				<primary-button :disabled="otpCode.length !== 6" :loading="isLoading" class="forgot-password__confirm" @click="confirmOTP">
					{{ $t('forgotPassword.inputEmail.action.confirm') }}
				</primary-button>
			</div>
		</template>
	</LogInWrapper>
</template>
<script setup lang="ts">
import LogInWrapper from '@/components/log-in/LogInWrapper.vue'
import RngHeader from '@/components/RngHeader.vue'
import PrimaryButton from '@/components/buttons/PrimaryButton.vue'
import { ref, watch } from 'vue'
import { useDebounce } from '@/composables/useDebounce'
import CodeInput from '@/components/inputs/CodeInput.vue'
import { onMounted } from 'vue'
import { onBeforeUnmount } from 'vue'
import SecondaryButton from '@/components/buttons/SecondaryButton.vue'

interface IProps {
	email: string
	isLoading: boolean
}

interface IEmits {
	(name: 'confirmOTP', otp: string): void
	(name: 'resend'): void
	(name: 'back'): void
}

const emits = defineEmits<IEmits>()

const props = withDefaults(defineProps<IProps>(), {})

const otpCode = ref<string | undefined>('')
const remainingTime = ref(300)

let interval: ReturnType<typeof setInterval>

const confirmOTP = useDebounce(async () => {
	if (!otpCode.value) return

	if (otpCode.value.length !== 6) return

	emits('confirmOTP', otpCode.value)
}, 10)

const onResend = () => {
	emits('resend')
	resetTimer()
}

const resetTimer = () => {
	remainingTime.value = 300
	clearInterval(interval)
	startTimer()
}

const startTimer = () => {
	interval = setInterval(() => {
		// eslint-disable-next-line curly
		if (remainingTime.value > 0) {
			remainingTime.value--
		} else clearInterval(interval)
	}, 1000)
}

const formatTime = (seconds: number) => {
	const minutes = Math.floor(seconds / 60)
	const secs = seconds % 60
	return `${String(minutes).padStart(2, '0')}:${String(secs).padStart(2, '0')}`
}
watch(
	() => otpCode.value,
	async () => {
		await confirmOTP()
	}
)

onMounted(() => {
	startTimer()
})

onBeforeUnmount(() => {
	clearInterval(interval)
})

defineExpose({
	clear: () => {
		otpCode.value = ''
	},
})
</script>

<style lang="sass" scoped>
<<<<<<< HEAD
@use "src/sass/abstracts/mixins" as mixins
@use "src/sass/abstracts/variables" as variables
=======
@use "/src/sass/abstracts/mixins" as mixins
@use "/src/sass/abstracts/variables" as variables
>>>>>>> develop

.forgot-password
	display: flex
	flex-direction: column
	width: 100%
	padding: 1px 24px

	&__back
		display: none !important

	&__next-wrapper
		display: flex
		gap: 18px
		margin-top: 32px
		padding: 0 24px

	&__title
		@include mixins.h5

	&__subtitle
		margin-top: 8px
		margin-bottom: 24px
<<<<<<< HEAD
		color: $grey-4
		@include mixins.h8
		line-height: 16.2px
		@include mixins.regular
=======
		color: variables.$grey-4
		line-height: 16.2px
		@include mixins.regular
		@include mixins.h8
>>>>>>> develop


	&__expired
		margin-top: 33px
		text-align: center
		@include mixins.h7
		@include mixins.semi-bold

	&__resend
<<<<<<< HEAD
		@include mixins.h7
=======
>>>>>>> develop
		margin-top: 22px
		color: #0085FF
		text-align: center
		@include mixins.extra-bold
<<<<<<< HEAD
=======
		@include mixins.h7
>>>>>>> develop

	&__check-spam
		@include mixins.extra-bold


@include mixins.medium-huge

	.mobile-header
		display: none

	.forgot-password
		&__title
			@include mixins.h3

		&__subtitle
			margin-top: 12px

		&__next-wrapper
			margin-top: 48px

		&__back
			display: block !important
			flex: 1

		&__confirm
			flex: 1

		&__resend
			text-align: center
</style>
