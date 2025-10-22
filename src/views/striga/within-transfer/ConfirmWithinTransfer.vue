<template>
	<mobile-adapter-layout>
		<template #header>
			<rng-header :can-go-back="true">
				<template v-slot:left>
					<span class="p extra-bold">{{ $t('payment.smsOTP') }}</span>
				</template>
			</rng-header>
		</template>

		<article class="transfer">
			<div class="enter-memo">
				<div class="verify-transfer">
					<div class="verify-transfer__title">
						<h6 class="transfer__title">{{ $t('strigaTransferSEPA.otp.title') }}</h6>
						<p class="transfer__description">
							{{
								$t('strigaTransferSEPA.otp.description', {
									hiddenPhone,
								})
							}}
						</p>
					</div>

					<code-input
						ref="codeInput"
						:isLoading="isLoading"
						:currentCode="otpCode"
						@update:value="(value) => (otpCode = value)" />

					<div class="transfer__otp">
						<CountdownTimer :key="dateExpires" v-if="dateExpires" :expiry-date="dateExpires" @expired="onExpired" />

						<div v-if="hasAttemptsToResend" @click="resend">
							<p
								:class="{
									otp__text: codeIsExpired,
									otp__disabled: !codeIsExpired,
								}">
								{{ $t('strigaTransferSEPA.otp.actions.resend') }}
							</p>
						</div>
						<div v-else>
							<p class="otp__text">{{ $t('strigaTransferSEPA.otp.actions.tryLater') }}</p>
						</div>
					</div>
				</div>

				<Modal v-model="isOpenResultTransferModal" :disabled-close="true">
					<div class="transfer-modal">
						<div class="transfer-modal__details">
							<div class="transfer-modal__details__title">
								<img
									v-if="isResultTransferSuccess"
									class="transfer-modal__details__icon"
									:src="resolveImageUrl('success.svg')" />
								<img v-else class="transfer-modal__details__icon" :src="resolveImageUrl('error.svg')" />
							</div>

							<p class="transfer-modal__details__amount">{{ prettyAmountTransfer }}</p>

							<p v-if="isResultTransferSuccess" class="transfer-modal__details__memo">
								{{ $t('payment.successModal.subtitle') }}
							</p>
							<p v-if="isResultTransferSuccess" class="transfer-modal__details__memo">
								{{ name }}
							</p>

							<p v-else class="transfer-modal__details__memo">
								{{ $t('payment.failedModal.title') }}
								<br />
								{{ name }}
							</p>

							<p class="transfer-modal__details__date">{{ dateToday }}</p>

							<p v-if="!isResultTransferSuccess" class="transfer-modal__details__done" @click="tryAgain()">
								{{ $t('payment.failedModal.done') }}
							</p>
						</div>

						<primary-button v-if="isResultTransferSuccess" @click="goBackHome" class="transfer-modal__button">
							{{ $t('strigaTransferSEPA.otp.actions.backHome') }}
						</primary-button>
						<primary-button v-else @click="tryAgain()" class="transfer-modal__button">
							{{ $t('strigaTransferSEPA.otp.actions.tryAgain') }}
						</primary-button>
					</div>
				</Modal>

				<primary-button :disabled="isLoading" :loading="isLoading" @click="onClickSubmit">
					{{ $t('payment.buttonOTP') }}
				</primary-button>
			</div>
		</article>
	</mobile-adapter-layout>
</template>
<script setup lang="ts">
import RngHeader from '@/components/RngHeader.vue'
import { computed, onMounted, Ref, ref, watch } from 'vue'
import { storeToRefs } from 'pinia'
import { useRoute, useRouter } from 'vue-router'
import { useStriga } from '@/stores/striga.store'
import { useUserStore } from '@/stores/user.store'
import CountdownTimer from '@/components/general/CountdownTimer.vue'
import CodeInput from '@/components/inputs/CodeInput.vue'
import { IResendOtpForTransactionResStriga } from '@/models/striga'
import { StrigaWalletGateway } from '@/api/striga'
import PrimaryButton from '@/components/buttons/PrimaryButton.vue'
import { resolveImageUrl } from '@/composables/imageUtils'
import Modal from '@/components/general/Modal.vue'
import { useCheckHome } from '@/composables/useCheckHome'
import MobileAdapterLayout from '@/layouts/MobileAdapterLayout.vue'

