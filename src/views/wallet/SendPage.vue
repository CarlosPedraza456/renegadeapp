<script lang="ts" setup>
import MobileAdapterLayout from '@/layouts/MobileAdapterLayout.vue'
import RngHeader from '@/components/RngHeader.vue'
import DropdownFee from '@/components/wallet/DropdownFee.vue'
import { useWalletStore } from '@/stores/wallet.store'
import { computed, onBeforeMount, ref, watch } from 'vue'
import { onIonViewWillEnter, useIonRouter } from '@ionic/vue'
import { Asset } from '@/models/web3/Asset'
import { useAccount } from '@wagmi/vue'
import PrimaryButton from '@/components/buttons/PrimaryButton.vue'
import { ethers } from 'ethers'
import { useBlockchainsStore } from '@/stores/blockchains.store'
import { estimateFeesPerGas, estimateGas } from '@wagmi/vue/actions'
import { config } from '../../../wagmi.config'
import logger from '@/config/loggers'
import { useI18n } from 'vue-i18n'

interface IState {
	asset: Asset
	to: `0x${string}`
	amount: number
	transactionFee: number
}

const data = ref<any>({})

const { t } = useI18n()

const walletStore = useWalletStore()
const blockchainsStore = useBlockchainsStore()

const { chain, chainId } = useAccount()
const router = useIonRouter()

const transactionFee = ref()
const transactionGasPrice = ref()
const formatTransactionFee = ref()
const feeOptions = ref<{ title: string; time: number; gas: bigint; gasPrice: bigint }[]>([])

watch(
	() => feeOptions.value,
	(newValue) => {
		if (newValue) updateDropdown(newValue[1])
	},
	{ immediate: false }
)

watch(
	() => formatTransactionFee.value,
	() => {
		if (!walletStore.selectedAsset) return
		const maxPermitible = parseFloat(walletStore.selectedAsset?.balance) - parseFloat(formatTransactionFee.value)
		if (walletStore.selectedAsset?.tokenType === 'NATIVE' && data.value && data.value?.amount >= maxPermitible) {
			const amount = parseFloat(walletStore.selectedAsset?.balance) - parseFloat(formatTransactionFee.value)
			data.value.amount = amount
		}
		if (Number(walletStore.selectedAsset?.balance) > Number(formatTransactionFee.value)) {
			data.value.amount = 0
			return sendForm.value?.node?.setErrors(
				{
					amount: [],
				},
				null
			)
		}
	},
	{ immediate: false }
)

watch(
	() => data.value,
	() => {
		if (!walletStore.selectedAsset) return
		const maxPermitible = parseFloat(walletStore.selectedAsset?.balance) - parseFloat(formatTransactionFee.value)
		if (walletStore.selectedAsset?.tokenType === 'NATIVE' && data.value && data.value?.amount >= maxPermitible) {
			if (Number(walletStore.selectedAsset?.balance) < Number(formatTransactionFee.value)) {
				data.value.amount = 0
				return sendForm.value?.node?.setErrors(
					{
						amount: [t('wallet.send.insuficientGasFee')],
					},
					null
				)
			}
			const amount = parseFloat(walletStore.selectedAsset?.balance) - parseFloat(formatTransactionFee.value)
			data.value.amount = amount
		}
	},
	{ immediate: false }
)

const sendForm = ref<{
	validate: () => Promise<void>
	invalid: boolean
	dirty: boolean
	update: (data: any) => Promise<void>
	data: IState
} | null>(null)

onBeforeMount(async () => {
	if (!walletStore.selectedAsset?.tokenSymbol) router.push({ name: 'vault' })
})

onIonViewWillEnter(async () => {
	getGasFee()
})

const isValid = computed(() => {
	return sendForm.value?.node?.context?.state?.valid
})

