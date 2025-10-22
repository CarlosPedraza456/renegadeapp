<template>
	<mobile-adapter-layout>
		<template #header>
			<rng-header can-go-back>
				<template v-slot:left>
					<p class="extra-bold">{{ header }}</p>
				</template>
			</rng-header>
		</template>
		<article class="see-pin">
			<base-card class="see-pin__wrapper">
				<FullScreenLoader v-model="isLoading" />
				<!--				<h5 class="semi-bold">{{ $t('cards.seePin.header') }}</h5>-->
				<span v-if="typePin3DS === StrigaUxPluginType.THREE_DS" class="see-pin__title">{{ $t('cards.see3DS.subtitle') }} </span>
				<div v-else>
					<span class="see-pin__title">{{ $t('cards.seePin.title') }} </span>
					<span class="see-pin__title--card">“{{ selectedCard?.lastFourDigits }}”</span>
					<span class="see-pin__title">{{ $t('cards.seePin.is') }}</span>
				</div>
				<div class="input-wrapper">
					<div
						id="pin"
						class="text-field__input primary input-text simulated-input"
						:class="{
							['simulated-input__show_data']: showPin,
						}">
						<div id="pin"></div>
					</div>

					<primary-button v-if="show" class="input-wrapper__button" @click="SeePin"
						><span class="icon-eye input-wrapper__icon"></span>{{ button }}
					</primary-button>
					<secondary-button v-else class="input-wrapper__button"
						><span class="icon-timer input-wrapper__icon"></span>{{ countDown + 's' }}
					</secondary-button>
				</div>
				<span class="see-pin__warning">{{ warning }}</span>
			</base-card>
		</article>
	</mobile-adapter-layout>
</template>

<script lang="ts" setup>
import PrimaryButton from '@/components/buttons/PrimaryButton.vue'
import { onIonViewDidEnter, onIonViewWillLeave, useIonRouter } from '@ionic/vue'
import { computed, ref } from 'vue'
import RngHeader from '@/components/RngHeader.vue'
import MobileAdapterLayout from '@/layouts/MobileAdapterLayout.vue'
import BaseCard from '@/components/cards/BaseCard.vue'
import { useCardsStore } from '@/stores/cards.store'
import { storeToRefs } from 'pinia'
import SecondaryButton from '@/components/buttons/SecondaryButton.vue'
import FullScreenLoader from '@/components/general/FullScreenLoader.vue'
import { useRoute } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { StrigaUxPluginType } from '@/models/striga'

const route = useRoute()
const { t } = useI18n()

const cardsStore = useCardsStore()
const { selectedCard } = storeToRefs(cardsStore)

const router = useIonRouter()
const typePin3DS = ref<StrigaUxPluginType>(() => StrigaUxPluginType.PIN)

const type = ref('password')
const show = ref(true)
const countDown = ref(30)
let intervalId: NodeJS.Timeout

const showPin = ref(false)
const isLoading = ref(false)

onIonViewWillLeave(() => {
	clearInterval(intervalId)
	delete selectedCard.value.pinCode
})
onIonViewDidEnter(async () => {})

const is3ds = computed(() => typePin3DS.value === StrigaUxPluginType.THREE_DS)

const header = computed(() => {
	return is3ds.value ? t('cards.see3DS.title') : t('cards.seePinPage')
})

const warning = computed(() => {
	return is3ds.value ? t('cards.see3DS.warning') : t('cards.seePin.warning')
})

const button = computed(() => {
	return is3ds.value ? t('cards.see3DS.button') : t('cards.seePin.button')
})

function countDownTimer() {
	if (countDown.value > 0) countDown.value -= 1
	else if (countDown.value == 0) router.replace('/tabs/cards/striga')
}

async function SeePin() {
	isLoading.value = true
	try {
		showPin.value = true
		type.value = 'text'
		show.value = false

		const optionPin = createRenderOptions('pin', false)

		await StrigaUXPlugin.render(typePin3DS.value, optionPin, (data) => {
			if (data?.error) {
				console.error('Error:', data.error)
				router.replace('/tabs/cards/striga')
			} else console.debug('UX CardNumber status', data)

			intervalId = setInterval(() => {
				countDownTimer()
			}, 1000)
		})
	} finally {
		isLoading.value = false
	}
}

const baseStyle = {
	color: 'rgba(240, 236, 236, 1)',
	'font-family': 'Satoshi, sans-serif !important',
	'justify-content': 'start',
	'margin-bottom': '0',
	display: 'flex',
}