const isWalletLoading = ref(false)
const isLoading = ref(false)
const otpCode: Ref<string | undefined> = ref('')
const codeIsExpired = ref<boolean>(false)

const infoAboutTransfer = ref<IResendOtpForTransactionResStriga | null>(null)

const router = useRouter()
const route = useRoute()
const isOpenResultTransferModal = ref<boolean>(false)
const isResultTransferSuccess = ref<boolean>(false)

const strigaStore = useStriga()

const userStore = useUserStore()
const { user } = storeToRefs(userStore)

const { loadDataGuard } = useCheckHome()

const amount = computed(() => route.query?.amount)
const name = computed(() => route.query?.name)

const dateToday = computed(() => {
	const date = new Date()

	const options: Intl.DateTimeFormatOptions = {
		day: '2-digit',
		month: 'short',
		year: 'numeric',
	}

	const datePart = date.toLocaleDateString('en-US', options)
	const timePart = date.toLocaleTimeString('en-US', {
		hour: 'numeric',
		minute: '2-digit',
		hour12: true,
	})

	return `${datePart} - ${timePart}`
})

const hasAttemptsToResend = computed<boolean>(() => {
	if (!infoAboutTransfer.value) return true

	return infoAboutTransfer.value.attempts < 3
})

const hiddenPhone = computed(() => {
	if (!user.value?.phone) return '*****'

	return `*****${user.value.phone.slice(-4)}`
})

const dateExpires = computed(() => {
	if (!infoAboutTransfer.value?.dateExpires) return ''

	return infoAboutTransfer.value?.dateExpires
})

const prettyAmountTransfer = computed(() => {
	return `${parseFloat(amount.value, 10).toLocaleString('de-DE', {
		minimumFractionDigits: 2,
		maximumFractionDigits: 2,
		style: 'currency',
		currency: 'EUR',
	})}`
})

const onExpired = () => {
	codeIsExpired.value = true
}

const onClickSubmit = async () => {
	isLoading.value = true

	try {
		if (!infoAboutTransfer.value) return

		if (!otpCode.value) return

		if (otpCode.value.length !== 6) return

		await StrigaWalletGateway.confirmTransactionWithOTP({
			challengeId: infoAboutTransfer.value.challengeId,
			verificationCode: otpCode.value,
		}).then(() => {
			infoAboutTransfer.value = null
			isResultTransferSuccess.value = true
			isOpenResultTransferModal.value = true
		})
	} catch {
		isResultTransferSuccess.value = false
		isOpenResultTransferModal.value = true
	} finally {
		isLoading.value = false
		otpCode.value = ''
	}
}

const goBackHome = () => {
	router.push('/tabs/home')
	isResultTransferSuccess.value = false
	isOpenResultTransferModal.value = false
}

const tryAgain = () => {
	isResultTransferSuccess.value = false
	isOpenResultTransferModal.value = false
}

watch(
	() => otpCode.value,
	(newValue) => {
		if (newValue?.length === 6) onClickSubmit()
	}
)

watch(
	() => route.query,
	async () => {
		if (!route.query?.amount || !route.query.reference || !route.query.accountId || !route.query?.name) return

		isLoading.value = true

		try {
			await strigaStore.loadWallet()
			const accountEUR = await strigaStore.loadAccountEur()

			if (!accountEUR) return

			const response = await StrigaWalletGateway.initiateIntraledgerPayment({
				amount: route.query?.amount.replace('.', ''),
				memo: route.query.reference,
				destinationAccountId: route.query.accountId,
				sourceAccountId: accountEUR.accountId,
			})

			infoAboutTransfer.value = {
				dateExpires: response.dateExpires,
				challengeId: response.challengeId,
				attempts: 0,
			}
		} catch {
			isResultTransferSuccess.value = false
			isOpenResultTransferModal.value = true
		} finally {
			isLoading.value = false
		}
	},
	{
		immediate: true,
	}
)

