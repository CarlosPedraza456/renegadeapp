<script setup lang="ts">
import RngHeader from '@/components/RngHeader.vue'
import { onBeforeMount, ref, watch, computed, unref } from 'vue'
import PrimaryButton from '@/components/buttons/PrimaryButton.vue'
import { useCreateCardHolderStore } from '@/stores/createCardHolder.store'
import CreateCardHolderBasicInfo from '@/components/create-card-holder-forms/CreateCardHolderBasicInfo.vue'
import CreateCardHolderAddress from '@/components/create-card-holder-forms/CreateCardHolderAddress.vue'
import { useIonRouter } from '@ionic/vue'
import { useRoute } from 'vue-router'
import { postCreateCardHolder } from '@/api/zypto/ZyptoCardHolder'
import MobileAdapterLayout from '@/layouts/MobileAdapterLayout.vue'
import { useApiQuery } from '@/composables/useApiQuery'
import { normalizeCountries, getCountryCodeByName } from '@/utils/countries.util'

const createCardHolderStore = useCreateCardHolderStore()

const router = useIonRouter()
const route = useRoute()

const { data, loading } = useApiQuery({ queryKey: 'countries', path: 'countries' })

const countriesList = computed(() => {
	const raw = unref(data)?.items ?? []
	return normalizeCountries(raw)
})

onBeforeMount(() => {
	currentStep.value = Number(route.query.step as string) || 0

	if (currentStep.value > 0 && !createCardHolderStore.isBasicInfoFilled()) currentStep.value = 0

	router.push(`/tabs/cards/order/signup/card-holder?step=${route.query.step || 0}`)
})

watch(
	() => route.query.step,
	(newStep) => (currentStep.value = Number(newStep) || 0)
)

const isValid = ref(false)
const isLoading = ref(false)

const currentStep = ref(0)
const steps = [
	{
		name: 'cardHolderForm.basicInfo.header',
		component: CreateCardHolderBasicInfo,
	},
	{
		name: 'cardHolderForm.adressInfo.header',
		component: CreateCardHolderAddress,
	},
]

function nextStep(ev: Event) {
	ev.stopPropagation()

	if (!isValid.value) return
	if (currentStep.value === 1) createCardHolder()

	currentStep.value = 1
	isValid.value = false

	router.push(`/tabs/cards/order/signup/card-holder?step=${currentStep.value}`)
}

async function createCardHolder() {
	isLoading.value = true
	try {
		if (!createCardHolderStore.state) createCardHolderStore.state = createCardHolderStore.city
		createCardHolderStore.country = getCountryCodeByName(createCardHolderStore.country, countriesList.value)
		createCardHolderStore.genderId = createCardHolderStore.genderOptions?.indexOf(createCardHolderStore.gender || 'male')

		await postCreateCardHolder(createCardHolderStore.holder)
		router.push('/tabs/cards/order/signup?step=1')
	} catch (e: any) {
		isLoading.value = false
		throw new Error(e)
	}

	isLoading.value = false
}
</script>

<template>
	<mobile-adapter-layout>
		<rng-header can-go-back>
			<template v-slot:left>
				<p class="extra-bold">{{ $t('commons.signUp') }}</p>
			</template>
		</rng-header>

		<article class="card-holder">
			<h5 class="card-holder__title">{{ $t(steps[currentStep].name) }}</h5>

			<keep-alive>
				<component :is="steps[currentStep].component" @check-form-validation="(state) => (isValid = state)" />
			</keep-alive>

			<section class="card-holder__button">
				<primary-button :loading="isLoading || loading" :disabled="!isValid || isLoading" @click="nextStep">
					{{ $t('commons.next') }}
				</primary-button>
			</section>
		</article>
	</mobile-adapter-layout>
</template>

<style scoped lang="sass">
.card-holder
	height: calc(100dvh - var(--tabs-height) - var(--header-height))
	padding: 0 24px 40px
	display: grid
	grid-template-rows: auto 1fr auto
	gap: 24px

	&__form
		height: 100%
		overflow: auto

		&--content
			display: flex
			flex-direction: column
			gap: 8px
</style>
