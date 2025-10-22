<template>
	<div v-if="showComponent" class="kyc_tier2" @click="onClick">
		<img :src="iconSrc" />

		<div class="notification">
			<p class="notification__title" :class="titleColorClass">{{ title }}</p>
			<p class="notification__description">
				{{ description }} <span class="notification__description_link" v-if="linkText">{{ linkText }}</span>
			</p>
		</div>

		<SumsubModal v-model="isOpenModalSumsub" />

		<Modal v-model="isOpenModal">
			<div class="tier2_kyc_modal">
				<div class="tier2_kyc_modal__block">
					<img :src="resolveImageUrl('kyc-tier2-soft-warning.svg')" />

					<div>
						<p class="tier2_kyc_modal__block_title">{{ $t('kycTier2.modal.title') }}</p>

						<div class="tier2_kyc_modal__description">
							<p class="tier2_kyc_modal__description_text">{{ $t('kycTier2.modal.noticed') }}</p>
							<p class="tier2_kyc_modal__description_text">
								{{ $t('kycTier2.modal.ensureContinued') }}
								<span class="tier2_kyc_modal__description_text_days">{{ verificationExpiryDate }}</span>
								{{ $t('kycTier2.modal.proceed') }}
							</p>
						</div>
					</div>
				</div>
				<primary-button class="tier2_kyc_modal__action_upload" :loading="isLoading" :disabled="isLoading" @click="startKYC">
					{{ $t('kycTier2.modal.uploadDocuments') }}
				</primary-button>

				<p @click="onCloseModal" class="tier2_kyc_modal__action_not_now">
					{{ $t('kycTier2.modal.notNow') }}
				</p>
			</div>
		</Modal>
	</div>
</template>

<script lang="ts" setup>
import { computed, nextTick, onMounted, ref } from 'vue'
import { StrigaGateway } from '@/api/striga'
import { IStrigaNative } from '@/models/striga/striga.native.interface'
import { KycStatusStiga } from '@/models/striga'
import { ITier2Striga } from '@/models/striga/tiers'
import { useLocalStorage } from '@vueuse/core'
import { useStriga } from '@/stores/striga.store'
import { storeToRefs } from 'pinia'
import Modal from '@/components/general/Modal.vue'
import PrimaryButton from '@/components/buttons/PrimaryButton.vue'
import SumsubModal from '@/components/striga/onboard/SumsubModal.vue'
import snsWebSdk from '@sumsub/websdk'
import { useI18n } from 'vue-i18n'
import { useUserStore } from '@/stores/user.store'
import { resolveImageUrl } from '@/composables/imageUtils'
import logger from '@/config/loggers'

const strigaNative = ref<IStrigaNative | null>(null)
const isOpenModal = ref<boolean>(false)
const isLoading = ref<boolean>(false)
const isOpenModalSumsub = ref<boolean>(false)

const closedTimeLocal = useLocalStorage('closed-by-user', false)

const strigaStore = useStriga()
const { striga } = storeToRefs(strigaStore)

const userStore = useUserStore()
const { user } = storeToRefs(userStore)

const { locale, t } = useI18n()

const tier2 = computed<ITier2Striga | null>(() => {
	if (!strigaNative.value) return null

	const {
		KYC: { tier2 },
	} = strigaNative.value

	return tier2
})

const oneHourLeftAndApprove = computed<boolean>(() => {
	if (!striga.value) return true
	if (!strigaNative.value) return true
	if (!striga.value.tier2ApproveDate) return true

	const now = new Date()
	const targetDate = new Date(striga.value.tier2ApproveDate)

	if (isNaN(targetDate.getTime())) return true

	const oneHourInMilliseconds = 1000 * 60 * 60
	const timeDifference = now.getTime() - targetDate.getTime()

	return !(timeDifference >= oneHourInMilliseconds && strigaNative.value.KYC.tier2.status === KycStatusStiga.APPROVED)
})

const timeLeft = computed(() => {
	if (!tier2.value) return null

	const { verificationExpiryDate } = tier2.value

	if (!verificationExpiryDate) return null

	const now = new Date()
	const targetDate = new Date(verificationExpiryDate)

	const timeDifference = targetDate.getTime() - now.getTime()

	if (timeDifference < 0) return null

	const totalMinutes = Math.floor(timeDifference / (1000 * 60))
	const days = Math.floor(totalMinutes / (60 * 24))
	const hours = Math.floor((totalMinutes % (60 * 24)) / 60)
	const minutes = totalMinutes % 60

	return {
		days,
		hours,
		minutes,
	}
})

