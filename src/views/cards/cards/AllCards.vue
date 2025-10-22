<template>
	<mobile-adapter-layout>
		<div class="cards__container">
			<div class="cards__header">
				<p class="cards__header__text">{{ $t('allCards.title') }}</p>
				<span @click="cardsStore.triggerAddCardModal()" class="icon-add-new-card cards__header__icon" ref="switcherEl"></span>
			</div>
			<div class="cards__buttons">
				<primary-button
					v-for="type in Object.values(CardType)"
					:key="type"
					class="cards__buttons__button"
					:class="{ cards__buttons__button__active: activeCardType === type }"
					@click="setActive(type)">
					{{ $t(`allCards.${type.toLowerCase()}Tab`) }}
				</primary-button>
			</div>

			<div v-if="!activeCardType && !arrayCards.length" class="cards__container__empty">
				<img class="cards__container__empty__box" src="/src/assets/images/emptybox.svg" />
				<p class="cards__container__empty__text">{{ $t('allCards.cardsBlock.cardBlock.empty.noCards') }}</p>
			</div>

			<div v-else-if="isEmptyListWithBtn" class="cards__container__empty">
				<img class="cards__container__empty__box" src="/src/assets/images/emptybox.svg" />
				<p class="cards__container__empty__text">{{ emptyText }}</p>
				<primary-button @click="goToOrder" class="cards__container__empty__button" :disabled="isOrderButtonDisabled"
					>{{ orderText }}
				</primary-button>
			</div>

			<CardBlock
				v-else
				v-for="(item, index) in arrayCards"
				:key="item.type"
				:title="item.title"
				:on-click="item.onClick"
				:class="{
					cards__buttons__button_last: index === arrayCards.length - 1,
				}"
				:cards="item.cards"
				:count-limit-cards="item.countLimitCards">
			</CardBlock>
			<AddCardModal />
		</div>
	</mobile-adapter-layout>
</template>
<script setup lang="ts">
import MobileAdapterLayout from '@/layouts/MobileAdapterLayout.vue'
import PrimaryButton from '@/components/buttons/PrimaryButton.vue'
import CardBlock from '@/views/cards/cards/CardBlock.vue'
import { ICardBlockItem } from '@/views/cards/cards/CardBlockItem.types'
import { computed, nextTick, ref } from 'vue'
import AddCardModal from '@/components/modals/AddCardModal.vue'
// import { GetCards } from '@/api/striga/FetchStrigaCards'
import { StrigaCard } from '@/api/striga/StrigaCard'
// import { CardStatusStriga } from '@/models/striga'
// import { useStriga } from '@/stores/striga.store'
import { onIonViewDidEnter, useIonRouter } from '@ionic/vue'
import { useUserStore } from '@/stores/user.store'
import { useI18n } from 'vue-i18n'
import { useCardsStore } from '@/stores/cards.store'
import { resolveImageUrl } from '@/composables/imageUtils'
import { driver } from 'driver.js'
import { App } from '@capacitor/app'
import { useStorage } from '@vueuse/core'
import { CardType } from '@/models/commons/cards/CardType.enum'
import { HostedCardsApi } from '@/api/striga/HostedCards.api'
import { Browser } from '@capacitor/browser'
import { useLDFlag } from 'launchdarkly-vue-client-sdk'
import { ZyptoPremiumVirtualGateway } from '@/api/zypto-premium-virtual/zypto-premium-virtual.gateway'

interface ICardBlock {
	title: string
	id: string | number
	countLimitCards: number
	onClick: (card: ICardBlockItem) => void
	cards: Array<ICardBlockItem | null>
	type?: CardType
}

const router = useIonRouter()

const isLoading = ref(true)

const { t, n } = useI18n()

const strigaCards = ref<Array<StrigaCard>>([])
const zyptoCards = ref<Array<ICardBlockItem>>([])

const activeCardType = ref<CardType | null>()

// const strigaStore = useStriga()
const userStore = useUserStore()

const cardsStore = useCardsStore()

const switcherEl = ref<Element | null>(null)
const AddCards = useStorage<boolean>('popOverAddCards', false)

const areStrigaCardsEnabled = useLDFlag('isStrigaCards')
const isZyptoCardAvailable = useLDFlag('isZyptoCardAvailable', false)

const arrayCards = computed<ICardBlockItem[]>(() => {
	const mappedCards = Object.values(allCardsByType.value).filter(({ cards }) => cards?.length)

	return activeCardType.value ? mappedCards.filter((cardGroup) => cardGroup.type === activeCardType.value) : mappedCards
})
const isOrderButtonDisabled = computed(() => {
	if (activeCardType.value === CardType.VIRTUAL) return !userStore.user?.cryptoStriga?.externalWalletId

	return false
})
const isEmptyListWithBtn = computed(() => {
	if (!activeCardType.value) return false

	const activeCards = arrayCards.value.filter((cardGroup) => cardGroup.type === activeCardType.value)[0]

	if (activeCardType.value === CardType.WEB3) return !zyptoCards.value.length

	return activeCardType.value && !activeCards?.cards?.length
})

