<template>
	<mobile-adapter-layout :full-width="true">
		<template #header>
			<rng-header v-if="!isDesktop" :can-go-back="true">
				<template v-slot:left>
					<div>
						<span class="p extra-bold">{{ $t('strigaSwitchTier.header') }}</span>
					</div>
				</template>
			</rng-header>
		</template>

		<settings-page-layout :title="$t('strigaSwitchTier.header')">
			<article class="kyc">
				<SumsubModal v-model="isOpenModalSumsub" />

				<div class="kyc__card">
					<p class="kyc__card__title">
						{{ $t('strigaSwitchTier.title') }}
					</p>

					<div class="card" v-if="isFullLoading">
						<div class="card__icon_container placeholder"></div>

						<p class="card__title placeholder"></p>

						<p class="card__tier placeholder"></p>

						<p class="card__description placeholder"></p>
					</div>
					<template v-else>
						<div class="card" v-if="!tier2InProgress">
							<div class="card__icon_container">
								<img class="card__icon_container_icon" :src="resolveImageUrl('logorng.svg')" />
							</div>

							<p class="card__title">{{ $t('strigaSwitchTier.approved1.title') }}</p>

							<p class="card__tier">{{ $t('strigaSwitchTier.approved1.level') }}</p>

							<p class="card__description">{{ $t('strigaSwitchTier.approved1.description') }}</p>
						</div>

						<div class="card" v-else>
							<div class="card__icon_container">
								<img class="card__icon_container_icon" :src="resolveImageUrl('logorng.svg')" />
							</div>

							<p class="card__title">{{ title }}</p>

							<p class="card__tier">{{ $t('strigaSwitchTier.approved2.level') }}</p>

							<p class="card__description">{{ $t('strigaSwitchTier.approved2.description') }}</p>
						</div>
					</template>
				</div>

				<primary-button v-if="!hideOpenSumSub" :loading="isFullLoading" :disabled="isFullLoading" @click="startKYC">
					<template v-if="kycStatusRejected">
						{{ $t('strigaSwitchTier.actions.tryAgainTier2') }}
					</template>
					<template v-else>
						{{ $t('strigaSwitchTier.actions.startTier2') }}
					</template>
				</primary-button>
			</article>
		</settings-page-layout>
	</mobile-adapter-layout>
</template>

<script setup lang="ts">
import RngHeader from '@/components/RngHeader.vue'
import PrimaryButton from '@/components/buttons/PrimaryButton.vue'
import { computed, nextTick, onMounted, ref } from 'vue'
import { IStrigaNative } from '@/models/striga/striga.native.interface'
import { StrigaGateway } from '@/api/striga'
import { KycStatusStiga } from '@/models/striga'
import SumsubModal from '@/components/striga/onboard/SumsubModal.vue'
import snsWebSdk from '@sumsub/websdk'
import { useI18n } from 'vue-i18n'
import { useUserStore } from '@/stores/user.store'
import { storeToRefs } from 'pinia'
import { useStriga } from '@/stores/striga.store'
import { ITier2Striga } from '@/models/striga/tiers'
import { resolveImageUrl } from '@/composables/imageUtils'
import { useCheckHome } from '@/composables/useCheckHome'
import { onIonViewDidEnter } from '@ionic/vue'
import MobileAdapterLayout from '@/layouts/MobileAdapterLayout.vue'
import { useIsDesktop } from '@/composables/useIsDesktop'
import SettingsPageLayout from '@/components/settings/SettingsPageLayout.vue'
import { Toasts } from '@/composables/Toasts'

const { isDesktop } = useIsDesktop()

const strigaNative = ref<IStrigaNative | null>(null)
const isOpenModalSumsub = ref<boolean>(false)
const isLoading = ref<boolean>(false)

const { locale, t } = useI18n()

const userStore = useUserStore()
const { user } = storeToRefs(userStore)

const strigaStore = useStriga()
const { striga } = storeToRefs(strigaStore)

const { loadDataGuard, isLoading: isLoadingGuard } = useCheckHome()

const isFullLoading = computed(() => {
	if (isLoading.value) return true
	return !!isLoadingGuard.value
})