const verificationExpiryDate = computed<string | null>(() => {
	if (!timeLeft.value) return null

	const { minutes, hours, days } = timeLeft.value

	if (days > 0) return `${days} ${t('kycTier2.verificationExpiryDate.days')}`
	else if (hours > 0) return `${hours.toString().padStart(2, '0')} ${t('kycTier2.verificationExpiryDate.hours')}`
	else return `${minutes.toString().padStart(2, '0')} ${t('kycTier2.verificationExpiryDate.minutes')}`
})

const showComponent = computed<boolean>(() => {
	if (!strigaNative.value) return false

	const {
		KYC: {
			tier2: { status },
		},
	} = strigaNative.value

	if (closedTimeLocal.value) return false

	if (!oneHourLeftAndApprove.value) return true

	return status !== KycStatusStiga.NOT_STARTED
})

const iconSrc = computed<string>(() => {
	if (tier2.value) {
		const { status } = tier2.value

		if (status === KycStatusStiga.PENDING_REVIEW || status === KycStatusStiga.ON_HOLD) return resolveImageUrl('kyc-tier2-inprocess.svg')
		if (status === KycStatusStiga.APPROVED) return resolveImageUrl('kyc-tier2-approved.svg')
		if (status === KycStatusStiga.REJECTED || status === KycStatusStiga.REJECTED_FINAL) return resolveImageUrl('kyc-tier2-rejected.svg')
	}

	if (timeLeft.value && timeLeft.value.days < 10) return resolveImageUrl('kyc-tier2-warning.svg')

	return resolveImageUrl('kyc-tier2-soft-warning.svg')
})

const title = computed<string>(() => {
	if (tier2.value) {
		const { status } = tier2.value

		if (status === KycStatusStiga.PENDING_REVIEW || status === KycStatusStiga.ON_HOLD) return t('kycTier2.title.pending')
		if (status === KycStatusStiga.APPROVED) return t('kycTier2.title.approved')
		if (status === KycStatusStiga.REJECTED || status === KycStatusStiga.REJECTED_FINAL) return t('kycTier2.title.rejected')
	}

	if (timeLeft.value && timeLeft.value.days < 10) return t('kycTier2.title.initiatedLeftLessThan10Days')

	return t('kycTier2.title.initiated')
})

const titleColorClass = computed<string>(() => {
	if (tier2.value) {
		const { status } = tier2.value

		if (status === KycStatusStiga.REJECTED || status === KycStatusStiga.REJECTED_FINAL) return 'notification__title__error'
		if (status === KycStatusStiga.APPROVED) return 'notification__title__approve'
	}

	if (timeLeft.value && timeLeft.value.days < 10) return 'notification__title__error'

	return 'notification__title__default'
})

const linkText = computed<string>(() => {
	if (tier2.value) {
		const { status } = tier2.value

		if (status === KycStatusStiga.INITIATED || status === KycStatusStiga.REJECTED) return t('kycTier2.link.proceed')

		if (status === KycStatusStiga.APPROVED) return t('kycTier2.link.approved')

		if (status === KycStatusStiga.REJECTED_FINAL) return t('kycTier2.link.rejectedFinal')
	}

	return ''
})

const description = computed<string>(() => {
	if (tier2.value) {
		const { status } = tier2.value

		if (status === KycStatusStiga.PENDING_REVIEW || status === KycStatusStiga.ON_HOLD) return t('kycTier2.description.pending')
		if (status === KycStatusStiga.APPROVED) return t('kycTier2.description.approved')
		if (status === KycStatusStiga.REJECTED) return t('kycTier2.description.rejected')
		if (status === KycStatusStiga.REJECTED_FINAL) return t('kycTier2.description.rejectedFinal')
	}

	if (timeLeft.value && timeLeft.value.days < 10)
		return t('kycTier2.description.initiatedLeftLessThan10Days', {
			verificationExpiryDate: verificationExpiryDate.value,
		})

	return t('kycTier2.description.initiated', {
		verificationExpiryDate: verificationExpiryDate.value,
	})
})

