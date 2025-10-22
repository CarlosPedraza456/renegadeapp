<script lang="ts" setup>
import RngHeader from '@/components/RngHeader.vue'
import { onBeforeMount, reactive, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { useIonRouter } from '@ionic/vue'
import NumpadComponent from '@/components/inputs/NumpadComponent.vue'
import { v4 as uuidv4 } from 'uuid'
import { fetchChangePinInit } from '@/api/zypto/ZyptoCardHolder'
import CodeInput4 from '@/components/inputs/CodeInput4.vue'
import MobileAdapterLayout from '@/layouts/MobileAdapterLayout.vue'
import BaseCard from '@/components/cards/BaseCard.vue'

const route = useRoute()
const router = useIonRouter()
const cardNumber = localStorage.cardNumber
const currentStep = ref(0)
const inputEvent: any = reactive({ value: undefined, id: undefined })
const isLoading = ref(false)

const steps = [
	{
		name: 'newPin',
		title: 'cards.pinPage.change.create.title',
		content: 'cards.pinPage.change.confirm.content',
		code: undefined as undefined | string,
	},
	{
		name: 'confirmPin',
		title: 'cards.pinPage.change.confirm.title',
		content: 'cards.pinPage.change.confirm.content',
		code: undefined as undefined | string,
	},
]

onBeforeMount(() => {
	currentStep.value = Number(route.query.step as string) || 0
	router.replace(`/tabs/cards/pin/set?step=${route.query.step || 0}`)
})

async function checkIfNewPinMatches(): Promise<any> {
	if (steps[0].code !== steps[1].code) router.back()
	else {
		isLoading.value = true
		const response = await fetchChangePinInit(cardNumber, steps[1].code)
		localStorage.confirmationIdChange = response.confirmationId
		isLoading.value = false
		router.replace({ name: 'setCardPinOTP' })
	}
}

function navigateToStep(step: number, code: string) {
	steps[currentStep.value].code = code
	if (currentStep.value === 1) checkIfNewPinMatches()
	currentStep.value = step
	router.replace(`/tabs/cards/pin/set?step=${currentStep.value}`)
}

function numpadKeyPressed(number: number) {
	inputEvent.value = number
	inputEvent.id = uuidv4()
}

function delKeyPressed() {
	inputEvent.value = 'del'
	inputEvent.id = uuidv4()
}

watch(
	() => route.query.step,
	(newStep) => (currentStep.value = Number(newStep) || 0)
)
</script>

<template>
	<mobile-adapter-layout>
		<template #header>
			<rng-header can-go-back>
				<template v-slot:left>
					<p class="extra-bold">{{ $t('cards.pin') }}</p>
				</template>
			</rng-header>
		</template>

		<article class="change-pin">
			<base-card class="change-pin__wrapper">
				<h5 class="change-pin__title">{{ $t(steps[currentStep].title) }}</h5>
				<span class="change-pin__content h7 semi-bold">{{ $t(steps[currentStep].content) }}</span>
				<code-input4 :input="inputEvent" numpad @filled="(code: string) => navigateToStep(1, code)"></code-input4>

				<numpad-component :disabled="isLoading" class="change-pin__pin" @delete="delKeyPressed" @number-press="numpadKeyPressed" />
			</base-card>
		</article>
	</mobile-adapter-layout>
</template>

<style lang="sass" scoped>
@use "/src/sass/abstracts/mixins" as mixins
@use "/src/sass/abstracts/variables" as variables

.change-pin
<<<<<<< HEAD
	@include mixins.flex-center
=======
>>>>>>> develop
	height: calc(100dvh - var(--tabs-height) - var(--header-height))
	flex-direction: column
	gap: 16px
	padding: var(--screen-padding)
	padding-bottom: 48px
	@include mixins.flex-center

	&__wrapper
<<<<<<< HEAD
		@include mixins.flex-center
=======
>>>>>>> develop
		padding: 56px 88px
		flex-direction: column
		gap: 16px
		@include mixins.flex-center


	&__title
		font-weight: 500
		color: variables.$white

	&__content
		text-align: center

	&__pin
		padding-top: 24px

@include mixins.small-medium
	.change-pin
		&__wrapper
			background: none !important
			border: none !important
			backdrop-filter: none !important
			padding: 0 !important
</style>
