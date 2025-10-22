<script lang="ts" setup>
import RngHeader from '@/components/RngHeader.vue'
import PrimaryButton from '@/components/buttons/PrimaryButton.vue'
// eslint-disable-next-line @typescript-eslint/no-unused-vars
import CodeInput from '@/components/inputs/CodeInput.vue'
import { computed, onBeforeMount, onUnmounted, ref, Ref } from 'vue'
import { useIonRouter } from '@ionic/vue'
import ErrorDialog from '@/components/modals/ErrorDialog.vue'
import SuccessDialog from '@/components/modals/SuccessDialog.vue'
import MobileAdapterLayout from '@/layouts/MobileAdapterLayout.vue'
import { useUserStore } from '@/stores/user.store'
import { storeToRefs } from 'pinia'
import BaseCard from '@/components/cards/BaseCard.vue'
import { useI18n } from 'vue-i18n'
import { StrigaUxPluginType } from '@/models/striga'

const userStore = useUserStore()
const { user } = storeToRefs(userStore)
const ionRouter = useIonRouter()

const { t } = useI18n()

const props = defineProps({
	type: {
		type: String,
		required: false,
		default: StrigaUxPluginType.PIN,
	},
	headerTitle: {
		type: String,
		default: 'OTP',
	},
	isLoading: {
		default: false,
		type: Boolean,
	},
	isSuccessModalOpened: {
		required: false,
		default: false,
		type: Boolean,
	},
	isErrorModalOpened: {
		required: true,
		default: false,
		type: Boolean,
	},
	isShowResend: {
		required: false,
		default: false,
		type: Boolean,
	},
})

const placeholderEmail = ref('example@gmail.com')
const otpCode: Ref<any | null> = ref(null)
const codeInput = ref<HTMLElement | null>(null)

const emit = defineEmits(['enter', 'leave', 'select:continue', 'update:errorModalState', 'update:successModalState', 'click:resend'])

const maskString = (str: string) => {
	if (str.length <= 2) return str

	return str.slice(0, 2) + '*'.repeat(Math.min(str.length - 2, 12)) + str.slice(14)
}
const maskedemail = computed(() => maskString(user?.value?.email || placeholderEmail.value))

const dynamicContent = computed(() => {
	return props.type === StrigaUxPluginType.THREE_DS
		? t('otp.content1')
		: props.type === StrigaUxPluginType.CARD_DETAILS
			? t('otp.content3')
			: t('otp.content2')
})

const dynamicTitle = computed(() => {
	return props.type === StrigaUxPluginType.THREE_DS
		? t('cards.see3DS.title')
		: props.type === StrigaUxPluginType.CARD_DETAILS
			? t('otp.titleCardDetails')
			: t('cards.seePinPage')
})

function changePinSuccess() {
	emit('update:successModalState', false)
	ionRouter.replace({ name: 'cards' })
	localStorage.removeItem('confirmationIdChange')
}

const openErrorModal = () => {
	otpCode.value = null

	emit('update:errorModalState', false)
}

const clickResend = () => {
	otpCode.value = null

	emit('click:resend')
}

onBeforeMount(() => {
	emit('enter')
})

onUnmounted(() => {
	emit('leave')
	otpCode.value = null
})
</script>