function invokeTour() {
	nextTick(() => {
		if (!switcherEl.value) return

		const driverObj = driver({})

		const onDeselected = () => {
			if (driverObj) driverObj.destroy()

			AddCards.value = true
		}

		App.addListener('backButton', () => {
			onDeselected()
		})

		switcherEl.value.addEventListener('click', onDeselected)

		driverObj.highlight({
			element: switcherEl.value,
			onDeselected,
			popover: {
				side: 'bottom',
				description: t('allCards.cardsBlock.cardBlock.empty.noCardsMessage'),
				onPopoverRender: (popover) => {
					const infoIconDiv = document.createElement('div')
					infoIconDiv.className = 'icon-info'
					infoIconDiv.setAttribute('style', 'color:#66526E ')

					popover.wrapper.addEventListener('click', onDeselected)

					popover.wrapper.prepend(infoIconDiv)
				},
			},
		})
	})
}

// const virtualStrigaCard = computed<Array<ICardBlock | null>>(() => {
// 	if (isLoading.value) return [null, null]

// 	return strigaCards.value.filter(({ type }) => type === CardType.VIRTUAL).map((strigaCard) => strigaCardAdaptor(strigaCard))
// })

const web3Card = computed<Array<ICardBlock | null>>(() => {
	if (isLoading.value) return [null]

	return zyptoCards.value
})

async function getHostedCardsSessionId() {
	return await HostedCardsApi.getHostedCardSession()
}

const openHostedCards = async () => {
	const sessionId = (await getHostedCardsSessionId()).sessionId
	const userId = userStore.user?.cryptoStriga?.externalUserId

	const baseUrl = import.meta.env.VITE_STRIGA_HOSTED_CARDS_URL
	const applicationId = import.meta.env.VITE_STRIGA_APPLICATION_ID
	const uiSecret = import.meta.env.VITE_STRIGA_UI_SECRET

	await Browser.open({
		url: `${baseUrl}?sessionId=${sessionId}&userId=${userId}&applicationId=${applicationId}&uiSecret=${uiSecret}`,
		presentationStyle: 'popover',
	})
}

const onClickCards: Record<CardType, (card: ICardBlock) => void> = {
	[CardType.VIRTUAL]: (card: ICardBlock) => {
		const isMfaEnabled = userStore.user?.cryptoStriga?.mfa
		if (!areStrigaCardsEnabled.value && card.id === 'hostedVirtualCards' && isMfaEnabled) return openHostedCards()
		if (!areStrigaCardsEnabled.value && card.id === 'hostedVirtualCards' && !isMfaEnabled)
			return router.push({ name: 'strigaHostedCards' })
	},
	[CardType.WEB3]: (card: ICardBlock) => {
		if (!card) return

		router.push(`/tabs/cards?cardId=${card.id}`)
	},
}

const allCardsByType = computed<Record<CardType, ICardBlock>>(() => {
	const isMfaEnabled = userStore.user?.cryptoStriga?.mfa
	return {
		[CardType.VIRTUAL]: {
			title: t('allCards.cardsBlock.virtual.title'),
			countLimitCards: 1,
			onClick: onClickCards[CardType.VIRTUAL],
			cards: userStore.user?.cryptoStriga?.externalWalletId
				? [
						{
							id: 'hostedVirtualCards',
							title: 'Fiat Debit Card',
							subtitle: isMfaEnabled ? 'View virtual card' : 'Set-up virtual card',
							img: resolveImageUrl('cards/card.webp'),
							status: isMfaEnabled ? 'Status: Active' : 'Status: Pending',
							inactive: !isMfaEnabled,
						},
					]
				: [],
			type: CardType.VIRTUAL,
		},
		[CardType.WEB3]: {
			title: t('allCards.cardsBlock.web3.title'),
			countLimitCards: 1,
			onClick: onClickCards[CardType.WEB3],
			cards: isZyptoCardAvailable.value ? web3Card.value : [],
			type: CardType.WEB3,
		},
	}
})

// const strigaCardAdaptor = (card: StrigaCard | null): ICardBlockItem | null => {
// 	if (!card) return null

// 	const { status, linkedAccountCurrency } = card

// 	let statusText = t('allCards.cardsBlock.status')
// 	let subtitle = ''

// 	switch (status) {
// 		case CardStatusStriga.ACTIVE:
// 			if (linkedAccountCurrency) subtitle = `${t('allCards.cardsBlock.linkedTo')} ${linkedAccountCurrency}`
// 			else subtitle = t('allCards.cardsBlock.Unlinked')

// 			statusText += t('allCards.cardsBlock.statusActive')
// 			break
// 		case CardStatusStriga.BLOCKED:
// 			subtitle = t('allCards.cardsBlock.blockedCard')

// 			statusText += t('allCards.cardsBlock.inactive')
// 			break
// 		case CardStatusStriga.CLOSED:
// 			subtitle = t('allCards.cardsBlock.closedCard')

// 			statusText += t('allCards.cardsBlock.inactive')
// 			break
// 		case CardStatusStriga.CREATED:
// 			subtitle = t('allCards.cardsBlock.dispatchedSubtitle')

