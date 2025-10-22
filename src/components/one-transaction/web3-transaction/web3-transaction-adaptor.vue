<template>
	<one-transaction :transaction="universalTransaction"></one-transaction>
</template>

<script setup lang="ts">
import OneTransaction from '@/components/one-transaction/one-transaction.vue'
import { toRef } from 'vue'
import { web3TransactionAdaptor } from '@/components/one-transaction/web3-transaction/web3-transaction-adaptor'
import { Web3Transaction } from '@/models/web3/Web3Transaction'

interface IProps {
	transaction?: Web3Transaction | null
}

const props = withDefaults(defineProps<IProps>(), {
	transaction: null,
})

const universalTransaction = web3TransactionAdaptor(toRef(props, 'transaction'))
</script>