<template>
	<mobile-adapter-layout>
		<template #header>
			<rng-header can-go-back>
				<template v-slot:left>
					<p class="extra-bold">{{ dynamicTitle }}</p>
				</template>
			</rng-header>
		</template>
		<div class="container">
			<article class="otp">
				<section class="otp__content">
					<base-card class="otp__content--wrapper">
						<div class="otp__content__icon-container">
							<span class="otp__content--icon icon-Inbox"></span>
						</div>
						<h5 class="otp__content--title">{{ $t('otp.title') }}</h5>
						<!-- todo: ADD WHITE TEXT WITH BOLD TEXT -->
						<div class="otp__content--text">
							<span class="otp__content--content">{{ $t('otp.content') }}</span>
							<span class="otp__content--content--email"> “{{ maskedemail }}”. </span>
							<span class="otp__content--content">{{ dynamicContent }}</span>
						</div>

						<code-input ref="codeInput" :currentCode="otpCode" @update:value="(value) => (otpCode = value)" />
						<div v-if="isShowResend" class="otp__content__description">
							<p class="otp__content__description__text">{{ $t('otp.description') }}</p>
							<a class="otp__content__description__link" @click="clickResend">{{ $t('otp.link') }}</a>
						</div>
					</base-card>
				</section>
			</article>
			<primary-button
				:disabled="!otpCode || otpCode?.toString()?.length < 6 || isLoading"
				:loading="isLoading"
				class="otp__cta"
				@click="emit('select:continue', otpCode)"
				>{{ $t('commons.continue') }}
			</primary-button>
		</div>

		<error-dialog :is-modal-opened="isErrorModalOpened" @close-modal="emit('update:errorModalState', false)">
			<template #content>
				<h5 class="semi-bold">{{ $t('errorMessages.wrongOTP.title') }}</h5>
				<span class="h8">{{ $t('errorMessages.wrongOTP.message') }}</span>
			</template>
			<template #cta>
				<primary-button @click="openErrorModal">{{ $t('commons.tryAgain') }}</primary-button>
			</template>
		</error-dialog>
		<success-dialog :is-modal-opened="isSuccessModalOpened" @close-modal="emit('update:successModalState', false)">
			<template #content>
				<!--        todo: mirar esta wea -->
				<h5 class="semi-bold">{{ $t('otpPage.pinUpdated') }}</h5>
				<span class="h8">{{ $t('otpPage.content') }} </span>
			</template>
			<template #cta>
				<primary-button @click="changePinSuccess()">{{ $t('commons.close') }}</primary-button>
			</template>
		</success-dialog>
	</mobile-adapter-layout>
</template>

<style lang="sass" scoped>
@use "/src/sass/abstracts/mixins" as mixins
@use "/src/sass/abstracts/variables" as variables

.container
	display: flex
	flex-direction: column
	height: calc(100dvh - var(--tabs-height) - var(--header-height))
	padding: var(--screen-padding)

.otp
	display: flex
	flex-direction: column
	height: calc(100dvh - var(--tabs-height) - var(--header-height))
	gap: 24px
	padding: var(--screen-padding)
	padding-bottom: 48px

	&__content
<<<<<<< HEAD
		@include mixins.flex-center
=======
>>>>>>> develop
		flex-direction: column
		flex: 1
		gap: 16px
		height: 100%
		@include mixins.flex-center
		&--text
			padding: 0 16px
		&--title
			color: rgba(240, 236, 236, 1)
			line-height: normal
			@include mixins.h5
			@include mixins.extra-bold
		&--content
			color: #F0ECEC
			line-height: normal
			@include mixins.h8
			@include mixins.regular
			&--email
				color: #F0ECEC
				line-height: normal
<<<<<<< HEAD
				@include mixins.h8
				@include mixins.extra-bold
=======
>>>>>>> develop
				word-break: break-all
				@include mixins.h8
				@include mixins.extra-bold

		&--wrapper
<<<<<<< HEAD
			@include mixins.flex-center
=======
>>>>>>> develop
			flex-direction: column
			gap: 16px
			padding: 64px !important
			text-align: center
			@include mixins.flex-center


		&__icon-container
			border-radius: 32px
			background: rgba(0, 133, 255, 0.25)
			padding: 30px 35px
		&__description
			display: flex
			gap: 4px
			&__text
				color: rgba(201, 201, 201, 1)
				line-height: normal
				@include mixins.h8
				@include mixins.semi-bold
			&__link
				color: #0085FF
				text-decoration: underline
				text-underline-position: from-font
				line-height: normal
				@include mixins.h8
				@include mixins.semi-bold

		&--icon
			padding-bottom: 16px
			font-size: 85px

		&--content
<<<<<<< HEAD
			@include mixins.h7
			@include mixins.regular
			color: $grey-4
=======
			color: variables.$grey-4
>>>>>>> develop
			line-height: normal
			@include mixins.h7
			@include mixins.regular

@include mixins.small-medium
	.otp
		&__content
			&--wrapper
				background: none !important
				border: none !important
				backdrop-filter: none !important
				padding: 0 !important

@include mixins.medium-huge
.otp
	gap: 48px

	justify-content: center
	&__content
		height: auto
</style>
