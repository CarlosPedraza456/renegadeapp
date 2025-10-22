<template>
	<mobile-adapter-layout>
		<template #header>
			<rng-header :can-go-back="false" :beta="false">
				<template v-slot:left>
					<div v-if="currentStep === StepOnboardStriga.KYC_SUMSUB">
						<span class="p extra-bold">{{ $t('home.header') }}</span>
						<span class="p striga-onboard__name extra-bold">{{ capitalizeName(userStore?.user?.firstName) }}</span>
					</div>
					<template v-else>
						<back-button v-if="isCanGoBack" @back="onBack" />
						<p class="extra-bold">{{ $t('strigaOnboard.header') }}</p>
					</template>
				</template>

				<template v-slot:right>
					<bread-crumbs v-if="currentStep !== StepOnboardStriga.KYC_SUMSUB" :current-step="stepNumber" :steps="3" />
					<native-settings v-else class="header__icon" />
				</template>
			</rng-header>
		</template>

		<keep-alive>
			<component :is="step[currentStep]">
				<template #actions="{ onValidate, valid, isLoading }">
					<section v-if="currentStep !== StepOnboardStriga.KYC_SUMSUB" class="card-holder__button">
						<primary-button :loading="isLoading || isLoadingPage" :disabled="!valid || isLoading" @click="onValidate">
							<template v-if="currentStep === StepOnboardStriga.TERMS_AND_CONDITIONS">
								{{ $t('strigaOnboard.actions.agreeAndContinue') }}
							</template>
							<template v-else>
								{{ $t('commons.next') }}
							</template>
						</primary-button>
					</section>
				</template>
			</component>
		</keep-alive>
	</mobile-adapter-layout>
</template>

<script setup lang="ts">
import RngHeader from '@/components/RngHeader.vue'
import BreadCrumbs from '@/components/breadcrumbs.vue'
import { useStrigaOnboard } from '@/stores/striga-onboard.store'
import { storeToRefs } from 'pinia'
import PrimaryButton from '@/components/buttons/PrimaryButton.vue'
import { StepOnboardStriga } from '@/models/striga'
import {
	KYCSumsubStriga,
	ReEnterBasicAddressStriga,
	ReEnterBasicDetailsStriga,
	TermsAndConditionsStriga,
	VerifyPhoneOrEmailStriga,
} from '@/components/striga'
import { computed, onMounted, ref, watch, unref } from 'vue'
import BackButton from '@/components/buttons/BackButton.vue'
import { useUserStore } from '@/stores/user.store'
import { WaitingStatus } from '@/models/commons/User'
import { onIonViewDidEnter, useIonRouter } from '@ionic/vue'
import { useStorage } from '@vueuse/core'
import MobileAdapterLayout from '@/layouts/MobileAdapterLayout.vue'
import NativeSettings from '@/components/general/NativeSettings.vue'
import { capitalizeName } from '@/composables/stringUtils'
import { useApiQuery } from '@/composables/useApiQuery'
import { getCountryNameWithFlagById, normalizeCountries } from '@/utils/countries.util'

const router = useIonRouter()

const isLoadingPage = ref<boolean>(false)

const strigaOnboardStore = useStrigaOnboard()
const { stepNumber, currentStep, currentStepEnterBasicDetails } = storeToRefs(strigaOnboardStore)

const { data } = useApiQuery({ queryKey: 'countries', path: 'countries' })

const countriesList = computed(() => {
	const raw = unref(data)?.items ?? []
	return normalizeCountries(raw)
})

const displayTabs = useStorage('displayTabs', true, localStorage)

const step: Partial<Record<StepOnboardStriga, any>> = {
	[StepOnboardStriga.TERMS_AND_CONDITIONS]: TermsAndConditionsStriga,
	[StepOnboardStriga.ENTER_INFO]: ReEnterBasicDetailsStriga,
	[StepOnboardStriga.ENTER_ADDRESS]: ReEnterBasicAddressStriga,
	[StepOnboardStriga.VERIFY_PHONE_OR_EMAIL]: VerifyPhoneOrEmailStriga,
	[StepOnboardStriga.KYC_SUMSUB]: KYCSumsubStriga,
}

const userStore = useUserStore()
const { user } = storeToRefs(userStore)

watch(currentStep, (newValue) => {
	displayTabs.value = newValue === StepOnboardStriga.TERMS_AND_CONDITIONS
})

const isCanGoBack = computed(() => {
	return [StepOnboardStriga.ENTER_ADDRESS, StepOnboardStriga.ENTER_INFO].includes(currentStep.value)
})

const onBack = () => {
	if (currentStep.value === StepOnboardStriga.ENTER_ADDRESS) currentStepEnterBasicDetails.value = StepOnboardStriga.ENTER_INFO

	if (currentStep.value === StepOnboardStriga.ENTER_INFO) currentStepEnterBasicDetails.value = StepOnboardStriga.TERMS_AND_CONDITIONS
}

const checkEnter = async () => {
	isLoadingPage.value = true
	try {
		await strigaOnboardStore.syncWithUser()

		if (user.value?.waiting === WaitingStatus.REQUESTED_TO_JOIN) {
			router.replace('/tabs/home/waiting')
			return
		}
		if (user.value?.waiting === WaitingStatus.NOT_JOINED) return

		if (user.value?.countries) {
			const { strigaAvailable } = user.value.countries

			if (!strigaAvailable) {
				router.replace('/tabs/striga/outside-sepa')
				return
			}
		}

		if (currentStep.value === StepOnboardStriga.FINISHED) {
			router.replace('/tabs/home')
			return
		}
	} catch (e) {
		console.warn(e)
	} finally {
		isLoadingPage.value = false
	}
}

onIonViewDidEnter(async () => {
	await checkEnter()
})

onMounted(async () => {
	await checkEnter()
})

watch(
	() => [countriesList.value, strigaOnboardStore.onboard.countriesId],
	([list, id]) => {
		if (list.length && id) {
			const name = getCountryNameWithFlagById(Number(id), countriesList.value)
			if (name) strigaOnboardStore.onboard.countriesName = name
		}
	},
	{ immediate: true }
)
</script>

<style scoped lang="sass">
@use "/src/sass/abstracts/mixins" as mixins
@use "/src/sass/abstracts/variables" as variables

.striga-onboard
	height: calc(100dvh - var(--tabs-height) - var(--header-height))
	padding: 0 15px 40px
	display: grid
	grid-template-rows: 1fr auto
	gap: 24px

	&__name
		color: variables.$orange-renegade
</style>