onMounted(async () => {
	isWalletLoading.value = true

	try {
		await loadDataGuard()

		await userStore.getUser()

		await strigaStore.loadWallet(true)
		await strigaStore.loadAccountEur(true)
	} catch (e) {
		console.error(e)
	} finally {
		isWalletLoading.value = false
	}
})
</script>

<style lang="sass" scoped>
@use "/src/sass/abstracts/mixins" as mixins
@use "/src/sass/abstracts/variables" as variables


.transfer-wrapper
	display: flex
	flex-direction: column
	justify-content: space-between
	height: calc(100vh - var(--tabs-height) - var(--header-height))

.enter-memo
	display: flex
	flex-direction: column
	justify-content: space-between
	height: calc(100vh - var(--tabs-height) - var(--header-height))

.transfer
	display: flex
	flex-direction: column
	justify-content: flex-start
	padding: 0 24px 0
	width: 100%
	height: calc(100dvh - var(--tabs-height) - var(--header-height) - 55px)
	gap: 16px 17px

	&__title
		color: #F3E7F8
		font-family: Satoshi, sans-serif
		font-size: 24px !important
		font-style: normal
		font-weight: 500
		line-height: normal

	&__description
		color: var(--Grey-4, #C9C9C9)
		font-family: Satoshi, sans-serif
		font-size: 12px !important
		font-style: normal
		font-weight: 400
		line-height: 160%

	&__otp
		display: flex
		flex-direction: column
		align-items: center
		gap: 22px


.otp
	&__text
		color: var(--Link, #0085FF)
		font-family: Satoshi, sans-serif
		font-size: 14px !important
		font-style: normal
		font-weight: 700
		line-height: 160%

	&__disabled
		color: rgba(0, 133, 255, 0.40)
		font-family: Satoshi, sans-serif
		font-size: 14px
		font-style: normal
		font-weight: 700
		line-height: 160%


.verify-transfer
	display: flex
	flex-direction: column
	row-gap: 24px

	&__title
		display: flex
		flex-direction: column
		row-gap: 3px

	&__form
		height: 100%
		overflow: auto

		&--content
			display: flex
			flex-direction: column
			gap: 24px

.transfer-modal
	display: flex
	flex-direction: column
	align-items: center
	justify-content: space-between
	height: 310px

	&__button
		width: 223px
		margin-bottom: 10px
		margin-top: 10px

	&__details
		display: flex
		flex-direction: column
		align-items: center

		&__title
			display: flex
			justify-content: center
			align-items: center



		&__icon
			width: 56px
			height: 56px
			margin-top: 5px
			margin-bottom: 16px

		&__amount
			color: var(--White-less-white, var(--new-white-less-white, #F0ECEC)) !important
			text-align: center !important
			font-family: Satoshi, sans-serif !important
			font-size: 26px !important
			font-style: normal !important
			font-weight: 500 !important
			line-height: 160% !important
			@include mixins.semi-bold
			//margin-bottom: 8px

		&__memo
			color: var(--White-less-white, var(--new-white-less-white, #F0ECEC)) !important
			text-align: center !important
<<<<<<< HEAD
			@include mixins.h5
=======
>>>>>>> develop
			line-height: 32.4px
			margin-bottom: 8px
			@include mixins.h5
			@include mixins.semi-bold

		&__date
			color: var(--Grey-4, #C9C9C9) !important
			text-align: center !important
			font-family: Satoshi, sans-serif !important
			font-size: 14px !important
			font-style: normal !important
			font-weight: 500 !important
			line-height: normal !important
			letter-spacing: 0.7px !important

		&__done
			color: var(--Purple-2, #B030FF) !important
			text-align: center !important
			font-family: Satoshi, sans-serif !important
			font-size: 18px !important
			font-style: normal !important
			font-weight: 500 !important
			line-height: normal !important
			letter-spacing: 0.9px !important
			margin-top: 14px
</style>
