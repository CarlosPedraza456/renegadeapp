<template>
	<striga-transaction-adaptor :key="transaction" :transaction="transaction" :transactions="transactions"></striga-transaction-adaptor>
</template>

<script setup lang="ts">
import { useIonRouter } from '@ionic/vue'
import { computed, onMounted, reactive, ref } from 'vue'
import { useRoute } from 'vue-router'
import { ITransactionStriga } from '@/models/striga'
import { StrigaWalletGateway } from '@/api/striga'
import { useStriga } from '@/stores/striga.store'
import { storeToRefs } from 'pinia'
import { useCheckHome } from '@/composables/useCheckHome'
import StrigaTransactionAdaptor from '@/components/one-transaction/striga/striga-transaction-adaptor.vue'

interface IState {
	isLoadingFullPage: boolean
}

const state = reactive<IState>({
	isLoadingFullPage: true,
})

const transaction = ref<ITransactionStriga | null>(null)
const transactions = ref<ITransactionStriga[]>([])

const route = useRoute()
const router = useIonRouter()

const strigaStore = useStriga()
const { eurAccount } = storeToRefs(strigaStore)

const { loadDataGuard } = useCheckHome()

const transactionId = computed<string | null>(() => route.query.transactionId as string | null)
const accountId = computed<string | null>(() => route.query.accountId as string | null)
const timestamp = computed<string | null>(() => route.query.timestamp as string | null)

onMounted(async () => {
	state.isLoadingFullPage = true

	try {
		await loadDataGuard()

		if (!transactionId.value) router.push('/tabs/striga/transactions')

		await strigaStore.load()
		await strigaStore.loadWallet()
		await strigaStore.loadAccountEur()

		if (!eurAccount.value) router.push('/tabs/striga/transactions')

		let { transactions: transactionsResponse } = await StrigaWalletGateway.getTransactionId({
			transactionId: transactionId.value as string,
			accountId: accountId.value || (eurAccount.value?.accountId as string),
		})

		if (timestamp.value) transactionsResponse = transactionsResponse.filter((transaction) => timestamp.value === transaction.timestamp)

		transactionsResponse = transactionsResponse.sort((a, b) => {
			const aIsAuth = a?.txType?.includes('CARD_AUTHORIZATION') ? 0 : 1
			const bIsAuth = b?.txType?.includes('CARD_AUTHORIZATION') ? 0 : 1
			return aIsAuth - bIsAuth
		})

		const [transactionResponse] = transactionsResponse

		if (!transactionResponse) router.push('/tabs/striga/transactions')

		transaction.value = transactionResponse
		transactions.value = transactionsResponse
	} finally {
		state.isLoadingFullPage = false
	}
})

onMounted(async () => {})
</script>

<style lang="sass" scoped>
@use "/src/sass/abstracts/mixins" as mixins
@use "/src/sass/abstracts/variables" as variables

.details
	&__title
		color: #FFF !important
		font-family: Satoshi, sans-serif !important
		font-size: 14px !important
		font-style: normal !important
		font-weight: 700 !important
		line-height: 18px !important
		margin-bottom: 4px

	&__items
		display: flex
		flex-direction: column

	&__item
		display: flex
		justify-content: space-between
		align-items: center
		border-top: solid 1px rgba(255, 255, 255, 0.2)
		height: 44px

		&__title
			color: var(--Grey-4, #C9C9C9) !important
			font-family: Satoshi, sans-serif !important
			font-size: 12px !important
			font-style: normal !important
			font-weight: 400 !important
			line-height: 15px !important

		&__info
			display: flex
			gap: 6px
			flex-wrap: nowrap
			align-items: center

			&__text
				color: var(--White, var(--new-white-less-white, #F0ECEC)) !important
				font-family: Satoshi, sans-serif !important
				font-size: 12px !important
				font-style: normal !important
				font-weight: 400 !important
				line-height: normal !important

.general_info
	&__status
		display: flex
		flex-direction: column
		row-gap: 4px
		align-items: center

	&__amount
		display: flex
		flex-direction: column
		row-gap: 2px
		align-items: flex-end

		&__title
			color: var(--White, var(--new-white-less-white, #F0ECEC)) !important
			text-align: right !important
			font-family: Satoshi, sans-serif !important
			font-size: 18px !important
			font-style: normal !important
			font-weight: 700 !important
			line-height: 18px !important


	&__from
		display: flex
		flex-direction: column
		row-gap: 2px

		&__name
			color: var(--White, var(--new-white-less-white, #F0ECEC)) !important
			font-family: Satoshi, sans-serif !important
			font-size: 14px !important
			font-style: normal !important
			font-weight: 700 !important
			line-height: 18px !important

		&_time
			color: var(--Grey-4, #C9C9C9) !important
			font-family: Satoshi, sans-serif !important
			font-size: 12px !important
			font-style: normal !important
			font-weight: 400 !important
			line-height: 15px !important


.transaction
	display: flex
	flex-direction: column
	justify-content: flex-start
	padding: 0 9px 48px
	width: 100%
	height: calc(100dvh - var(--tabs-height) - var(--header-height))
	gap: 16px 17px

	&__details
		border-radius: 8px
		background: #1C103F
		padding: 24px 16px
		display: flex
		flex-direction: column
		row-gap: 16px

		&__icon
			display: flex
			justify-content: center
			align-items: center
			width: 32px
			height: 32px
			background-color: #3F3166
			border-radius: 999px

		&_general_info
			padding: 24px
			display: flex
			justify-content: space-between
			align-items: center

		&__details
			padding: 16px 17px

		&__block
			border-radius: 8px
			border: 0.5px solid var(--Card-strokes, rgba(183, 159, 250, 0.28))
			background: var(--card-background, rgba(0, 133, 255, 0.17))
			backdrop-filter: blur(5px)

	&__memo
		margin: 0 72px
		color: var(--White, var(--new-white-less-white, #F0ECEC)) !important
		text-align: center !important
		font-family: Satoshi, sans-serif !important
		font-size: 18px !important
		font-style: normal !important
		font-weight: 500 !important
		line-height: normal !important

	&__loader
		display: flex
		flex-direction: column
		justify-content: center
		align-items: center
		height: 100%

		&__icon
			width: 68px
			height: 68px
</style>
