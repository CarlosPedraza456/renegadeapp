<template>
	<default-page-layout>
		<template #header>
			<rng-header :can-go-back="true">
				<template v-slot:left>
					<p class="extra-bold">{{ $t('tabs.cards') }}</p>
				</template>

				<template v-slot:right>
					<span @click="cardsStore.triggerAddCardModal()" class="icon-add-new-card cards__header__icon" style="font-size: 25px">
					</span>
				</template>
			</rng-header>
		</template>

		<article class="card">
			<article class="card__info">
				<swiper-container
					ref="slider"
					:space-between="16"
					centered-slides
					class="card__showcase"
					slides-per-view="1.2"
					@swiperslidechange="({ detail }) => emit('update:selectedCard', detail[0].realIndex)">
					<swiper-slide v-for="card of cards.isLoading.value ? placeholders : cards.state.value" :key="card.id">
						<card-showcase :balance="card?.balance" :card="card" />
					</swiper-slide>
				</swiper-container>

				<slot name="notification" />
				<section v-if="wallets === true && Capacitor.isNativePlatform() === true">
					<img
						@click="goToWalletInstructions"
						v-if="Capacitor.getPlatform() === 'ios'"
						class="card__showcase__wallets"
						src="/src/assets/images/appleWallet.svg" />
					<img v-else @click="goToWalletInstructions" class="card__showcase__wallets" src="/src/assets/images/google pay.svg" />
				</section>
				<section class="card__options" v-if="!hideOptions">
					<rounded-button
						v-for="button of actions"
						:key="button.id"
						:icon="button.icon"
						:is-loading="cards?.isLoading?.value"
						:label="button.label"
						:popup-text-i18n="getPopupText(button?.popup)"
						:class="{ inactive: isInactiveOption(button.inactive) }"
						@click="!button.inactive && button.action()" />
				</section>

				<section class="card__new" v-else>
					<p class="h7 extra-bold">{{ $t('striga.messages.cardUnavailable') }}</p>
					<primary-button @click="router.push('/tabs/cards/select')">
						{{ $t('striga.messages.newCard') }}
					</primary-button>
				</section>

				<card-selector
					class="card__selector"
					:cards="cards"
					@update:selected-card="(index) => emit('update:selectedCard', index)" />
			</article>

			<section class="card__transactions">
				<transition name="transactions" mode="out-in">
					<transactions-card
						:key="selectedCardIndex"
						:are-transactions-loading="areTransactionsLoading"
						:is-loading="cards?.isLoading?.value"
						:limit="15"
						:transactions="selectedCard?.transactions"
						@select:transaction="openTransactionDetails">
						<template #header-right>
							<a :class="{ 'blue-placeholder': areTransactionsLoading }" class="transactions-card__header--cta h7 extra-bold">
								<span
									@click="emit('navigate:transactionHistory')"
									style="color: #0085ff"
									v-if="!areTransactionsLoading && Object.values(selectedCard?.transactions || {}).flat().length > 5">
									{{ $t('commons.seeAll') }}
								</span>
							</a>
						</template>
					</transactions-card>
				</transition>
			</section>
		</article>

		<slot name="modals"></slot>
	</default-page-layout>
</template>

<script lang="ts" setup>
import CardShowcase from '@/views/CardShowcase.vue'
import RngHeader from '@/components/RngHeader.vue'
import RoundedButton from '@/components/buttons/RoundedButton.vue'
import TransactionsCard from '@/components/cards/TransactionsCard.vue'
import DefaultPageLayout from '@/layouts/DefaultPageLayout.vue'
import { Card } from '@/models/commons/cards/Card'
import { ActionButton } from '@/models/commons/cards/ActionButton'
import { AsyncState } from '@/models/commons/AsyncState'
import { CardTransaction } from '@/models/commons/cards/CardTransaction'
import { useCardsStore } from '@/stores/cards.store'
import { useIonRouter } from '@ionic/vue'

import CardSelector from '@/views/cards/base/cards/CardSelector.vue'
import PrimaryButton from '@/components/buttons/PrimaryButton.vue'
import { CardStatus } from '@/models/commons/cards/CardStatus.enum'
import { Capacitor } from '@capacitor/core'
import { ref, watch } from 'vue'
const cardsStore = useCardsStore()

