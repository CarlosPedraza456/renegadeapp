<template>
	<mobile-adapter-layout>
		<template #header>
			<rng-header :can-go-back="true">
				<template v-slot:left>
					<p class="extra-bold">{{ $t('cards.orderPhysical.header') }}</p>
				</template>
				<!--				<template v-slot:right>-->
				<!--					<native-settings></native-settings>-->
				<!--				</template>-->
			</rng-header>
		</template>
		<article class="order-card">
			<FullScreenLoader v-model="isLoading" />

			<div class="order-card__card">
				<transition name="transactions" mode="out-in">
					<div class="card__showcase" :key="currentSelected.type">
						<img class="card__showcase__img" :src="currentSelected.img" />
						<img src="/src/assets/images/card-elipsis.svg" class="ellipse" />
					</div>
				</transition>

				<div class="card__content">
					<div class="card__content_price__wrapper">
						<p class="card__content_price">{{ currentSelected.price }}</p>
						<p class="card__content_popular">(Popular)</p>
					</div>
					<p class="card__content_title">{{ currentSelected.title }}</p>
				</div>

				<SwitcherStriga class="card__switcher" v-model="selectedCard" :options="itemsSwitch" />

				<transition name="transactions" mode="out-in">
					<div class="card__details" :key="currentSelected.type">
						<img class="card__details__badge" :src="currentSelected.badge" />

						<div class="card__detail" v-for="item in currentSelected.details" :key="item.title">
							<div class="card__detail__icon">
								<img src="/src/assets/images/selected.svg" />
							</div>

							<div class="card__detail__right">
								<p class="card__detail__right__title">{{ item.title }}</p>
								<p class="card__detail__right__description">{{ item.description }}</p>
							</div>
						</div>

						<primary-button @click="onSelectCard">
							{{ $t('cards.orderPhysical.button') }}
						</primary-button>
					</div>
				</transition>
			</div>
		</article>
	</mobile-adapter-layout>
</template>

<script setup lang="ts">
import RngHeader from '@/components/RngHeader.vue'
import PrimaryButton from '@/components/buttons/PrimaryButton.vue'
import { onIonViewDidEnter, useIonRouter } from '@ionic/vue'
import { computed, ref } from 'vue'
import MobileAdapterLayout from '@/layouts/MobileAdapterLayout.vue'
import SwitcherStriga from '@/components/striga/crypto/WrapperBuySellCrypto/Switcher.striga.vue'

import { ZyptoCardTypeEnum } from '@/models/zypto/ZyptoCardType.enum'
import { useI18n } from 'vue-i18n'
import { useCardHolderStore } from '@/stores/cardHolder.store'
import { AxiosError, isAxiosError } from 'axios'
import FullScreenLoader from '@/components/general/FullScreenLoader.vue'
import { fetchKycStatus } from '@/api/zypto/ZyptoCardHolder'
import { useLocalStorage } from '@vueuse/core'
import { resolveBadgeeUrl, resolveImageUrl } from '@/composables/imageUtils'
import { useLDFlag } from 'launchdarkly-vue-client-sdk'

const router = useIonRouter()

interface ICardDetail {
	title: string
	description: string
}

interface IOrderCard {
	price: string
	img: string
	badge: string
	title: string
	type: ZyptoCardTypeEnum
	typePretty: string
	details: ICardDetail[]
}

const isLoading = ref<boolean>(false)

const selectedCard = ref<ZyptoCardTypeEnum>(ZyptoCardTypeEnum.METAL)

const zyptoPaymentCardType = useLocalStorage('zyptoPaymentCardType', '')
const zyptoUserExists = ref<boolean>(false)

const cardHolderStore = useCardHolderStore()

const { t } = useI18n()
const isStrigaAvailable = useLDFlag('zyptoPlasticCard')

