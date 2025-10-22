<script lang="ts" setup>
import { onMounted, ref } from 'vue'
import BaseTransactionHistoryPage from '@/views/cards/base/cards/BaseTransactionHistoryPage.vue'
import { useCardsStore } from '@/stores/cards.store'
import { storeToRefs } from 'pinia'
import { useIonRouter } from '@ionic/vue'
import { getZyptoCardTransactionHistory } from '@/adapters/cards/ZyptoCard.adapter'
import ZyptoTransactionReport from '@/views/cards/base/cards/ZyptoTransactionReport.vue'

const cardsStore = useCardsStore()
const { selectedCard } = storeToRefs(cardsStore)

const router = useIonRouter()

const isLoading = ref(false)

onMounted(async () => {
	isLoading.value = true
	if (!selectedCard.value) return router.push({ name: 'cards' })

	if (!Object.keys(selectedCard.value.transactions).length)
		selectedCard.value.transactions = await getZyptoCardTransactionHistory(selectedCard.value)
	isLoading.value = false
})
</script>
<template>
	<base-transaction-history-page :are-transactions-loading="isLoading" :selected-card="selectedCard">
		<template #report="{ close, isOpen }">
			<zypto-transaction-report :is-open="isOpen" @close="close"> </zypto-transaction-report>
		</template>
	</base-transaction-history-page>
</template>
