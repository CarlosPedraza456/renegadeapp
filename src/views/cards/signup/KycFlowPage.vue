<script setup lang="ts">
import DefaultPageLayout from '@/layouts/DefaultPageLayout.vue'
import RngHeader from '@/components/RngHeader.vue'
import PrimaryButton from '@/components/buttons/PrimaryButton.vue'
import DocumentTypeSelector from '@/components/zypto-kyc/DocumentTypeSelector.vue'
import { markRaw, onBeforeMount, reactive, ref, watch } from 'vue'
import IdCardForm from '@/components/zypto-kyc/IdCardForm.vue'
import { useRoute } from 'vue-router'
import { useIonRouter } from '@ionic/vue'
import { useZyptoKyc } from '@/stores/zyptoKyc.store'
import ProofOfAddressTypeSelector from '@/components/zypto-kyc/ProofOfAddressTypeSelector.vue'
import ProofOfAddressForm from '@/components/zypto-kyc/ProofOfAddressForm.vue'

import { patchIdDocumentKYC, patchProofOfAddressKYC, postIdDocumentKYC, postProofOfAddressKYC } from '@/api/zypto/ZyptoCardHolder'
import { useCardHolderStore } from '@/stores/cardHolder.store'
import { nextTick } from 'process'
import FormPageLayout from '@/layouts/FormPageLayout.vue'
import { KycIdDocument } from '@/models/zypto/KycIdDocument'
import { KycAddress } from '@/models/zypto/KycAddress'

const route = useRoute()
const router = useIonRouter()
const kyc = useZyptoKyc()
const cardHolderStore = useCardHolderStore()

const isValid = ref(false)
const isLoading = ref(false)

onBeforeMount(async () => {
	await getKycFlow()

	if (!cardHolderStore.holder?.innerKycRejectReason)
		if (cardHolderStore.holder?.kycIdDocumentId && cardHolderStore.holder?.kycProofOfAddressId)
			return router.replace('/tabs/cards/kyc/status')
		else if (cardHolderStore.holder?.kycIdDocumentId) return router.replace('/tabs/cards/order/signup/kyc?step=2')

	currentStep.value = Number(route.query.step) || 0
})

const currentStep = ref(0)

const kycFlow = [
	{
		title: 'kyc.docType.title',
		content: 'kyc.docType.content',
		flow: 'documentId',
		stepperIndex: 0,
		component: markRaw(DocumentTypeSelector),
	},
	{
		title: `kyc.docType.${kyc.documentId.idType}.title`,
		content: 'kyc.idCard.content',
		flow: 'documentId',
		stepperIndex: 0,
		component: markRaw(IdCardForm),
		displayButton: true,
		action: sendIdDocument,
	},
	{
		title: 'kyc.proofOfAddress.title',
		content: 'kyc.proofOfAddress.content',
		flow: 'address',
		stepperIndex: 1,
		component: markRaw(ProofOfAddressTypeSelector),
	},
	{
		title: 'kyc.proofOfAddress.title',
		content: 'kyc.proofOfAddress.content',
		flow: 'address',
		stepperIndex: 1,
		component: markRaw(ProofOfAddressForm),
		displayButton: true,
		action: sendProofOfAddress,
	},
]

const filteredFlow: any[] = reactive([])

watch(
	() => route.query.step,
	(newStep) => {
		currentStep.value = Number(newStep) || 0
	}
)

async function getKycFlow() {
	const { innerKycRejectReason } = await cardHolderStore.forceGetCardHolder()

	if (innerKycRejectReason === 'wrong-address') filteredFlow.push(...kycFlow.filter((value) => value.flow === 'address'))
	else if (innerKycRejectReason === 'wrong-documentId') filteredFlow.push(...kycFlow.filter((value) => value.flow === 'documentId'))
	else filteredFlow.push(...kycFlow)
}

function updateStepUrl() {
	return router.push(`/tabs/cards/order/signup/kyc?step=${currentStep.value}`)
}

async function nextStep(ev: Event) {
	if (ev) ev.stopPropagation()
	if (currentStep.value >= filteredFlow.length) return

	if (filteredFlow[currentStep.value]?.action) await filteredFlow[currentStep.value].action()
	kycFlow[1].title = `kyc.docType.${kyc.documentId.idType}.title`
	if (currentStep.value === filteredFlow.length - 1) return navigateToKycStatus()

	currentStep.value++
	return updateStepUrl()
}

function navigateToKycStatus() {
	return router.push('/tabs/cards/kyc/status')
}

async function sendIdDocument() {
	isLoading.value = true

	try {
		if (cardHolderStore.holder?.innerKycRejectReason) await patchIdDocumentKYC(new KycIdDocument(kyc.documentId))
		else await postIdDocumentKYC(new KycIdDocument(kyc.documentId))
	} catch (e: any) {
		isLoading.value = false
		throw new Error(e)
	}

	isLoading.value = false
}

async function sendProofOfAddress() {
	isLoading.value = true

	try {
		if (cardHolderStore.holder?.innerKycRejectReason) await patchProofOfAddressKYC(new KycAddress(kyc.address))
		else await postProofOfAddressKYC(new KycAddress(kyc.address))
	} catch (e: any) {
		isLoading.value = false
		throw new Error(e)
	}

	isLoading.value = false
}
</script>

<template>
	<form-page-layout>
		<rng-header can-go-back>
			<template v-slot:left>
				<p v-if="filteredFlow.length" class="extra-bold">{{ $t(filteredFlow[currentStep]?.title) }}</p>
			</template>
		</rng-header>

		<article class="kyc-flow" v-if="filteredFlow.length">
			<section class="kyc-flow__header">
				<span class="h7 kyc-flow__header--text">{{ $t(filteredFlow[currentStep]?.content) }}</span>
			</section>
			<keep-alive>
				<component
					@nextStep="nextStep"
					@check-form-validation="(state: any) => (isValid = state)"
					:is="markRaw(filteredFlow[currentStep]?.component)"></component>
			</keep-alive>
			<primary-button
				v-if="filteredFlow[currentStep]?.displayButton"
				class="kyc-flow__button"
				:loading="isLoading"
				:disabled="!isValid || isLoading"
				@click="nextStep"
				>{{ $t('commons.continue') }}
			</primary-button>
		</article>
	</form-page-layout>
</template>

<style scoped lang="sass">
@use "/src/sass/abstracts/mixins" as mixins
@use "/src/sass/abstracts/variables" as variables

.kyc-flow
	padding: 0 24px 50px
	display: grid
	grid-template-rows: auto 1fr auto
	gap: 24px
	overflow-x: hidden
	overflow-y: auto
	height: calc(100dvh - var(--tabs-height) - var(--header-height))

	&__header
		display: flex
		gap: 50px

		&--text
			font-weight: 500
			color: variables.$grey-4


	&__content
		display: flex
		gap: 16px
		flex-direction: column
</style>