const cards = computed<Record<ZyptoCardTypeEnum, IOrderCard>>(() => ({
	[ZyptoCardTypeEnum.METAL]: {
		type: ZyptoCardTypeEnum.METAL,
		typePretty: 'Metal',
		price: t('cards.orderPhysical.cardDetails.METAL.price'),
		img: resolveImageUrl('metal-card.svg'),
		badge: resolveBadgeeUrl('MetalCard.svg'),
		title: t('cards.orderPhysical.cardDetails.METAL.title'),
		details: [
			{
				title: t('cards.orderPhysical.cardDetails.METAL.details.exclusiveCard.title'),
				description: t('cards.orderPhysical.cardDetails.METAL.details.exclusiveCard.description'),
			},
			{
				title: t('cards.orderPhysical.cardDetails.METAL.details.topUpWithCrypto.title'),
				description: t('cards.orderPhysical.cardDetails.METAL.details.topUpWithCrypto.description'),
			},
			{
				title: t('cards.orderPhysical.cardDetails.METAL.details.spendingLimit.title'),
				description: t('cards.orderPhysical.cardDetails.METAL.details.spendingLimit.description'),
			},
			{
				title: t('cards.orderPhysical.cardDetails.METAL.details.annualCharge.title'),
				description: t('cards.orderPhysical.cardDetails.METAL.details.annualCharge.description'),
			},
		],
	},
	[ZyptoCardTypeEnum.PLASTIC]: {
		type: ZyptoCardTypeEnum.PLASTIC,
		typePretty: 'Plastic',
		price: t('cards.orderPhysical.cardDetails.PLASTIC.price'),
		img: resolveImageUrl('plastic-card.svg'),
		badge: resolveBadgeeUrl('PlasticCard.svg'),
		title: t('cards.orderPhysical.cardDetails.METAL.title'),
		details: [
			{
				title: t('cards.orderPhysical.cardDetails.PLASTIC.details.exclusiveCard.title'),
				description: t('cards.orderPhysical.cardDetails.PLASTIC.details.exclusiveCard.description'),
			},
			{
				title: t('cards.orderPhysical.cardDetails.PLASTIC.details.topUpWithCrypto.title'),
				description: t('cards.orderPhysical.cardDetails.PLASTIC.details.topUpWithCrypto.description'),
			},
			{
				title: t('cards.orderPhysical.cardDetails.PLASTIC.details.spendingLimit.title'),
				description: t('cards.orderPhysical.cardDetails.PLASTIC.details.spendingLimit.description'),
			},
			{
				title: t('cards.orderPhysical.cardDetails.PLASTIC.details.annualCharge.title'),
				description: t('cards.orderPhysical.cardDetails.PLASTIC.details.annualCharge.description'),
			},
		],
	},
}))

const itemsSwitch = computed<Array<{ key: string; title: string }>>(() => {
	const items = [
		{
			key: ZyptoCardTypeEnum.METAL,
			title: cards.value[ZyptoCardTypeEnum.METAL].typePretty,
		},
	]

	if (isStrigaAvailable.value)
		items.push({
			key: ZyptoCardTypeEnum.PLASTIC,
			title: cards.value[ZyptoCardTypeEnum.PLASTIC].typePretty,
		})

	return items
})

const currentSelected = computed<IOrderCard>(() => cards.value[selectedCard.value])

const onSelectCard = () => {
	zyptoPaymentCardType.value = selectedCard.value

	router.push('/tabs/connect')
}
const zyptoPendingMessages = [
	'Your documents have been received and are currently under review. Please check back in the next 48 hours to apply.',
	'Your request has been successfully sent. This area will update automatically once results are available.',
	'',
]

async function getKycStatus() {
	const [cardHolder, zyptoKyc] = await Promise.all([cardHolderStore.getCardHolder, fetchKycStatus()])
	const { innerKycStatus } = cardHolder
	const { success, data } = zyptoKyc
	if (success || (innerKycStatus === 'send_to_zypto' && success)) return 'verified'
	else if (innerKycStatus === 'awaiting' || (innerKycStatus === 'send_to_zypto' && !success && zyptoPendingMessages.includes(data)))
		return 'pending'
	else if (
		innerKycStatus === 'rejected' ||
		(innerKycStatus === 'send_to_zypto' && !success && data !== zyptoPendingMessages.includes(data))
	)
		return 'rejected'
	else return 'pending'
}

