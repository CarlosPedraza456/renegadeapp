<template>
	<mobile-adapter-layout>
		<template #header>
			<rng-header can-go-back>
				<template v-slot:left
					><p class="extra-bold">{{ $t('striga.cardsMFA') }}</p></template
				>
			</rng-header>
		</template>

		<keep-alive>
			<component :is="currentStep.component" :key="currentStep.name" @next="nextStep" />
		</keep-alive>
	</mobile-adapter-layout>
</template>

<script lang="ts" setup>
import MobileAdapterLayout from '@/layouts/MobileAdapterLayout.vue'
import RngHeader from '@/components/RngHeader.vue'
import StrigaMfaCode from '@/components/striga-hosted/StrigaMfaCode.vue'
import { computed, watch } from 'vue'
import { useIonRouter } from '@ionic/vue'
import StrigaMfaVerify from '@/components/striga-hosted/StrigaMfaVerify.vue'
import { useRoute } from 'vue-router'
import { useHostedCardsMfaStore } from '@/stores/hostedCardsMfa.store'
import { storeToRefs } from 'pinia'
import StrigaMfaRecoveryKeys from '@/components/striga-hosted/StrigaMfaRecoveryKeys.vue'
import StrigaHostedIframe from '@/components/striga-hosted/StrigaHostedIframe.vue'
import { useUserStore } from '@/stores/user.store'

const router = useIonRouter()
const route = useRoute()

const userStore = useUserStore()
const hostedCardsMfaStore = useHostedCardsMfaStore()
const { step } = storeToRefs(hostedCardsMfaStore)

const steps = computed(() => {
	if (userStore.user?.cryptoStriga?.mfa) return [{ name: 'striga-iframe', component: StrigaHostedIframe, stepId: 3 }]

	return [
		{ name: 'striga-mfa-code', component: StrigaMfaCode, stepId: 0 },
		{ name: 'striga-mfa-verify', component: StrigaMfaVerify, stepId: 1 },
		{ name: 'striga-mfa-backup', component: StrigaMfaRecoveryKeys, stepId: 2 },
		{ name: 'striga-iframe', component: StrigaHostedIframe, stepId: 3 },
	]
})

// Identify the current step using stepId
const currentStep = computed(() => steps.value.find((s) => s.stepId === step.value) || steps.value[0])

function nextStep() {
	// Increment stepId
	const next = steps.value.find((s) => s.stepId === step.value + 1)
	if (next) {
		step.value = next.stepId
		router.replace({ name: 'strigaHostedCards', query: { step: step.value } })
	}
}

// Reactively update step based on query parameter
watch(
	() => route.query.step,
	(newValue) => {
		const validStep = steps.value.find((s) => s.stepId === Number(newValue))
		step.value = validStep ? validStep.stepId : 0
	}
)
</script>

<style lang="sass">
@use "/src/sass/abstracts/mixins" as mixins
@use "/src/sass/abstracts/variables" as variables

.striga-iframe-cards
	padding: var(--screen-padding)
	display: grid
	grid-template-rows: 1fr auto
	height: calc(100dvh - var(--header-height))
</style>
