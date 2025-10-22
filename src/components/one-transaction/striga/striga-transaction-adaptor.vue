<template>
	<one-transaction :transaction="universalTransaction"></one-transaction>
</template>

<script setup lang="ts">
import OneTransaction from '@/components/one-transaction/one-transaction.vue'
import { ITransactionStriga } from '@/models/striga'
import { toRef } from 'vue'
import { strigaTransactionAdaptor } from '@/components/one-transaction/striga/striga-transaction-adaptor'

interface IProps {
	transaction?: ITransactionStriga | null
	transactions?: ITransactionStriga[]
}

const props = withDefaults(defineProps<IProps>(), {
	transaction: null,
})

const universalTransaction = strigaTransactionAdaptor(toRef(props, 'transaction'), toRef(props, 'transactions'))
</script>
