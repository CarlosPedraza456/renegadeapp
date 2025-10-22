import { defineStore } from 'pinia'
import { Card } from '@/models/commons/cards/Card'
import { computed, ComputedRef, Ref, ref } from 'vue'
import { CardTransaction } from '@/models/commons/cards/CardTransaction'
import { FiatProviders } from '@/models/commons/FiatProviders.enum'

export const useCardsStore = defineStore('cards', () => {
	const cards: Ref<Card[]> = ref([])
	const selectedCardIndex: Ref<number> = ref(0)
	const selectedTransaction = ref<CardTransaction | null>(null)
	const isOpenAddCardModal = ref(false)

	const selectedCard: ComputedRef<Card> | undefined = computed(() => cards.value[selectedCardIndex.value])

	const zyptoCards: ComputedRef<Card[]> = computed(() => cards.value.filter((card) => card.provider === FiatProviders.ZYPTO))
	const strigaCards: ComputedRef<Card[]> = computed(() => cards.value.filter((card) => card.provider === FiatProviders.STRIGA))

	const getCardIndex = (selectedCardIndex) => cards.value.findIndex((card) => card.id === selectedCardIndex)

	// !IMPORTANT: YOU NEED TO UPDATE THIS FUNCTION IF YOU MODIFY THE PINIA STATE
	//  https://pinia.vuejs.org/core-concepts/state.html#Resetting-the-state
	function $reset() {
		cards.value = []
		selectedCardIndex.value = 0
		selectedTransaction.value = null
	}

	const triggerAddCardModal = () => {
		isOpenAddCardModal.value = !isOpenAddCardModal.value
	}
	const closeAddCardModal = () => {
		isOpenAddCardModal.value = false
	}

	return {
		cards,
		selectedCardIndex,
		selectedTransaction,
		selectedCard,
		zyptoCards,
		strigaCards,
		isOpenAddCardModal,
		getCardIndex,
		$reset,
		triggerAddCardModal,
		closeAddCardModal,
	}
})
