<template>
	<div class="transfer-wrapper">
		<div class="verify-transfer">
			<div class="verify-transfer__title">
				<h6 class="transfer__title">{{ $t('strigaTransferInner.otp.title') }}</h6>
				<p class="transfer__description">
					{{
						$t('strigaTransferInner.otp.description', {
							hiddenPhone,
						})
					}}
				</p>
			</div>

			<code-input ref="codeInput" :currentCode="otpCode" @update:value="(value) => (otpCode = value)" />

			<div class="transfer__otp">
				<CountdownTimer :key="dateExpires" v-if="dateExpires" :expiry-date="dateExpires" @expired="onExpired" />

				<div v-if="hasAttemptsToResend" @click="resend">
					<p
						:class="{
							otp__text: codeIsExpired,
							otp__disabled: !codeIsExpired,
						}">
						{{ $t('strigaTransferInner.otp.actions.resend') }}
					</p>
				</div>
				<div v-else>
					<p class="otp__text">
						{{ $t('strigaTransferInner.otp.actions.tryLater') }}
					</p>
				</div>
			</div>
		</div>

		<FullScreenLoader v-model="isLoading" />

		<Modal v-model="isOpenResultTransferModal" :disabled-close="true">
			<div class="transfer-modal">
				<div class="transfer-modal__details">
					<img v-if="isResultTransferSuccess" class="transfer-modal__details__icon" :src="resolveImageUrl('success.svg')" />
					<img v-else class="transfer-modal__details__icon" :src="resolveImageUrl('error.svg')" />

					<p class="transfer-modal__details__amount">{{ prettyAmountTransfer }}</p>

					<p v-if="isResultTransferSuccess" class="transfer-modal__details__memo">
						Paid successfully to
						<TruncateText class="transfer-modal__details__memo" :max-width="200">{{
							transfer.destinationAccountId
						}}</TruncateText>
					</p>
					<p v-else class="transfer-modal__details__memo">
						Paid failed to
						<TruncateText class="transfer-modal__details__memo" :max-width="200">{{
							transfer.destinationAccountId
						}}</TruncateText>
					</p>

					<p class="transfer-modal__details__date">{{ dateToday }}</p>

					<p v-if="!isResultTransferSuccess" class="transfer-modal__details__done" @click="tryAgain(false)">Done</p>
				</div>

				<primary-button v-if="isResultTransferSuccess" @click="goBackHome" class="transfer-modal__button">
					{{ $t('strigaTransferInner.otp.actions.backHome') }}
				</primary-button>
				<primary-button v-else @click="tryAgain(true)" class="transfer-modal__button">
					{{ $t('strigaTransferInner.otp.actions.tryAgain') }}
				</primary-button>
			</div>
		</Modal>

		<primary-button :disabled="invalid" @click="onClickSubmit">
			{{ $t('strigaTransferInner.actions.confirm') }}
		</primary-button>
	</div>
</template>
<script setup lang="ts">
import { IInitiateIntraledgerTransactionReqStriga, IResendOtpForTransactionResStriga } from '@/models/striga'
import CountdownTimer from '@/components/general/CountdownTimer.vue'
import CodeInput from '@/components/inputs/CodeInput.vue'
import { useUserStore } from '@/stores/user.store'
import { storeToRefs } from 'pinia'
import { computed, onMounted, ref, Ref } from 'vue'
import PrimaryButton from '@/components/buttons/PrimaryButton.vue'
import FullScreenLoader from '@/components/general/FullScreenLoader.vue'
import { StrigaWalletGateway } from '@/api/striga'
import { useStriga } from '@/stores/striga.store'
import Modal from '@/components/general/Modal.vue'
import TruncateText from '@/components/general/TruncateText.vue'
import { resolveImageUrl } from '@/composables/imageUtils'

interface IEmits {
	(name: 'success'): void

	(name: 'error', tryAgain: boolean): void
}

interface IProps {
	transfer: IInitiateIntraledgerTransactionReqStriga
}

const props = defineProps<IProps>()
const emits = defineEmits<IEmits>()

const otpCode: Ref<string | undefined> = ref('')
const codeIsExpired = ref<boolean>(false)
const isLoading = ref<boolean>(true)
const isOpenResultTransferModal = ref<boolean>(false)
const isResultTransferSuccess = ref<boolean>(false)

const infoAboutTransfer = ref<IResendOtpForTransactionResStriga | null>(null)

const userStore = useUserStore()
const { user } = storeToRefs(userStore)

const strigaStore = useStriga()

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

const hiddenPhone = computed(() => {
	if (!user.value?.phone) return '*****'

	return `*****${user.value.phone.slice(-4)}`
})

const dateExpires = computed(() => {
	if (!infoAboutTransfer.value?.dateExpires) return ''

	return infoAboutTransfer.value?.dateExpires
})

const hasAttemptsToResend = computed<boolean>(() => {
	if (!infoAboutTransfer.value) return true

	return infoAboutTransfer.value.attempts < 3
})

const invalid = computed(() => {
	if (!otpCode.value) return true

	return otpCode.value.length !== 6
})

const prettyAmountTransfer = computed(() => {
	return `${(parseInt(props.transfer.amount, 10) / 100).toLocaleString('de-DE', {
		minimumFractionDigits: 2,
		maximumFractionDigits: 2,
		style: 'currency',
		currency: 'EUR',
	})}`
})

const verifyTransfer = async () => {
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
		infoAboutTransfer.value = null
		isLoading.value = false
	}
}

const onExpired = () => {
	codeIsExpired.value = true
}

const resend = async () => {
	if (!infoAboutTransfer.value) return

	isLoading.value = true

	try {
		const response = await StrigaWalletGateway.resendOtpPayment({
			challengeId: infoAboutTransfer.value.challengeId,
		})

		infoAboutTransfer.value = response
	} finally {
		isLoading.value = false
	}
}

const onClickSubmit = async () => {
	verifyTransfer()
}

const goBackHome = () => {
	emits('success')
	isResultTransferSuccess.value = false
	isOpenResultTransferModal.value = false
}

const tryAgain = (tryAgain: boolean) => {
	emits('error', tryAgain)
	isResultTransferSuccess.value = false
	isOpenResultTransferModal.value = false
}

onMounted(async () => {
	try {
		await strigaStore.loadWallet()
		const accountEUR = await strigaStore.loadAccountEur()

		if (!accountEUR) return

		const response = await StrigaWalletGateway.initiateIntraledgerPayment({
			...props.transfer,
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
})
</script>

<style scoped lang="sass">

.transfer-wrapper
	display: flex
	flex-direction: column
	justify-content: space-between
	height: calc(100vh - var(--tabs-height) - var(--header-height))

.transfer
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
	height: 455px

	&__button
		width: 223px

	&__details
		display: flex
		flex-direction: column
		align-items: center

		&__icon
			width: 56px
			height: 56px
			margin-bottom: 16px

		&__amount
			color: var(--White-less-white, var(--new-white-less-white, #F0ECEC)) !important
			text-align: center !important
			font-family: Satoshi, sans-serif !important
			font-size: 26px !important
			font-style: normal !important
			font-weight: 500 !important
			line-height: 160%  !important
			margin-bottom: 8px

		&__memo
			color: var(--White-less-white, var(--new-white-less-white, #F0ECEC)) !important
			text-align: center !important
			font-family: Satoshi, sans-serif !important
			font-size: 24px !important
			font-style: normal !important
			font-weight: 500 !important
			line-height: normal !important
			letter-spacing: 1.2px !important
			margin-bottom: 8px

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