async function calculateBlockTime() {
	try {
		const provider = new ethers.JsonRpcProvider(blockchainsStore.selectedChain.rpcUrl)
		const blockCount = 10
		let totalBaseGasPriceUsed: bigint = 0n
		const latestBlockNumber = await provider.getBlockNumber()
		const latestBlock = await provider.getBlock(latestBlockNumber)
		const pastBlock = await provider.getBlock(latestBlockNumber - blockCount)

		const baseFees = await estimateFeesPerGas(config, {
			formatUnits: 'ether',
		})

		for (let i = latestBlockNumber; i > latestBlockNumber - blockCount; i--) {
			const block = await provider.getBlock(i)
			if (block) totalBaseGasPriceUsed += block.baseFeePerGas
		}

		const averageBasePrice = totalBaseGasPriceUsed / BigInt(blockCount)
		const feesPerGas = averageBasePrice < baseFees.maxFeePerGas ? baseFees.maxFeePerGas : averageBasePrice

		const averageGasUsed = await estimateGas(config, {
			gasPrice: feesPerGas,
		})

		const timeDiff = latestBlock.timestamp - pastBlock.timestamp
		const blockTime = timeDiff / blockCount

		return {
			blockTime,
			averageGasUsed,
			feesPerGas,
		}
	} catch (error) {
		logger.error('Block time error:', error)
	}
}

function getMaxTransferableAmount() {
	if (!walletStore.selectedAsset) return
	let amount = 0

	if (walletStore.selectedAsset?.tokenType === 'NATIVE' && formatTransactionFee.value) {
		if (Number(walletStore.selectedAsset?.balance) < Number(formatTransactionFee.value))
			return sendForm.value?.node?.setErrors(
				{
					amount: [t('wallet.send.insuficientGasFee')],
				},
				null
			)
		amount = parseFloat(walletStore.selectedAsset?.balance) - parseFloat(formatTransactionFee.value)
	} else amount = parseFloat(walletStore.selectedAsset.balance)

	data.value.amount = amount
}

async function getGasFee() {
	try {
		const {
			blockTime,
			averageGasUsed,
			feesPerGas,
		}: {
			blockTime: number
			averageGasUsed: bigint
			feesPerGas: bigint
		} = await calculateBlockTime()
		feeOptions.value = [
			{
				title: 'Fast',
				time: blockTime / 2,
				gas: averageGasUsed * BigInt(3),
				gasPrice: feesPerGas,
			},
			{
				title: 'Medium',
				time: blockTime,
				gas: averageGasUsed * BigInt(2),
				gasPrice: feesPerGas,
			},
			{
				title: 'Slow',
				time: blockTime * 2,
				gas: averageGasUsed,
				gasPrice: feesPerGas,
			},
		]
	} catch (error) {
		logger.error('error calculating gas fee', error)
	}
}

function reviewDetails() {
	walletStore.depositData = {
		address: data.value.to,
		blockchain: data.value.network,
		sourceUsed: data.value.from,
		coin: walletStore.selectedAsset?.tokenSymbol,
		amount: data.value.amount,
		gas: formatTransactionFee.value,
		gasPrice: transactionGasPrice.value,
		bigIntGas: transactionFee.value,
		symbol: chain?.value?.nativeCurrency.symbol,
		tokenType: walletStore.selectedAsset?.tokenType,
		tokenPrice: walletStore.selectedAsset?.tokenPrice,
		token: {
			decimals: walletStore.selectedAsset?.tokenDecimals,
			address: walletStore.selectedAsset?.contractAddress,
		},
		chainId: chainId,
	}
	router.replace('/tabs/vault/send/review')
}

function updateDropdown(value: any) {
	transactionFee.value = value.gas
	transactionGasPrice.value = value.gasPrice
	formatTransactionFee.value = ethers.formatEther(value.gas * value.gasPrice)
}
</script>