// 			statusText += t('allCards.cardsBlock.inactive')
// 			break
// 		case CardStatusStriga.DISPATCHED:
// 			subtitle = t('allCards.cardsBlock.dispatchedSubtitle')

// 			statusText += t('allCards.cardsBlock.inactive')
// 			break
// 		case CardStatusStriga.EXPIRED:
// 			subtitle = t('allCards.cardsBlock.expiredCard')

// 			statusText += t('allCards.cardsBlock.inactive')
// 			break
// 	}

// 	return {
// 		title: 'Debit Card',
// 		img: resolveImageUrl('debit-striga-card.svg'),
// 		subtitle,
// 		status: statusText,
// 		inactive: status !== CardStatusStriga.ACTIVE,
// 		id: card.id,
// 	}
// }

const setActive = (cardType: CardType) => {
	if (activeCardType.value === cardType) activeCardType.value = null
	else activeCardType.value = cardType
}

const emptyText = computed(() => {
	switch (activeCardType.value) {
		case 'VIRTUAL':
			return t('allCards.cardsBlock.cardBlock.empty.noVirtual')
		case 'WEB3':
			return t('allCards.cardsBlock.cardBlock.empty.noWeb3Cards')
		default:
			return ''
	}
})

const orderText = computed(() => {
	switch (activeCardType.value) {
		case 'VIRTUAL':
			return t('allCards.cardsBlock.cardBlock.empty.orderVirtual')
		case 'WEB3':
			return t('allCards.cardsBlock.cardBlock.empty.orderWeb3Cards')
		default:
			return ''
	}
})

// const initStrigaCard = async () => {
// 	try {
// 		await strigaStore.loadWallet()

// 		const { cards: cardList } = await GetCards()

// 		strigaCards.value = cardList
// 	} catch (e) {
// 		console.warn(e)
// 	}
// }

const initZyptoVirtualCard = async () => {
	try {
		const user = await userStore.fetchUser()

		if (user?.cardHolderVirtualPremium?.externalLastFourCardNumber) {
			const balance = await ZyptoPremiumVirtualGateway.getCardBalance()

			zyptoCards.value = [
				{
					id: user.cardHolderVirtualPremium.externalCardId,
					img: resolveImageUrl('cards/card.webp'),
					inactive: false,
					status: 'Status: Active',
					subtitle: `Balance: ${n(Number(balance.message), { style: 'currency', currency: 'USD' })}`,
					title: 'Debit Card',
					type: CardType.WEB3,
				},
			]
		}
	} catch (e) {
		console.warn(e)
	}
}

// const goToOrderStrigaCard = async (type: 'PHYSICAL' | 'VIRTUAL') => {
// 	router.push('/tabs/cards/select?cardType=' + type)
// }

const goToOrder = async () => {
	switch (activeCardType.value) {
		case CardType.VIRTUAL:
			openHostedCards()
			break

		case CardType.WEB3:
			router.push({ name: 'orderVirtualWeb3Card' })
			break
		default:
			break
	}
}

const init = async () => {
	try {
		// if (areStrigaCardsEnabled.value) await initStrigaCard()
		await initZyptoVirtualCard()
	} catch (e) {
		console.warn(e)
	} finally {
		if (strigaCards.value.length + zyptoCards.value.length === 0 && !AddCards.value) invokeTour()

		await nextTick(() => {
			isLoading.value = false
		})
	}
}

onIonViewDidEnter(async () => {
	await init()
})
</script>

<style lang="sass" scoped>
@use "/src/sass/abstracts/mixins" as mixins
@use "/src/sass/abstracts/variables" as variables

.cards__container
  display: flex
  flex-direction: column
  width: 100%
  height: calc(100dvh - var(--tabs-height) - var(--header-height))
  padding: 35px 16px 33px

  &__empty
    display: flex
    align-items: center
    justify-content: center
    flex-direction: column
    height: 100%
    gap: 8px

    &__box
      width: 100px
      height: 100px
      background: lightgray 50% / cover no-repeat
      mix-blend-mode: luminosity
      background-color: transparent

    &__text
<<<<<<< HEAD
      @include mixins.h7
      @include mixins.semi-bold
=======
>>>>>>> develop
      text-align: center
      line-height: 160%
      padding: 0 65px
      color: #C9C9C9
      @include mixins.h7
      @include mixins.semi-bold

    &__button
      margin-top: 8px
      width: 220px
      @include mixins.h7


.cards
  &__header
    display: flex
    justify-content: space-between
    align-items: end
    min-height: 25px

    &__text
      color: #F0ECEC
      @include mixins.extra-bold

    &__icon
      font-size: 25px
      cursor: pointer
      transition: opacity 0.2s ease

      &:hover
        opacity: 0.7

  &__buttons
    margin-top: 16px
    display: flex
    justify-content: space-between
    gap: 16px
    margin-bottom: 24px

    &__button
      max-height: 35px
      background: #0085FF40 !important
      color: #F0ECEC
      @include mixins.h7
      @include mixins.extra-bold

      &_last
        padding-bottom: 100px

      &__active
        background: #0085FF80 !important
</style>
