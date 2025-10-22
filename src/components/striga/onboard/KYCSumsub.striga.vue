<template>
	<article class="kyc-sumsub">
		<div class="striga-onboard">
			<div class="kyc-process">
				<div class="kyc-process__logo" v-if="KYCNotStarted">
					<img class="kyc-process__logo__img" :src="resolveImageUrl('logorng.svg')" />

					<p class="kyc-process__logo__title">RENEGADE</p>
				</div>
				<img v-if="isRejected" class="card__showcase--img" :src="resolveImageUrl('kyc-status-rejected.svg')" />
				<img v-else class="card__showcase--img" :src="resolveImageUrl('kyc-status-pending.svg')" />

				<div class="kyc-process__subtitle">
					<p class="kyc-process__subtitle__title">
						{{ $t('strigaOnboard.kycSumsub.status.inProgress') }}
					</p>

					<p v-if="isRejected" class="kyc-process__subtitle__sub kyc-process__subtitle__sub__reject">
						{{ $t('strigaOnboard.kycSumsub.status.rejected') }}
					</p>
					<template v-else>
						<p v-if="KYCNotStarted" class="kyc-process__subtitle__sub">
							{{ $t('strigaOnboard.kycSumsub.status.lastStepRequired') }}
						</p>
						<p v-else class="kyc-process__subtitle__sub">
							{{ $t('strigaOnboard.kycSumsub.status.pending') }}
						</p>
					</template>
				</div>

				<div>
					<template v-if="needRetry">
						<div class="reject_block" v-if="rejectDetails.length">
							<p class="kyc-process__note">
								{{ $t('strigaOnboard.kycSumsub.rejected.secondAttempt.title') }}
							</p>

							<div class="reject_block__list">
								<li class="reject_block__list_item" v-for="item in rejectDetails" :key="item">
									{{ $t(`strigaOnboard.kycDetailsStriga.${item}`) }}
								</li>
							</div>

							<p class="kyc-process__note">
								{{ $t('strigaOnboard.kycSumsub.rejected.secondAttempt.tryAgain') }}
							</p>
						</div>

						<p v-else class="kyc-process__note">
							{{ $t('strigaOnboard.kycSumsub.rejected.finally') }}
						</p>
					</template>

					<template v-else-if="isRejected">
						<div class="reject_block" v-if="rejectDetails.length">
							<p class="kyc-process__note">
								{{ $t('strigaOnboard.kycSumsub.couldntVerify') }}
							</p>

							<div class="reject_block__list">
								<li class="reject_block__list_item" v-for="item in rejectDetails" :key="item">
									{{ $t(`strigaOnboard.kycDetailsStriga.${item}`) }}
								</li>
							</div>

							<p class="kyc-process__note" style="white-space: nowrap">
								{{ $t('strigaOnboard.kycSumsub.support.contact') }}
								<a href="mailto:support@myrenegade.net">support@myrenegade.net </a>
							</p>
						</div>
						<template v-else>
							<p class="kyc-process__note">{{ $t('strigaOnboard.kycSumsub.couldntVerifyFinally') }}</p>
							<br />
							<p class="kyc-process__note" style="white-space: nowrap">
								{{ $t('strigaOnboard.kycSumsub.support.contact') }}
								<a href="mailto:support@myrenegade.net">support@myrenegade.net </a>
							</p>
						</template>
					</template>

					<template v-else>
						<p v-if="KYCNotStarted" class="kyc-process__note">
							{{ $t('strigaOnboard.kycSumsub.notification.orderToHaveFullAccess') }}
						</p>
						<p v-else class="kyc-process__note">
							{{ $t('strigaOnboard.kycSumsub.notification.underVerification') }}
						</p>
					</template>
				</div>

				<SumsubModal v-model="isVisible" @update:model-value="closeModalSumsub" />

				<primary-button v-if="KYCNotStarted" class="kyc-process__button" :loading="isLoading" @click="startKYC">
					{{ $t('strigaOnboard.kycSumsub.actions.kycProcess') }}
				</primary-button>
				<primary-button v-if="needRetry" class="kyc-process__button" :loading="isLoading" @click="startKYC">
					{{ $t('strigaOnboard.kycSumsub.actions.retryKycProcess') }}
				</primary-button>
			</div>
		</div>
	</article>
</template>
<script setup lang="ts">
import snsWebSdk from '@sumsub/websdk'
import { useStrigaOnboard } from '@/stores/striga-onboard.store'
import { storeToRefs } from 'pinia'
import { useI18n } from 'vue-i18n'
import { StrigaGateway } from '@/api/striga'
import PrimaryButton from '@/components/buttons/PrimaryButton.vue'
import { computed, nextTick, onBeforeUnmount, onMounted, ref } from 'vue'
import SumsubModal from './SumsubModal.vue'
import { useStriga } from '@/stores/striga.store'
import { IStrigaNative } from '@/models/striga/striga.native.interface'
import { KycStatusStiga } from '@/models/striga'
import { usePolling } from '@/composables/usePolling'
import { useIonRouter } from '@ionic/vue'
import { resolveImageUrl } from '@/composables/imageUtils'

