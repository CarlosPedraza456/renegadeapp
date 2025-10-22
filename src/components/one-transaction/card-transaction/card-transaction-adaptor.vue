<template>
	<one-transaction :transaction="universalTransaction"></one-transaction>
</template>

<script setup lang="ts">
import OneTransaction from '@/components/one-transaction/one-transaction.vue'
import { toRef } from 'vue'
import { CardTransaction } from '@/models/commons/cards/CardTransaction'
import { cardTransactionAdaptor } from '@/components/one-transaction/card-transaction/card-transaction-adaptor'

interface IProps {
	transaction?: CardTransaction | null
}

const props = withDefaults(defineProps<IProps>(), {
	transaction: null
})

const universalTransaction = cardTransactionAdaptor(toRef(props, 'transaction'))
</script>