const onClick = () => {
	if (tier2.value) {
		const { status } = tier2.value

		if (status === KycStatusStiga.INITIATED || status === KycStatusStiga.REJECTED || status === KycStatusStiga.REJECTED_FINAL)
			isOpenModal.value = true

		if (status === KycStatusStiga.APPROVED) closedTimeLocal.value = true
	}
}

const onCloseModal = () => {
	isOpenModal.value = false
}

const onCloseSumsub = async () => {
	isOpenModalSumsub.value = false
	isOpenModal.value = false

	if (striga.value) striga.value.tier2Status = KycStatusStiga.PENDING_REVIEW

	if (strigaNative.value) strigaNative.value.KYC.tier2.status = KycStatusStiga.PENDING_REVIEW
}

const launchWebSdk = (accessToken: string) => {
	if (!user.value) return

	const snsWebSdkInstance = snsWebSdk
		.init(
			accessToken,

			async () => {
				const { token } = await StrigaGateway.startKYCTierSecond()

				return token
			}
		)
		.withConf({
			lang: locale.value, //language of WebSDK texts and comments (ISO 639-1 format)
			email: user.value.email,
			phone: user.value.phone,
		})
		.withOptions({ addViewportTag: false, adaptIframeHeight: true })
		.on('idCheck.onApplicantActionCompleted', async () => {
			await onCloseSumsub()
		})
		.build()

	// you are ready to go:
	// just launch the WebSDK by providing the container element for it
	snsWebSdkInstance.launch('#sumsub-websdk-container')
}

const startKYC = async () => {
	isLoading.value = true

	try {
		const { token } = await StrigaGateway.startKYCTierSecond()

		isOpenModalSumsub.value = true

		await nextTick(async () => {
			try {
				launchWebSdk(token)
			} finally {
				isLoading.value = false
			}
		})
	} finally {
		isLoading.value = false
	}
}

onMounted(async () => {
	const user = await userStore.fetchUser()
	if (!user?.cryptoStriga) return

	try {
		strigaNative.value = await StrigaGateway.getNative()
		await nextTick(() => {
			if (timeLeft.value && timeLeft.value.days < 10) isOpenModal.value = true
		})
	} catch (e) {
		logger.error(e)
	}
})
</script>

<style lang="sass" scoped>
@use "/src/sass/abstracts/mixins" as mixins
@use "/src/sass/abstracts/variables" as variables

.kyc_tier2
	border-radius: 8px
	border: 1px solid var(--Card-strokes, rgba(183, 159, 250, 0.28))
	background: var(--card-background, rgba(0, 133, 255, 0.17))
	backdrop-filter: blur(5px)
	padding: 12px 16px
	display: flex
	gap: 12px

.notification
	display: flex
	flex-direction: column
	row-gap: 5px

	&__title
		font-family: Satoshi, sans-serif !important
		font-size: 12px !important
		font-style: normal !important
		font-weight: 700 !important
		line-height: normal !important

		&__default
			color: var(--Warning, #F3C930)

		&__error
			color: var(--Error, #C53232)

		&__approve
			color: var(--Good, #23FC6C)

	&__description
		color: var(--new-white-less-white, #F0ECEC) !important
		font-family: Satoshi, sans-serif !important
		font-size: 10px !important
		font-style: normal !important
		font-weight: 500 !important
		line-height: normal !important

		&_link
			color: var(--Link, #0085FF)


.tier2_kyc_modal
	display: flex
	flex-direction: column
	align-items: center

	&__action_upload
		width: 176px
		margin-bottom: 16px

	&__action_not_now
		color: var(--new-white-less-white, #F0ECEC) !important
		text-align: center !important
		font-family: Satoshi, sans-serif !important
		font-size: 14px !important
		font-style: normal !important
		font-weight: 700 !important
		line-height: normal !important


	&__description
		display: flex
		flex-direction: column
		row-gap: 24px

		&_text
			color: #F9F9F9 !important
			font-family: Satoshi, sans-serif !important
			font-size: 14px !important
			font-style: normal !important
			font-weight: 500 !important


			&_days
				font-weight: 700 !important


	&__block
		display: flex
		gap: 12px
		align-items: start
		margin-bottom: 23px

		&_title
			color: var(--Warning, #F3C930) !important
			font-family: Satoshi, sans-serif !important
			font-size: 12px !important
			font-style: normal !important
			font-weight: 700 !important
			line-height: normal !important

@include mixins.medium-huge
	.notification
		&__description
			font-size: 14px !important
		&__title
			font-size: 16px !important
</style>
