<script lang="ts" setup>
import RngHeader from '@/components/RngHeader.vue'
import { computed, ref } from 'vue'
import MobileAdapterLayout from '@/layouts/MobileAdapterLayout.vue'
import { storeToRefs } from 'pinia'
import { useCardsStore } from '@/stores/cards.store'
import { Toasts } from '@/composables/Toasts'
import { onIonViewDidEnter, useIonRouter } from '@ionic/vue'

const cardsStore = useCardsStore()
const { selectedCard } = storeToRefs(cardsStore)

const formatExpiryDate = (dateString: string) => {
	const date = new Date(dateString)
	const month = String(date.getMonth() + 1).padStart(2, '0')
	const year = String(date.getFullYear()).slice(-2)
	return `${month}/${year}`
}

const formattedExpiryDate = computed(() => formatExpiryDate(selectedCard.value.originalInfo.expiryData))
const uppercaseName = computed(() => selectedCard.value.originalInfo.name.toUpperCase())
const isPlaceholder = ref(true)

const baseStyle = {
	'font-size': '14px',
	//'padding-top': '0.5px',
	'letter-spacing': '0.5px',
	color: '#fff',
	'text-align': 'center',
	'font-weight': '450',
	'line-height': '200%',
	//'line-height': '200%',
	'font-family': 'Poppins',
	fontUrl:
		'https://fonts.googleapis.com/css2?family=Poppins:ital,wght@0,100;0,200;0,300;0,400;0,500;0,600;0,700;0,800;0,900;1,100;1,200;1,300;1,400;1,500;1,600;1,700;1,800;1,900&display=swap',
	'justify-content': 'start',
	'align-items': 'center',
	'margin-bottom': '0',
	'text-transform': 'uppercase',
	width: '100%',
	display: 'flex',
}

const router = useIonRouter()
const countDown = ref(30)
const timeoutId = ref<NodeJS.Timeout | null>(null)

const dailyWithdrawal = computed(() => {
	if (!selectedCard.value) return null

	if (!selectedCard.value.originalInfo) return null

	const dailyWithdrawal = selectedCard.value.originalInfo?.limits?.dailyWithdrawal

	if (typeof dailyWithdrawal !== 'number') return null

	return dailyWithdrawal
})

function countDownTimer() {
	if (timeoutId.value) clearTimeout(timeoutId.value)

	if (countDown.value <= 0) {
		router.replace('/tabs/cards/striga')
		return
	}

	countDown.value -= 1

	timeoutId.value = setTimeout(() => countDownTimer(), 1000)
}

const createRenderOptions = (fieldId) => {
	const cardAuthToken = localStorage.cardAuthToken
	return {
		id: fieldId,
		cardId: `${selectedCard.value.id}`,
		authToken: cardAuthToken,
		hideData: false,
		style: baseStyle,
	}
}

const formattedCardNumber = computed(() => {
	if (!selectedCard.value?.lastFourDigits) return ''

	const formatedNumber = selectedCard.value.lastFourDigits.replace(/(.{4})/g, '$1 ')

	if (formatedNumber.length === 20) return formatedNumber
	else return selectedCard.value?.lastFourDigits
})

onIonViewDidEnter(async () => {
	if (timeoutId.value) clearTimeout(timeoutId.value)

	countDown.value = 30
	let cardRendered = false
	let cvvRendered = false

	const optionCard = createRenderOptions('striga')
	const optionsCVV = createRenderOptions('cvv')

	await StrigaUXPlugin.render('cardNumber', optionCard, (data) => {
		if (data?.error) Toasts.invokeErrorToast({ message: data.error })
		else {
			cardRendered = true
			checkAllRendered()
		}
	})

	if (!cardRendered) return

	await StrigaUXPlugin.render('cvv', optionsCVV, (data) => {
		if (data?.error) Toasts.invokeErrorToast({ message: data.error })
		else {
			cvvRendered = true
			checkAllRendered()
		}

		timeoutId.value = setTimeout(() => {
			countDownTimer()
		}, 1000)
	})

	function checkAllRendered() {
		if (cardRendered && cvvRendered) isPlaceholder.value = false
	}
})
</script>

