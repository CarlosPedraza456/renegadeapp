<template>
	<div class="transaction" @click="goSingleTransaction">
			<div :class="{ placeholder: !time }" class="transaction__left__icon">
				<template v-if="memo">
					<img :src="icon" />
				</template>
			</div>

		<div class="transaction__left__description">
			<text-clamp
				:autoResize="true"
				:class="{ placeholder: !time }"
				class="transaction__left__memo"
				:text="memo"
				:max-lines="1" />

			<p :class="{ placeholder: !time }" class="transaction__left__time">
				<template v-if="time">
					{{ time }}
					<template v-if="amountLeft"> | {{ amountLeft }} </template>
				</template>
			</p>
		</div>


		<div v-if="amountTransaction" class="transaction__right">
			<p class="transaction__right__amount">{{ amountTransaction }}</p>
			<p class="transaction__right__operation-name">{{ operationName }}</p>
		</div>
	</div>
</template>

<script lang="ts" setup>
import { ITransactionStriga } from '@/models/striga'
import { toRef } from 'vue'
import { useIonRouter } from '@ionic/vue'
import { useStrigaTransaction } from '@/composables/striga'

interface IProps {
	transaction: ITransactionStriga | null
}

const props = defineProps<IProps>()

const { memo, time, icon, operationName, amountTransaction, amountLeft } = useStrigaTransaction(toRef(props, 'transaction'))

const router = useIonRouter()

const goSingleTransaction = () => {
	router.push(`/tabs/striga/transaction?transactionId=${props.transaction.id}&timestamp=${props.transaction?.timestamp}`)
}
</script>

<style lang="sass" scoped>
.transaction
	display: grid
	justify-content: space-between
	align-items: center
	padding: 12px 0
	grid-template-columns: 32px minmax(0, 1fr) auto
	gap: 16px
	width: 100%
	max-width: 100%


	&__right
		display: flex
		flex-direction: column
		row-gap: 2px
		align-items: flex-end
		min-width: 100%

		&__amount
			color: var(--White, var(--new-white-less-white, #F0ECEC)) !important
			text-align: right !important
			font-family: Satoshi, sans-serif !important
			font-size: 14px !important
			font-style: normal !important
			font-weight: 700 !important
			line-height: 18px !important

		&__operation-name
			color: var(--Grey-4, #C9C9C9) !important
			text-align: right !important
			font-family: Satoshi, sans-serif !important
			font-size: 12px !important
			font-style: normal !important
			font-weight: 400 !important
			line-height: 15px !important

	&__left
		display: flex
		align-items: center
		gap: 16px

		&__description
			display: flex
			flex-direction: column
			row-gap: 2px

		&__memo
			color: #FFF !important
			font-family: Satoshi, sans-serif !important
			font-size: 14px !important
			font-style: normal !important
			font-weight: 700 !important
			line-height: 18px !important
			flex: 1 1 auto
			max-width: 100%
			min-width: 0


		&__time
			color: var(--Grey-4, #C9C9C9) !important
			font-family: Satoshi, sans-serif !important
			font-size: 12px !important
			font-style: normal !important
			font-weight: 400 !important
			line-height: 15px !important
			white-space: nowrap !important

		&__icon
			display: flex
			justify-content: center
			align-items: center
			width: 32px
			height: 32px
			background-color: #3F3166
			border-radius: 999px
</style>
