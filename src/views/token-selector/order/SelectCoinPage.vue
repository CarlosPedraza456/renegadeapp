<script lang="ts" setup>
import { getAvailableCurrencies } from '@/api/zypto/ZyptoCardHolder'
import { computed, onBeforeMount, ref, watch } from 'vue'
import { Blockchain, CurrencyDetailsExtended, GetAccountBalanceReply } from '@ankr.com/ankr.js'
import { useTokensStore } from '@/stores/tokens.store'
import { useBlockchainsStore } from '@/stores/blockchains.store'
import { onIonViewWillEnter, useIonRouter } from '@ionic/vue'
import { useZyptoPaymentStore } from '@/stores/zyptoPayment.store'
import { useDestinationRoutesStore } from '@/stores/destinationRoutes.store'
import { useAccount } from '@wagmi/vue'
import ZyptoSelectNetwork from '@/components/tokens/SelectNetwork/ZyptoSelectNetwork.vue'
import { zyptoAssetAdapter } from '@/adapters/assets/ZyptoAsset.adapter'
import { Asset } from '@/models/web3/Asset'
import BaseTokenSelectorPage from '@/views/base/wallet/BaseTokenSelectorPage.vue'
import { Toasts } from '@/composables/Toasts'

const tokensStore = useTokensStore()
const blockchainsStore = useBlockchainsStore()
const zyptoPaymentStore = useZyptoPaymentStore()
const destinationRoutesStore = useDestinationRoutesStore()

const { address } = useAccount()

// todo: add placeholder values
const currencies = ref<CurrencyDetailsExtended[] | any[] | null>([null, null])
const assets = ref<Asset[] | any[] | null>([null, null])
const accountBalance = ref<GetAccountBalanceReply | null>(null)
const router = useIonRouter()

const isLoading = ref<boolean>(false)

onBeforeMount(async () => {
	await onChainChange()

	await getAccountBalance()
	await getCurrencies()
})

const assetWrapper = computed<Asset[] | any[] | null>(() => {
	if (isLoading.value) return [null, null, null]

	return assets.value
})

async function getCurrencies() {
	isLoading.value = true
	try {
		// todo: refactor get zypto currencies to an store to avoid doing the calls twice
		let { data } = await getAvailableCurrencies()
		data = data.filter((value) => value.enabledOnAccount && value.isStable === 1)
		const tokens: any[] = []

		// first get tokens that the user has
		const availableZyptoCurrenciesForHolder = data.filter((value: any) => {
			const matchingHolderAsset = accountBalance.value?.assets.find((holderAsset) => {
				if (
					holderAsset.tokenSymbol.toLowerCase() === value.ticker.toLowerCase() &&
					blockchainsStore.selectedChain.ankrId === holderAsset.blockchain
				)
					return holderAsset
				else if (
					value.ticker.toLowerCase() === 'matic' &&
					holderAsset.tokenSymbol.toLowerCase() === 'pol' &&
					blockchainsStore.selectedChain.ankrId === holderAsset.blockchain
				) {
					holderAsset.tokenSymbol = value.ticker
					return holderAsset
				}
			})

			if (value.blockchain === blockchainsStore.selectedChain.zyptoId && matchingHolderAsset) {
				value.contractAddress = matchingHolderAsset.contractAddress
				return value
			}
		})

		availableZyptoCurrenciesForHolder.map((value: any) => {
			tokens.push(
				tokensStore
					.getTokenFromContractAddress(value.contractAddress, value.ticker, blockchainsStore.selectedChain.ankrId)
					.then((token: any) => {
						if (!token) return
						token.chain = blockchainsStore.selectedChain
						token.zyptoSymbol = value.tokenSymbol || token.symbol
						return token
					})
			)
		})

		const matchedElements = availableZyptoCurrenciesForHolder.map((value: any) => {
			delete value.contractAddress
			return value
		})

		// get other supported tokens
		const otherSupportedTokens = data.filter((value) => !matchedElements.includes(value))

		otherSupportedTokens.map((value) => {
			if (value.blockchain === blockchainsStore.selectedChain.zyptoId)
				tokens.push(
					tokensStore.getTokenFromChain(value.ticker, blockchainsStore.selectedChain.ankrId).then((token: any) => {
						if (!token) return
						token.chain = blockchainsStore.selectedChain
						token.zyptoSymbol = value.tokenSymbol || token.symbol
						return token
					})
				)
		})

		const responses = await Promise.all(tokens)
		currencies.value = responses.filter((value) => !!value)

		assets.value = await Promise.all(
			currencies.value.map(async (currency, index) => {
				return {
					...(await zyptoAssetAdapter(currency, accountBalance.value)),
					index,
				}
			})
		)
	} finally {
		isLoading.value = false
	}
}

async function onChainChange() {
	blockchainsStore.$onAction((context) => {
		if (context.name === 'changeChain') context.after(() => getAccountBalance())
	})
}

async function getAccountBalance() {
	if (!address.value) return

	return (accountBalance.value = await tokensStore.provider.getAccountBalance({
		blockchain: blockchainsStore.selectedChain.ankrId as Blockchain,
		walletAddress: address.value,
	}))
}

onIonViewWillEnter(() => {
	if (!destinationRoutesStore.selectToken) {
		destinationRoutesStore.selectToken = '/tabs/cards/all'
		router.replace('/tabs/cards/all')
	}
})

async function selectToken(asset: Asset) {
	if (!assetWrapper.value) return

	const index = asset?.index

	if (index === -1) return

	const token = currencies.value?.[index]

	if (!token) return
	if (Number(asset.balance) === 0)
		return Toasts.invokeErrorToast({ message: 'Your token balance is insufficient for selection. Please recharge your wallet.' })

	zyptoPaymentStore.selectedTokenToPay = token
	const destination = destinationRoutesStore.selectToken
	destinationRoutesStore.selectToken = null
	router.push(destination)
}

watch(
	() => blockchainsStore.selectedChain,
	async () => {
		await getCurrencies()
	},
	{
		deep: true,
	}
)
</script>

<template>
	<base-token-selector-page :assets="assetWrapper" @select:asset="selectToken">
		<template #select-network>
			<ZyptoSelectNetwork @network-changed="getCurrencies" />
		</template>
	</base-token-selector-page>
</template>

<style lang="sass" scoped>
@use "/src/sass/abstracts/mixins" as mixins
@use "/src/sass/abstracts/variables" as variables

.coin-selector
	display: flex
	flex-direction: column
	width: 100%

	&__header
		width: 100%
		display: flex
		align-items: center
		justify-content: space-between
		gap: 8px

	&__list
		display: flex
		flex-direction: column
		gap: 8px
		padding-left: 24px
		padding-right: 24px

@include mixins.medium-huge
	.coin-selector

		&__list
			margin-left: 40px
			margin-right: 40px
</style>
