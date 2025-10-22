<template>
	<default-page-layout>
		<template #header>
			<rng-header :can-go-back="false">
				<template v-slot:left>
					<back-button @back="onBack" />
					<span class="p extra-bold">{{ $t('strigaTransferSEPA.header') }}</span>
				</template>
				<template v-slot:right>
					<native-settings v-if="!isIOS" @click="goToSettings" :native="false" class="header__icon" />
				</template>
			</rng-header>
		</template>

		<article class="sepa-transfer">
			<component
				:is="components[state.currentStep]"
				:is-loading="isLoadingGuard"
				:details="state.info.destination"
				:amountTransfer="state.info.amount"
				:transfer="state.info"
				@recipient-info="recipientInfo"
				@transfer-memo="memoTransfer"
				@success="onSuccess"
				@error="onError"
				@transfer-amount="amountTransfer">
			</component>
		</article>
	</default-page-layout>
</template>
<script setup lang="ts">
import { Component as ComponentType, computed, onMounted, reactive, watch } from 'vue'
import DefaultPageLayout from '@/layouts/DefaultPageLayout.vue'
import RngHeader from '@/components/RngHeader.vue'
import NativeSettings from '@/components/general/NativeSettings.vue'
import { onIonViewDidEnter, useIonRouter } from '@ionic/vue'
import {
	EnterOTPTransferSEPAStriga,
	EnterAmountTransferSEPAStriga,
	EnterRecipientInfoSEPATransferStriga,
	EnterReferenceTransferSEPAStriga,
} from '@/components/striga'
import { IDetailsIBAN, IInitiateSEPAPaymentReqStriga } from '@/models/striga'
import BackButton from '@/components/buttons/BackButton.vue'
import { useRoute } from 'vue-router'
import { useCheckHome } from '@/composables/useCheckHome'

const clearInfo: IInitiateSEPAPaymentReqStriga = {
	amount: '',
	memo: '',
	destination: {
		bic: '',
		iban: '',
	},
	sourceAccountId: '',
}

enum Steps {
	EnterAmount = 'enter-amount',
	EnterRecipientInfo = 'enter-recipient-info',
	EnterOTP = 'enter-otp',
	EnterReference = 'enter-reference',
}

interface IState {
	currentStep: Steps
	info: IInitiateSEPAPaymentReqStriga
}

const components: Record<Steps, ComponentType> = {
	[Steps.EnterRecipientInfo]: EnterRecipientInfoSEPATransferStriga,
	[Steps.EnterAmount]: EnterAmountTransferSEPAStriga,
	[Steps.EnterReference]: EnterReferenceTransferSEPAStriga,
	[Steps.EnterOTP]: EnterOTPTransferSEPAStriga,
}

const state = reactive<IState>({
	currentStep: Steps.EnterRecipientInfo,
	info: Object.assign({}, clearInfo),
})

const route = useRoute()

const router = useIonRouter()

const { loadDataGuard, isLoading: isLoadingGuard } = useCheckHome()

const isIOS = computed(() => {
	return Boolean(window?.webkit?.messageHandlers)
})

const clear = () => {
	state.info.memo = ''
	state.info.amount = ''
	state.info.destination.bic = ''
	state.info.destination.iban = ''
	state.currentStep = Steps.EnterRecipientInfo
}

const goToSettings = () => {
	router.push('/tabs/settings')
}

const onBack = () => {
	if (state.currentStep === Steps.EnterRecipientInfo) router.push('/tabs/home')
	else if (state.currentStep === Steps.EnterReference) state.currentStep = Steps.EnterAmount
	else if (state.currentStep === Steps.EnterAmount) state.currentStep = Steps.EnterRecipientInfo
	else if (state.currentStep === Steps.EnterOTP) state.currentStep = Steps.EnterAmount
}

const recipientInfo = (data: IDetailsIBAN) => {
	state.info.destination = data
	state.currentStep = Steps.EnterAmount
}

const amountTransfer = (amount: string) => {
	state.info.amount = amount

	state.currentStep = Steps.EnterReference
}

const memoTransfer = (memo: string) => {
	state.info.memo = memo

	state.currentStep = Steps.EnterOTP
}

const onSuccess = () => {
	clear()
	router.push('/tabs/home')
}

const onError = (tryAgain: boolean) => {
	clear()
	if (tryAgain) router.push('/tabs/home')
}

onMounted(() => {
	state.currentStep = Steps.EnterRecipientInfo
	state.info = Object.assign({}, clearInfo)
})

onIonViewDidEnter(async () => {
	await loadDataGuard()

	state.currentStep = Steps.EnterRecipientInfo
	state.info = Object.assign({}, clearInfo)
})

watch(
	() => route.path,
	() => {
		state.currentStep = Steps.EnterRecipientInfo
		state.info = Object.assign({}, clearInfo)
	},
	{
		immediate: true,
	}
)
</script>

<style lang="sass" scoped>
@use "/src/sass/abstracts/mixins" as mixins
@use "/src/sass/abstracts/variables" as variables

.sepa-transfer
	display: flex
	flex-direction: column
	justify-content: flex-start
	padding: 0 24px 48px
	width: 100%
	height: calc(100dvh - var(--tabs-height) - var(--header-height))
	gap: 16px 17px
</style>