const router = useIonRouter()
const slider = ref<any>(null)
const placeholders = [{}, {}, {}, {}]

const emit = defineEmits(['select:transaction', 'update:selectedCard', 'navigate:transactionHistory'])

const props = defineProps({
	cards: {
		default: null,
		type: Object as () => AsyncState<Card[]>,
	},
	selectedCard: {
		default: null,
		type: Object as () => Card,
	},
	selectedCardIndex: {
		default: 0,
		type: Number,
	},
	areTransactionsLoading: {
		default: true,
		type: Boolean,
	},
	actions: {
		type: Object as () => ActionButton[],
	},
	hideOptions: {
		default: false,
		type: Boolean,
	},
	status: {
		required: false,
		type: Object as () => CardStatus,
	},
	blockType: {
		required: false,
		type: Object as () => CardBlockType,
	},
	issuerCardStatus: {
		required: false,
		type: String,
	},
	wallets: {
		required: false,
		default: false,
		type: Boolean,
	},
})

watch(
	() => props.selectedCardIndex,
	(newVal) => {
		slider.value?.swiper?.slideTo(newVal)
	}
)

const isInactiveOption = (inactive: boolean) => {
	if (props.cards.isLoading.value) return false

	return inactive
}
const getPopupText = (text: string) => {
	if (props.cards.isLoading.value) return ''

	return text
}

function openTransactionDetails(transaction: CardTransaction) {
	emit('select:transaction', transaction)
	cardsStore.selectedTransaction = transaction
	router.push(`/tabs/cards/transactions/info/${transaction.id}`)
}
function goToWalletInstructions() {
	router.push('/tabs/cards/web3-virtual/google-apple-wallet-instructions')
}
</script>

<style lang="sass" scoped>
@use "/src/sass/abstracts/mixins" as mixins
@use "/src/sass/abstracts/variables" as variables
@use "../../../../sass/base/placeholders"

.inactive
	opacity: 0.2
.tools
	display: flex
	justify-content: space-between

.header__icon
	font-size: 20px


.card
	display: flex
	justify-content: center
	align-items: center
	flex-direction: column
	gap: 16px
	//padding: var(--screen-padding)


	&__info
<<<<<<< HEAD
		@include mixins.flex-center
=======
>>>>>>> develop
		flex-direction: column
		gap: 16px
		width: 100%
		@include mixins.flex-center

	&__showcase
		width: 100%
		height: 100%
		padding: 0	!important
		margin: 0 !important
		//padding: 0 16px

		&--placeholder
			width: calc(100vw - (32px * 2))
			height: auto
			aspect-ratio: 1.861/1

	&__options
		display: flex
		justify-content: space-evenly
		width: 100%

	&__transactions
		width: 100%
		padding: var(--screen-padding)



.card__new
	p
		color: #F3C930
		margin-bottom: 12px
		display: flex
		justify-content: center

@include mixins.small
	.card
		&__showcase
			max-width: 100vw

		&__selector
			display: none

@include mixins.medium-huge
	$desktop-gap: 48px

	.card
		display: grid
		gap: $desktop-gap
		grid-template-columns: minmax(350px, 0.5fr) 1fr
		align-items: start

		&__showcase
			width: calc(100% + ($desktop-gap * 2))
			margin-left: -$desktop-gap
			mask-image: linear-gradient(to right, transparent 0%, black 5% 95%, transparent 100%)

		&__info
			position: sticky
			top: var(--header-height)


/* vue transitions */
.transactions-enter-active, .transactions-leave-active
	transition: all 0.4s

.transactions-enter-from
	opacity: 0
	scale: 0.97
	transform: translateY(0.7rem) /* Equivalent to -translate-y-2 */

.transactions-enter-to
	opacity: 1
	transform: translateY(0)

.transactions-leave-from
	opacity: 1
	transform: translateY(0)

.transactions-leave-to
	opacity: 0
	scale: 0.97
	transform: translateY(0.7rem) /* Equivalent to -translate-y-2 */
</style>