const createRenderOptions = (fieldId: string, hideData: boolean) => {
	const cardAuthToken = localStorage.cardAuthToken
	return {
		id: fieldId,
		cardId: `${selectedCard.value.id}`,
		authToken: cardAuthToken,
		hideData: hideData,
		style: {
			'justify-content': 'end',
			'align-items': 'center',
			'margin-bottom': '0',
			'font-size': is3ds.value && !hideData ? '12px' : '24px',
			'letter-spacing': is3ds.value && !hideData ? '0' : '16px',
			'font-weight': is3ds.value ? '400' : '600',
			'line-height': hideData ? '200%' : is3ds.value ? '300%' : '155%',
			height: '100%',
			...baseStyle,
		},
	}
}

onIonViewDidEnter(async () => {
	typePin3DS.value = route.query.type as StrigaUxPluginType
	isLoading.value = true
	try {
		const optionPin = createRenderOptions('pin', true)

		await StrigaUXPlugin.render(typePin3DS.value, optionPin, (data) => {
			if (data?.error) {
				console.error('Error:', data.error)
				router.replace('/tabs/cards/striga')
			} else console.debug('UX CardNumber status', data)
		})
	} finally {
		isLoading.value = false
	}
})
</script>

<style lang="sass" scoped>
@use "/src/sass/abstracts/mixins" as mixins
@use "/src/sass/abstracts/variables" as variables

.input-text
	letter-spacing: 16px !important
	font-size: 24px
	font-weight: 500

.hidden
	display: none

.simulated-input
	border: 1px solid rgba(255, 255, 255, 0.3)
	border-radius: 8px
	padding: 5px 16px
	background-color: rgba(0, 0, 0, 0.2)
	width: 100% !important
	height: 50px
	box-sizing: border-box
	font-size: 18px
	color: #e1e1e6
	transition: border-color 0.2s
	text-align: left
	vertical-align: middle
	overflow: hidden
	cursor: text

	&:focus-within,
	&:hover
		border-color: rgba(255, 255, 255, 0.5)

	&__show_data
		padding: 6px 16px !important

.input-wrapper
	position: relative
	display: grid

	&__icon
		font-size: 20px

	&__button
<<<<<<< HEAD
		@include mixins.h7
		@include mixins.extra-bold
=======
>>>>>>> develop
		line-height: normal
		color: rgba(240, 236, 236, 1)
		position: absolute
		display: flex
		padding: 9px
		gap: 8px
		justify-content: center
		align-items: center
		top: 6px
		right: 8PX
		width: 110px
		@include mixins.h7
		@include mixins.extra-bold
	//
	//&__button2
	//	@include h7
	//	@include extra-bold
	//	line-height: normal
	//	color: rgba(240, 236, 236, 1)
	//	position: absolute
	//	display: flex
	//	padding: 9px
	//	gap: 8px
	//	justify-content: center
	//	align-items: center
	//	top: 6px
	//	right: 8PX
	//	width: 110px
	//	//position: absolute
	//	//display: flex
	//	//padding: 7px
	//	//justify-content: space-around
	//	//align-items: center
	//	//top: 9PX
	//	//right: 8PX
	//	//width: 104px


.see-pin
	height: calc(100dvh - var(--tabs-height) - var(--header-height))
	display: flex
	flex-direction: column
	padding: var(--screen-padding)
	padding-bottom: 48px

	&__wrapper
		display: flex
		flex-direction: column
		gap: 16px

	&__title
<<<<<<< HEAD
		@include mixins.h7
		@include mixins.regular
=======
>>>>>>> develop
		line-height: normal
		color: rgba(201, 201, 201, 1)
		@include mixins.h7
		@include mixins.regular
		&--card
			word-break: break-all
<<<<<<< HEAD
			@include mixins.h7
			@include mixins.extra-bold
=======
>>>>>>> develop
			line-height: normal
			color: #F0ECEC
			@include mixins.h7
			@include mixins.extra-bold
	&__warning
<<<<<<< HEAD
		@include mixins.h8
		@include mixins.semi-bold
=======
>>>>>>> develop
		line-height: normal
		color: rgba(201, 201, 201, 1)
		@include mixins.h8
		@include mixins.semi-bold

@include mixins.small-medium
	.see-pin
		&__wrapper
			background: none !important
			border: none !important
			backdrop-filter: none !important
			padding: 0 !important

@include mixins.medium-huge
	.see-pin
		justify-content: center
		&__wrapper
			padding: 56px 88px
</style>