const tier2 = computed<ITier2Striga | null>(() => {
	if (!strigaNative.value) return null

	const {
		KYC: { tier2 },
	} = strigaNative.value

	return tier2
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

const tier2InProgress = computed<boolean>(() => {
	if (!strigaNative.value) return false

	const {
		KYC: { tier2 },
	} = strigaNative.value

	if (!tier2) return false

	const { status } = tier2

	return [
		KycStatusStiga.ON_HOLD,
		KycStatusStiga.PENDING_REVIEW,
		KycStatusStiga.APPROVED,
		KycStatusStiga.REJECTED,
		KycStatusStiga.REJECTED_FINAL,
	].includes(status)
})

const hideOpenSumSub = computed(() => {
	if (!strigaNative.value) return false

	const {
		KYC: { tier2 },
	} = strigaNative.value

	if (!tier2) return false

	const { status } = tier2

	return [KycStatusStiga.ON_HOLD, KycStatusStiga.PENDING_REVIEW, KycStatusStiga.APPROVED, KycStatusStiga.REJECTED_FINAL].includes(status)
})

const kycStatusRejected = computed(() => {
	if (!strigaNative.value) return false

	const {
		KYC: { tier2 },
	} = strigaNative.value

	if (!tier2) return false

	const { status } = tier2

	return status === KycStatusStiga.REJECTED
})

const onCloseSumsub = async () => {
	isOpenModalSumsub.value = false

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
		.on('idCheck.onApplicantActionCompleted', async (/*payload*/) => {
			//	console.log('onApplicantActionCompleted', payload) No-console error
			await onCloseSumsub()
		})
		.build()

	// you are ready to go:
	// just launch the WebSDK by providing the container element for it
	snsWebSdkInstance.launch('#sumsub-websdk-container')
}

const extractDepositThreshold = (jsonString: string): number | null => {
	const match = jsonString.match(/"message"\s*:\s*"(\d+)_EUR_DEPOSIT_THRESHOLD_NOT_MET"/)
	return match ? parseInt(match[1], 10) : null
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
	} catch (e) {
		if (e.name === 'HTTPError') {
			const errorData = await e.response.json()

			if (errorData.error === 'ISSUE_WITH_STRIGA_PROVIDER') {
				const amount = extractDepositThreshold(errorData.message)

				Toasts.invokeErrorToast({
					message: t('kycTier2.error.DEPOSIT_THRESHOLD_NOT_MET', {
						amount,
					}),
				})
			}
		} else Toasts.invokeErrorToast({ message: t('error.OTHER') })
	} finally {
		isLoading.value = false
	}
}

onMounted(async () => {
	isLoading.value = true

	try {
		await loadDataGuard()
		strigaNative.value = await StrigaGateway.getNative()
	} finally {
		isLoading.value = false
	}
})

onIonViewDidEnter(async () => {
	await loadDataGuard()
})
</script>

<style lang="sass" scoped>
@use "/src/sass/abstracts/mixins" as mixins
@use "/src/sass/abstracts/variables" as variables


.kyc
	display: flex
	flex-direction: column
	justify-content: flex-start
	padding: 0 24px 48px
	width: 100%
	height: calc(100dvh - var(--tabs-height) - var(--header-height))
	gap: 16px 17px

	&__card

		&__title
			color: #FFF !important
			font-family: Satoshi, sans-serif !important
			font-size: 14px !important
			font-style: normal !important
			font-weight: 400 !important
			line-height: normal !important
			margin-bottom: 8px


.card
	border-radius: 8px
	border: 1px solid rgba(183, 159, 250, 0.17)
	background: var(--card-background, rgba(0, 133, 255, 0.17))
	padding: 16px 16px 32px
	display: flex
	flex-direction: column
	align-items: flex-start
	width: 100%

	@media (min-width: 1366px)
		width: 50%

	&__title
		color: var(--new-white-less-white, #F0ECEC) !important
		text-align: center !important
		font-family: Satoshi, sans-serif !important
		font-size: 14px !important
		font-style: normal !important
		font-weight: 700 !important
		line-height: normal !important
		margin: 8px 0

	&__tier
		color: var(--new-white-less-white, #F0ECEC) !important
		text-align: center !important
		font-family: Satoshi, sans-serif !important
		font-size: 12px !important
		font-style: normal !important
		font-weight: 500 !important
		line-height: normal !important
		margin-bottom: 16px

	&__description
		color: var(--new-white-less-white, #F0ECEC) !important
		font-family: Satoshi, sans-serif !important
		font-size: 12px !important
		font-style: normal !important
		font-weight: 500 !important
		line-height: normal !important

	&__icon_container
		width: 82px
		height: 82px
		background: var(--card-background, rgba(0, 133, 255, 0.17))
		border-radius: 1000px
		display: flex
		justify-content: center
		align-items: center

		&_icon
			width: 58px
			height: 50px
</style>
