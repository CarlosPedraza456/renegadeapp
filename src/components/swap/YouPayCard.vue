<template>
	<base-card class="you-pay-card">
		<div class="you-pay-card__icons">
			<div class="you-pay-card__token-icon">
				<img v-if="asset?.live?.image?.small" :alt="asset?.tokenSymbol" :src="asset?.live?.image?.small" />
			</div>
			<div class="you-pay-card__network-icon">
				<img v-if="chain?.thumbnail" :alt="chain.name" :src="chain?.thumbnail" />
			</div>
		</div>

		<section class="you-pay-card__amount">
			<input
				v-model="amount"
				class="you-pay-card__amount--input invisible-input"
				inputmode="decimal"
				pattern="[0-9]*"
				placeholder="0.00"
				type="number"
				@input="(event) => handleInput(event?.target?.value)" />
			<p class="h9">{{ $n(fiatAmount || 0, user.currency?.toLocaleLowerCase()) }}</p>
		</section>

		<section class="you-pay-card__max">
			<div class="you-pay-card__max--button" @click="setMaxAmount">MAX</div>
			<p class="you-pay-card__max--amount">/{{ asset?.balance }}</p>
		</section>
	</base-card>
</template>

<script lang="ts" setup>
import BaseCard from '@/components/cards/BaseCard.vue'
import { Asset } from '@/models/web3/Asset'
import { Chain } from '@/models/web3/Chain'
import { ref, watch } from 'vue'
import { computedAsync } from '@vueuse/core'
import { convertCurrency } from '@/composables/money.utils'
import { CurrencyFixer } from '@/models/currencyRates/currencyFixer.enum'
import { parseUnits } from 'viem'
import { useUserStore } from '@/stores/user.store'
import logger from '@/config/loggers'

const userStore = useUserStore()
const { user } = userStore

// refs & variables
const amount = ref<number | null>(null)

// props & emits
const props = defineProps({
	asset: {
		type: Object as () => Asset | null,
		required: false,
		default: null,
	},
	chain: {
		type: Object as () => Chain | null,
		required: false,
		default: null,
	},
})

const emit = defineEmits(['update:amount'])

const fiatAmount = computedAsync(async () => {
	return await convertCurrency({
		amount: parseFloat(props.asset?.tokenPrice || '0') * amount.value,
		from: CurrencyFixer.USD,
		to: user.currency,
	})
})

function setMaxAmount() {
	if (props.asset?.balance == null) return
	const balance = parseFloat(props.asset.balance)
	amount.value = parseFloat(
		balance.toLocaleString('en-US', {
			minimumFractionDigits: 0,
			maximumFractionDigits: 16,
		})
	)
	emit('update:amount', amount.value)
}

function handleInput(value: string) {
	try {
		const inputValue = parseUnits(value || '0', 18)
		const balanceValue = parseUnits(props.asset?.balance || '0', 18)

		if (inputValue > balanceValue) amount.value = parseFloat(props.asset?.balance || '0')
		else amount.value = parseFloat(value || '0')

		// Emit the updated amount
		emit('update:amount', amount.value)
	} catch (error) {
		logger.error('Error handling input:', error)
		amount.value = 0
		emit('update:amount', amount.value)
	}
}

watch(amount, (newValue) => {
	handleInput(newValue?.toString() || '0')
})
</script>

<style lang="sass" scoped>
@use "/src/sass/abstracts/mixins" as mixins
@use "/src/sass/abstracts/variables" as variables


.you-pay-card
<<<<<<< HEAD
	@include mixins.flex-center
=======
>>>>>>> develop
	gap: 8px
	width: 100%
	@include mixins.flex-center

	&__icons
		position: relative
		padding-right: 2px


	&__token-icon
		width: 20px
		height: 20px
		border-radius: 20px
		background: variables.$background-card

		& img
			border-radius: 100%


	&__network-icon
		position: absolute
		top: 11px
		left: 8px
		width: 14px
		height: 14px
		border-radius: 14px
		background: variables.$background-card

		& img
			border-radius: 100%


	&__amount
<<<<<<< HEAD
		@include mixins.flex-center
=======
>>>>>>> develop
		flex-direction: column
		width: 100%
		align-items: flex-start
		@include mixins.flex-center

		&--input
<<<<<<< HEAD
			@include mixins.h7
			@include mixins.semi-bold
			color: variables.$white-less-white

	&__max
		@include mixins.flex-center
=======
			color: variables.$white-less-white
			@include mixins.h7
			@include mixins.semi-bold

	&__max
>>>>>>> develop
		gap: 2px
		flex-direction: column
		width: 100%
		align-items: flex-end
		@include mixins.flex-center

		&--button
<<<<<<< HEAD
			@include mixins.h9
			@include mixins.extra-bold
=======
>>>>>>> develop
			padding: 4px 8px
			border-radius: 20px
			background: variables.$purple-3
			cursor: pointer
			user-select: none
			transition: scale 0.1s ease-in-out
			@include mixins.h9
			@include mixins.extra-bold

			&:hover
				scale: 1.05
			&:active
				scale: 0.98

		&--amount
<<<<<<< HEAD
			@include mixins.h9
			color: variables.$grey-4
=======
			color: variables.$grey-4
			@include mixins.h9
>>>>>>> develop
</style>