<template>
	<mobile-adapter-layout>
		<template #header>
			<rng-header can-go-back>
				<template #left>
					<p class="extra-bold">
						{{ $t('wallet.send.header', { symbol: walletStore.selectedAsset?.tokenSymbol }) }}
					</p>
				</template>
			</rng-header>
		</template>

		<main class="send">
			<h2 class="extra-bold">{{ $t('wallet.send.header', { symbol: walletStore.selectedAsset?.tokenSymbol }) }}</h2>

			<section class="send__wrapper">
				<FormKit ref="sendForm" v-model="data" class="send__form" type="form" @submit="reviewDetails">
					<!-- Network Info Group -->
					<div class="send__wrapper--group" style="pointer-events: none">
						<FormKit
							:columns="{ container: 8 }"
							readonly
							:value="$t('wallet.send.sendFromValue')"
							:label="$t('wallet.send.from')"
							validation="required|length:0,255"
							name="from"
							type="text" />

						<FormKit
							readonly
							:columns="{ container: 4 }"
							:value="chain?.name"
							:label="$t('wallet.send.network')"
							validation="required|length:0,255"
							class="send__form--input"
							name="network"
							type="text" />
					</div>

					<!-- Address Field -->
					<FormKit
						:label="$t('wallet.send.address')"
						:placeholder="$t('wallet.send.placeholders.address')"
						validation="required|length:0,255"
						name="to"
						type="text" />

					<!-- Amount Field -->
					<FormKit
						:label="$t('wallet.send.amount')"
						:placeholder="$t('wallet.send.placeholders.amount')"
						validation="required"
						input-type="number"
						name="amount"
						type="number">
						<!-- Slot: Addon After -->
						<template #suffix>
							<section class="send__form--after-slot">
								<p class="h7 semi-bold send__form--placeholder">
									{{ walletStore.selectedAsset?.tokenSymbol }}
								</p>
								<p class="h7 semi-bold send__form--max-action" @click="getMaxTransferableAmount()">MAX</p>
							</section>
						</template>

						<!-- Slot: Description -->
						<template #help>
							<span class="h8 semi-bold">{{ $t('wallet.send.amountDescription') }}</span>
							<span class="h8 semi-bold send__form--action">
								{{ walletStore.selectedAsset?.balance }} {{ walletStore.selectedAsset?.tokenSymbol }}
							</span>
						</template>
					</FormKit>
				</FormKit>
				<div class="send__fee">
					<dropdown-fee
						:label="$t('cardHolderForm.adressInfo.country')"
						:options="feeOptions"
						:placeholder="$t('wallet.send.placeholders.transactionFee')"
						required
						@update:value="(value) => updateDropdown(value)" />
				</div>
			</section>
			<section>
				<div class="send__separator"></div>

				<span class="send__fee send__fee--margin">
					<p class="h8 semi-bold">{{ $t('wallet.send.netWorkFee') }}:</p>
					<label class="send__fee--amount">
						<p :class="{ placeholder: !transactionFee }" class="h8 semi-bold">
							{{ formatTransactionFee }}
						</p>
						<p v-if="formatTransactionFee" :class="{ placeholder: !transactionFee }" class="h8 semi-bold">
							{{ blockchainsStore?.selectedChain?.currency }}
						</p>
					</label>
				</span>
				<primary-button
					:disabled="
						!isValid ||
						!transactionFee ||
						Number(data.amount) > Number(walletStore.selectedAsset?.balance) ||
						Number(walletStore.selectedAsset?.balance) < Number(formatTransactionFee)
					"
					@click="reviewDetails">
					{{ $t('wallet.send.withdraw') }}
				</primary-button>
			</section>
		</main>
	</mobile-adapter-layout>
</template>

<style lang="sass" scoped>
@use "/src/sass/abstracts/mixins" as mixins
@use "/src/sass/abstracts/variables" as variables

.send
	height: calc(100dvh - var(--tabs-height) - var(--header-height))
	display: grid
	grid-template-rows: auto 1fr auto
	gap: 16px
	padding: var(--screen-padding)

	&__wrapper
		height: 100%
		overflow: auto
		padding-bottom: 8px


		&--group
			display: grid
			gap: 24px
			grid-template-columns: 2fr 1fr

	&__form

		&--input
			overflow: hidden
			text-overflow: ellipsis
			white-space: nowrap

		&--after-slot
<<<<<<< HEAD
			@include mixins.flex-center
=======
>>>>>>> develop
			gap: 16px
			@include mixins.flex-center

		&--placeholder
			color: variables.$grey-placeholder

		&--action
			color: variables.$orange-renegade

		&--max-action
			padding-right: 0.75rem
			color: variables.$orange-renegade

	&__fee
		display: flex
		justify-content: space-between

		&--amount
			display: flex
			flex-direction: row
			gap: 8px

		&--margin
			margin-bottom: 20px

	&__separator
		z-index: 1
		height: 1px
		width: auto
		background: #D9D9D91A
		margin: 12px 0

@include mixins.medium-huge
	.send
		gap: 32px
</style>