onIonViewDidEnter(async () => {
	isLoading.value = true
	try {
		await Promise.all([cardHolderStore.getCardHolderDetails, cardHolderStore.getCardHolder])

		const status = await getKycStatus()
		zyptoUserExists.value = true

		if (status !== 'verified') return router.push('/tabs/cards/order/signup')
	} catch (e) {
		// TODO: migrate to ky errors
		if (isAxiosError(e)) {
			const errorAxios = e as AxiosError

			if (errorAxios.response?.data?.message === 'ZYPTO_NOT_EXIST') router.push('/tabs/cards/order/signup')
		}
		console.warn(e)
		return
	} finally {
		isLoading.value = false
	}
})
</script>

<style scoped lang="sass">
@use "/src/sass/abstracts/mixins" as mixins
@use "/src/sass/abstracts/variables" as variables
.header__icon
	font-size: 20px


.order-card
	height: calc(100dvh - var(--tabs-height) - var(--header-height))
	padding: 0 24px


	&__card
		display: flex
		flex-direction: column
		align-items: center
:deep(.switcher-background)
	background: rgba(0, 133, 255, 0.35) !important

.card__switcher :deep(button)
	font-size: 10px !important
	font-style: normal !important
	font-weight: 700 !important

.card__switcher :deep(.active)
	color: #F0ECEC !important

.card
	&__switcher
		width: 152px
		height: 26px
		margin-top: 8px
		background-color: rgba(0, 133, 255, 0.17) !important

		& .switcher-background
			background: rgba(0, 133, 255, 0.35) !important


	&__detail
		display: flex
		align-items: flex-start
		gap: 8px
		padding: 0 16px


		&__icon
			margin-top: 7px
			height: 28px
			min-width: 28px
			border-radius: 8888px
			background: rgba(0, 133, 255, 0.25)
			display: flex
			justify-content: center
			align-items: center

		&__right
			display: flex
			flex-direction: column
			gap: 4px

			&__title
<<<<<<< HEAD
				@include mixins.h7()
				@include mixins.extra-bold()
=======
>>>>>>> develop
				color: #F0ECEC
				line-height: normal
				@include mixins.h7()
				@include mixins.extra-bold()

			&__description
<<<<<<< HEAD
				@include mixins.h9()
				@include mixins.semi-bold()
=======
>>>>>>> develop
				color: #C9C9C9
				font-size: 11px !important
				line-height: normal
				@include mixins.h9()
				@include mixins.semi-bold()

	&__details
		margin-top: 24px
		width: 100%
		border-radius: 8px
		border: 1px solid var(--Card-strokes, rgba(183, 159, 250, 0.28))
		background: var(--card-background, rgba(0, 133, 255, 0.17))
		padding: 16px 8px
		display: flex
		align-items: start
		position: relative
		flex-direction: column
		gap: 25px
		margin-bottom: 24px

		&__badge
			position: absolute
			top: -30px
			right: 0



	&__showcase
		position: relative
		width: 100%
		max-width: 350px
		min-height: 171px
		margin-bottom: 17px
		padding: 0 13px
		&__img
			width: 100%
			height: 205px


	&__content
		display: flex
		justify-content: center
		flex-direction: column
		gap: 10px

		&_title
<<<<<<< HEAD
			@include mixins.h7()
			@include mixins.semi-bold()
=======
>>>>>>> develop
			color: #AB8FE9
			@include mixins.h7()
			@include mixins.semi-bold()

		&_price
<<<<<<< HEAD
			@include mixins.h3()
			@include mixins.semi-bold()
=======
>>>>>>> develop
			color: #F0ECEC
			@include mixins.h3()
			@include mixins.semi-bold()

			&__wrapper
				display: flex
				justify-content: center
				gap: 8px
				align-items: flex-end
		&_popular
<<<<<<< HEAD
			@include mixins.h8()
			@include mixins.semi-bold()
=======
>>>>>>> develop
			color: #FC9F33
			@include mixins.h8()
			@include mixins.semi-bold()

.ellipse
	position: absolute
	right: 5%
</style>
