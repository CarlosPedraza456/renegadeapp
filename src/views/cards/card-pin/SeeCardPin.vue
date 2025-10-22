<template>
	<mobile-adapter-layout>
		<template #header>
			<rng-header can-go-back>
				<template v-slot:left>
					<p class="extra-bold">{{ $t('cards.seePinPage') }}</p>
				</template>
			</rng-header>
		</template>
		<article class="see-pin">
			<base-card class="see-pin__wrapper">
				<span class="see-pin__title h7 semi-bold">
					<i18n-t keypath="cards.seePin.title">
						<template #lastNumbers>
							<span class="see-pin__card_number h7 semi-bold">“********{{ selectedCard?.lastFourDigits }}”</span>
						</template>
					</i18n-t>
				</span>
				<div class="input-wrapper">
					<input :type="type" :value="selectedCard?.pinCode" class="text-field__input primary input-text" readonly />

					<primary-button v-if="show" class="input-wrapper__button" @click="SeePin"
						><span class="icon-eye input-wrapper__icon"></span>{{ $t('cards.seePin.button') }}
					</primary-button>
					<secondary-button v-else class="input-wrapper__button2"
						><span class="icon-timer input-wrapper__icon"></span>{{ countDown + 's' }}
					</secondary-button>
				</div>
				<span class="see-pin__warning">{{ $t('cards.seePin.warning') }}</span>
			</base-card>
		</article>
	</mobile-adapter-layout>
</template>

<script lang="ts" setup>
import PrimaryButton from '@/components/buttons/PrimaryButton.vue'
import { onIonViewDidEnter, onIonViewWillLeave, useIonRouter } from '@ionic/vue'
import { ref } from 'vue'
import RngHeader from '@/components/RngHeader.vue'
import MobileAdapterLayout from '@/layouts/MobileAdapterLayout.vue'
import BaseCard from '@/components/cards/BaseCard.vue'
import { useCardsStore } from '@/stores/cards.store'
import { storeToRefs } from 'pinia'
import SecondaryButton from '@/components/buttons/SecondaryButton.vue'

const cardsStore = useCardsStore()
const { selectedCard } = storeToRefs(cardsStore)

const router = useIonRouter()

const type = ref('password')
const show = ref(true)
const countDown = ref(30)
let intervalId: NodeJS.Timeout

onIonViewWillLeave(() => {
	clearInterval(intervalId)
	delete selectedCard.value.pinCode
})
onIonViewDidEnter(async () => {})

function countDownTimer() {
	if (countDown.value > 0) countDown.value -= 1
	else if (countDown.value == 0) router.replace('/tabs/cards')
}

function SeePin() {
	type.value = 'text'
	show.value = false
	intervalId = setInterval(() => {
		countDownTimer()
	}, 1000)
}
</script>

<style lang="sass" scoped>
@use "/src/sass/abstracts/mixins" as mixins
@use "/src/sass/abstracts/variables" as variables


.input-text
	letter-spacing: 16px !important
	font-size: 24px !important
	font-weight: 500
	height: 52px
	width: 100%

	&[type="password"]
		font: caption
		font-weight: 900
		font-size: 31px !important

.input-wrapper
	position: relative
	display: grid

	&__icon
		width: 24px

	&__button
		position: absolute
		height: 40px
		width: 112px
		display: flex
		padding: 7px
		justify-content: center
		gap: 8px
		align-items: center
		top: 6px
		right: 8px

	&__button2
		position: absolute
		height: 40px
		width: 104px
		display: flex
		padding: 7px
		justify-content: center
		gap: 8px
		align-items: center
		top: 6px
		right: 8px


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
	&__warning
<<<<<<< HEAD
		@include mixins.semi-bold
		@include mixins.h8
=======
>>>>>>> develop
		color: #C9C9C9
		font-style: normal
		line-height: normal
		@include mixins.semi-bold
		@include mixins.h8

	&__card_number
		color: #F0ECEC

	&__title
		color: #C9C9C9
		line-height: 16.2px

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
