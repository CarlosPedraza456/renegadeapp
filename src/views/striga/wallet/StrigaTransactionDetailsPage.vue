<template>
	<base-transaction-details-page :date="date" :time="time" :transaction="transaction"></base-transaction-details-page>
</template>

<script lang="ts" setup>
import { ref } from 'vue'
import { onIonViewWillEnter, useIonRouter } from '@ionic/vue'
import BaseTransactionDetailsPage from '@/views/base/wallet/BaseTransactionDetailsPage.vue'
import { useStriga } from '@/stores/striga.store'
import { storeToRefs } from 'pinia'

const strigaStore = useStriga()
const { selectedTransaction: transaction } = storeToRefs(strigaStore)
const date = ref('')
const time = ref('')
const router = useIonRouter()

onIonViewWillEnter(async () => {
	if (!transaction.value) return router.push({ name: 'crypto' })
	const formatedDate = new Intl.DateTimeFormat('en-US', { month: 'long', day: 'numeric', year: 'numeric' }).format(
		new Date(transaction.value.timestamp)
	)
	const formatedTime = new Intl.DateTimeFormat('en-US', { hour: 'numeric', minute: 'numeric', hour12: true })
		.format(new Date(transaction.value.timestamp))
		.toLowerCase()

	date.value = formatedDate
	time.value = formatedTime
})
</script>