const strigaStore = useStriga()
const { striga } = storeToRefs(strigaStore)
const strigaOnboardStore = useStrigaOnboard()
const { onboard } = storeToRefs(strigaOnboardStore)
const { locale } = useI18n()

const router = useIonRouter()

const isLoading = ref<boolean>(false)
const isVisible = ref<boolean>(false)
const nativeStriga = ref<IStrigaNative | null>(null)

const { cancelPolling } = usePolling(async () => {
	const striga = await strigaStore.load()

	if (!striga) return

	if (striga.tier1Status === KycStatusStiga.APPROVED) router.push('/tabs/home')
}, 60_000)

const closeModalSumsub = async () => {
	await strigaStore.load(true)
}

const onCloseSumsub = async () => {
	isVisible.value = false
	try {
		if (striga.value) striga.value.tier1Status = KycStatusStiga.PENDING_REVIEW
	} finally {
		isVisible.value = false
	}
}

const rejectDetails = computed<string[]>(() => {
	if (!striga.value) return []

	return striga.value.rejectDetails.split(',')
})

const kycStatus = computed<KycStatusStiga>(() => {
	if (!striga.value) return KycStatusStiga.REJECTED_FINAL

	return striga.value.tier1Status
})

const KYCNotStarted = computed(() => {
	return [KycStatusStiga.NOT_STARTED, KycStatusStiga.INITIATED].includes(kycStatus.value)
})

const isRejected = computed(() => {
	return [KycStatusStiga.REJECTED, KycStatusStiga.REJECTED_FINAL].includes(kycStatus.value)
})

const needRetry = computed(() => {
	return [KycStatusStiga.REJECTED].includes(kycStatus.value)
})

const launchWebSdk = (accessToken: string) => {
	const snsWebSdkInstance = snsWebSdk
		.init(
			accessToken,

			async () => {
				const { token } = await StrigaGateway.startKYCTierFirst()

				return token
			}
		)
		.withConf({
			theme: 'dark',
			lang: locale.value, //language of WebSDK texts and comments (ISO 639-1 format)
			email: onboard.value.email,
			phone: onboard.value.phoneNumber,
		})
		.withOptions({ addViewportTag: true, adaptIframeHeight: true })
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
		const { token } = await StrigaGateway.startKYCTierFirst()

		isVisible.value = true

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

onBeforeUnmount(() => {
	cancelPolling()
})

onMounted(async () => {
	isLoading.value = true

	try {
		nativeStriga.value = await StrigaGateway.getNative()
	} finally {
		isLoading.value = false
	}
})
</script>

<style scoped lang="sass">
.kyc-sumsub
	display: flex
	flex-direction: column
	align-items: center
	gap: 40px
	height: 1px
	min-height: calc(100dvh - var(--header-height) )
	padding: var(--screen-padding)

.striga-onboard
	box-sizing: border-box
	height: 100%
	display: grid
	grid-template-rows: 1fr auto
	gap: 24px

.reject_block
	display: flex
	flex-direction: column
	row-gap: 16px
	justify-content: center
	align-items: center

	&__list
		display: flex
		flex-direction: column
		align-items: baseline

		&_item
			color: var(--White-less-white, var(--new-white-less-white, #F0ECEC))
			text-align: center !important
			font-family: Satoshi, sans-serif !important
			font-size: 14px !important
			font-style: normal !important
			font-weight: 700 !important
			line-height: normal !important

.kyc-process
	display: flex
	flex-direction: column
	row-gap: 24px
	justify-content: center
	align-items: center

	&__subtitle
		display: flex
		flex-direction: column
		row-gap: 2px
		justify-content: center
		align-items: center

		&__title
			color: #FFF !important
			font-family: Poppins, sans-serif !important
			font-size: 14px !important
			font-style: normal !important
			font-weight: 400 !important
			line-height: normal !important

		&__sub
			color: var(--Warning, #F3C930)
			font-family: Poppins, sans-serif !important
			font-size: 20px !important
			font-style: normal !important
			font-weight: 400 !important
			line-height: normal !important

			&__reject
				color: var(--Error, #C53232)

	&__note
		color: var(--Grey-4, #C9C9C9)
		text-align: center !important
		font-family: Satoshi, sans-serif !important
		font-size: 14px !important
		font-style: normal !important
		font-weight: 500 !important
		line-height: 160% !important

	&__button
		width: 187px

	&__logo
		display: flex
		gap: 4px

		&__img
			width: 36px
			height: 32px

		&__title
			color: #FFF
			font-family: Satoshi, sans-serif
			font-size: 28px !important
			font-style: normal !important
			font-weight: 700 !important
			line-height: 123.5% !important
			letter-spacing: 2.24px !important
</style>
