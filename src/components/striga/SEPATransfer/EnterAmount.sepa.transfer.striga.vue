<template>
	<div class="enter-amount">
		<div class="amount">
			<money3
				ref="inputRef"
				class="amount__input"
				v-model.number="rawValue"
				v-bind="{
					masked: false,
					prefix: '€',
					suffix: '',
					thousands: ',',
					decimal: '.',
					precision: 2,
					disableNegative: true,
					disabled: false,
					min: null,
					max: null,
					allowBlank: false,
					minimumNumberOfCharacters: 0,
					shouldRound: true,
					focusOnRight: true,
				}"></money3>
		</div>

		<div class="enter-amount__bottom_part">
			<div class="bottom_part__from">
				<div class="bottom_part__from__block">
					<p class="bottom_part__from__text">From:</p>
					<TruncateText class="bottom_part__from__account" :max-width="100">
						{{ eurAccount?.accountId }}
					</TruncateText>
				</div>

				<p class="bottom_part__amount">{{ eurBalance }}</p>
			</div>

			<primary-button :disabled="!isEnoughMoney" @click="onClickSubmit">
				{{ $t('strigaTransferSEPA.actions.continue') }}
			</primary-button>
		</div>
	</div>
</template>

<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { useStriga } from '@/stores/striga.store'
import { storeToRefs } from 'pinia'
import TruncateText from '@/components/general/TruncateText.vue'
import PrimaryButton from '@/components/buttons/PrimaryButton.vue'
import { Money3 } from 'v-money3'

interface IEmits {
	(name: 'transfer-amount', value: string): void
}

const emits = defineEmits<IEmits>()

const inputRef = ref<HTMLInputElement | null>(null)
const rawValue = ref<number>(0)

const strigaStore = useStriga()
const { eurAccount, eurBalance } = storeToRefs(strigaStore)

const MAX_AMOUNT = 999_999.99

const isEnoughMoney = computed(() => {
	if (!eurAccount.value) return false

	const {
		availableBalance: { hFiatEquivalentBalance },
	} = eurAccount.value

	const amount = parseInt(hFiatEquivalentBalance, 10)

	const numberValue = Math.min(rawValue.value, MAX_AMOUNT)

	return amount >= numberValue && numberValue > 1
})

const onClickSubmit = () => {
	console.log(Number(rawValue.value).toFixed(2).replace('.', ''))

	emits('transfer-amount', Number(rawValue.value).toFixed(2).replace('.', ''))
}

onMounted(async () => {
	if (inputRef.value && inputRef.value?.$el) inputRef.value?.$el.focus()

	await strigaStore.loadWallet()
	await strigaStore.loadAccountEur()
})
</script>

<style lang="sass" scoped>
.enter-amount
	display: flex
	flex-direction: column
	justify-content: space-between
	height: calc(100vh - var(--tabs-height) - var(--header-height))


	&__bottom_part
		display: flex
		flex-direction: column
		gap: 18px

.bottom_part
	&__amount
		color: var(--Purple-1, #AB8FE9) !important
		text-align: center !important
		font-family: Satoshi, sans-serif !important
		font-size: 14px !important
		font-style: normal !important
		font-weight: 500 !important
		line-height: 160% !important

	&__from
		display: flex
		flex-direction: row
		align-items: center
		border-radius: 8px
		justify-content: space-between
		border: 0.5px solid var(--Card-strokes, rgba(183, 159, 250, 0.28))
		background: var(--card-background, rgba(0, 133, 255, 0.17))
		backdrop-filter: blur(5px)
		padding: 13px 16px 13px 8px

		&__block
			display: flex
			gap: 6px
			align-items: center

		&__text
			color: var(--Purple-1, #AB8FE9) !important
			text-align: center !important
			font-family: Satoshi, sans-serif !important
			font-size: 14px !important
			font-style: normal !important
			font-weight: 400 !important
			line-height: normal !important

		&__account
			color: var(--new-white-less-white, #F0ECEC)
			font-family: Satoshi, sans-serif
			font-size: 14px
			font-style: normal
			font-weight: 700
			line-height: normal

.amount
	display: flex
	align-items: center
	justify-content: center
	margin-top: 50px

	&__input
		background: none
		border: none
		width: 100%
		box-sizing: border-box
		text-align: center
		min-width: 50px
		max-width: 300px
		color: var(--new-white-less-white, #F0ECEC) !important
		font-family: Satoshi, sans-serif !important
		font-size: 48px !important
		font-style: normal !important
		font-weight: 400 !important
		line-height: 160% !important

		&:focus
			outline: none
</style>