<template>
	<mobile-adapter-layout>
		<template #header>
			<rng-header can-go-back>
				<template v-slot:left>
					<p class="extra-bold">{{ $t('cards.details') }}</p>
				</template>
			</rng-header>
		</template>

		<section class="main">
			<section class="base-card">
				<div class="card">
					<div class="card--showcase">
						<div class="card--showcase__info">
							<span class="card--showcase__number">{{ formattedCardNumber || selectedCard?.issuer_Last4 }}</span>
						</div>
						<img class="card__showcase--img" src="/src/assets/images/Debit-card-basic-higher-quality.webp" />
					</div>
				</div>
			</section>

			<div class="divider"></div>

			<section class="base">
				<div class="base__details">
					<div class="base__details--info">
						<div class="h7 regular">
							{{ $t('cards.cardsDetails.cardHolderForm.basicInfo.name') }}
						</div>
						<div class="h7 semi-bold info-text">
							<span class="icon-user-octagon-logo base__details__icon"></span>
							<span class="text-content">{{ uppercaseName }}</span>
						</div>
					</div>

					<div class="base__details--info">
						<div class="h7 regular">
							{{ $t('cards.cardsDetails.cardHolderForm.basicInfo.cardNumber') }}
						</div>
						<div class="h7 semi-bold info-text">
							<span class="icon-cards base__details__icon"></span>
							<div id="striga" :class="{ placeholder: isPlaceholder }"></div>
						</div>
					</div>

					<div class="base__details--info">
						<div class="h7 regular">
							{{ $t('cards.cardsDetails.cardHolderForm.basicInfo.expires') }}
						</div>
						<div class="h7 semi-bold info-text">
							<span class="icon-card_expiry_date base__details__icon"></span>
							<div id="expiryDate" :class="{ placeholder: isPlaceholder }">
								<span class="expiryDate" v-show="!isPlaceholder">{{ formattedExpiryDate }}</span>
							</div>
						</div>
					</div>

					<div class="base__details--info">
						<div class="h7 regular">
							{{ $t('cards.cardsDetails.cardHolderForm.basicInfo.cvv') }}
						</div>
						<div class="h7 semi-bold info-text">
							<span class="icon-change-pin1 base__details__icon"></span>
							<div id="cvv" class="h7 regular" :class="{ placeholder: isPlaceholder }" />
						</div>
					</div>

					<div v-if="dailyWithdrawal" class="base__details--info">
						<div class="h7 regular">
							{{ $t('cards.cardsDetails.cardHolderForm.basicInfo.limitation') }}
						</div>
						<div class="h7 semi-bold info-text">
							<span class="icon-card-limitation" style="font-size: 18px"></span>
							<div id="expiryDate" :class="{ placeholder: isPlaceholder }">
								<span v-show="!isPlaceholder">
									{{ dailyWithdrawal }}€ {{ $t('cards.cardsDetails.cardHolderForm.basicInfo.day') }}</span
								>
							</div>
						</div>
					</div>
				</div>
			</section>
			<div class="base__details--info additional-info no-border">
				<p class="base__details--info__text">
					{{ $t('cards.cardsDetails.timerInfo.part1') }}
					<span class="highlight">{{ countDown }} {{ $t('cards.cardsDetails.timerInfo.part2') }}</span
					>.
					{{ $t('cards.cardsDetails.timerInfo.part3') }}
				</p>
			</div>
		</section>
	</mobile-adapter-layout>
</template>

<style lang="sass" scoped>
@use "/src/sass/abstracts/mixins" as mixins
@use "/src/sass/abstracts/variables" as variables

.main
	display: flex
	flex-direction: column
	height: calc(100dvh - var(--tabs-height) - var(--header-height))

.base-card
	display: flex
	flex-direction: column
	justify-content: space-between
	padding: 0 24px 24px

.card
	display: flex
	justify-content: center
	align-items: center
	flex-direction: column
	gap: 24px

	&--showcase
		position: relative
		//@include flex-center
		display: flex
		justify-content: center

		&__info
			position: absolute
			display: inline-flex
			flex-direction: row
			gap: 2px
			left: 24px
			bottom: 32px

		&__number
			color: #F0ECEC
<<<<<<< HEAD
			@include mixins.h8
			@include mixins.bold
=======
>>>>>>> develop
			line-height: 150%
			@include mixins.h8
			@include mixins.bold
			//letter-spacing: 1.8px

		&--img
			width: 100%
			box-sizing: border-box
			padding: 20px 0

.divider
	width: calc(100% - 48px)
	margin: 0 auto
	border: none
	border-bottom: 0.5px solid rgba(217, 217, 217, 0.10)

.base
	display: flex
<<<<<<< HEAD
	@include mixins.flex-center
=======
>>>>>>> develop
	gap: 32px
	@include mixins.flex-center

	&__details
		width: 100%
		padding-right: 20px
		padding-left: 16px
		&__icon
			font-size: 18px !important


		&--info
			display: flex
			justify-content: left
			flex-direction: column
			//padding: 4px 8px
			padding-left: 8px
			padding-bottom: 10px
			padding-top: 16px
			gap: 10px
			border-bottom: 0.5px solid rgba(217, 217, 217, 0.10)
			margin: 5px 7px
			&__text
<<<<<<< HEAD
				@include mixins.h7
				line-height: 160%
=======
				line-height: 160%
				@include mixins.h7
>>>>>>> develop
				@include mixins.semi-bold

		.info-text
			margin-bottom: 8px

#striga
	width: 93%
	color: #fff
	font-size: 14px
	padding: 0 6px
	height: 24px
	min-width: 200px
//	letter-spacing: 1px
	text-align: left
	white-space: nowrap
	overflow: hidden
	text-transform: uppercase
	//position: relative
	//display: inline-block

.icon-cards
	margin-bottom: -2px
	display: inline-flex
	align-items: center
	vertical-align: middle

.info-text
	display: flex
	align-items: center
	gap: 8px
.expiryDate

	font-family: Poppins, sans-serif !important
	//letter-spacing: 2px
	//fontUrl: 'https://fonts.googleapis.com/css2?family=Poppins:ital,wght@0,100;0,200;0,300;0,400;0,500;0,600;0,700;0,800;0,900;1,100;1,200;1,300;1,400;1,500;1,600;1,700;1,800;1,900&display=swap'
.icon-user-octagon, .icon-expiry-date, .icon-change-pin, .icon-cards
	display: inline-flex
	align-items: center
	font-size: 18px

.text-content
	display: inline-block
	font-family: Poppins, sans-serif !important

#expiryDate
	display: flex
	align-items: center

#cvv, #expiryDate
	width: 93%
	padding: 0 6px
	height: 24px
	min-width: 200px

.icon-change-pin
	margin-right: 8px

.additional-info.no-border
<<<<<<< HEAD
	@include mixins.h7
	line-height: 160%
	@include mixins.semi-bold
=======
	line-height: 160%
>>>>>>> develop
	border-bottom: none
	color: rgba(255, 255, 255, 0.8)
	text-align: start
	padding: 0 24px
	@include mixins.h7
	@include mixins.semi-bold

	//margin-top: 16px

	.highlight
		color: #FF7E31
		@include mixins.extra-bold
</style>
