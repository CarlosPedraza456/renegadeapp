<template>
	<div class="movement-info" @click="pushToTransactionInfo">
		<movement-info-icon :icon="getTransactionTypeIcon(transaction?.type as TransactionType)" :is-loading="isPlaceholderEnabled" />
		<div class="movement-info__info">
			<div :class="{ placeholder: isPlaceholderEnabled }" class="movement-info__info--title h7 extra-bold">
				<template v-if="!isPlaceholderEnabled">{{ transaction?.description }}</template>
			</div>

			<div :class="{ placeholder: isPlaceholderEnabled }" class="movement-info__info--content h8">
				<template v-if="!isPlaceholderEnabled">{{ transaction?.time || transaction?.date }}</template>
			</div>
		</div>
		<div class="movement-info__status">
			<div :class="{ placeholder: isPlaceholderEnabled }" class="movement-info__status--amount h7 extra-bold">
				<template v-if="!isPlaceholderEnabled">
					{{ formatAmount }}
				</template>
			</div>
			<div :class="{ placeholder: isPlaceholderEnabled }" class="movement-info__status--info h8">
				<template v-if="!isPlaceholderEnabled">
					{{
						isReward
							? $n(transaction?.processing_amount, transaction.currency?.toLowerCase() || 'eur')
							: $t(`transactions.status.${transaction?.type}`)
					}}
				</template>
			</div>
		</div>
	</div>
</template>

<script lang="ts" setup>
import MovementInfoIcon from '@/components/general/MovementInfoIcon.vue'
import { TransactionType } from '@/models/commons/cards/TransactionType.enum'
import { CardTransaction } from '@/models/commons/cards/CardTransaction'
import { getTransactionTypeIcon } from '@/composables/transactionUtils'
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'

const emit = defineEmits(['select:transaction'])
const props = defineProps({
	isLoading: {
		default: false,
		type: Boolean,
		required: true,
	},
	transaction: {
		required: true,
		type: Object as () => CardTransaction,
	},
	isReward: {
		required: false,
		default: false,
		type: Boolean,
	},
})

const { n } = useI18n()

const isPlaceholderEnabled = computed((oldValue) => props.isLoading && !props.transaction?.id)

const amount = computed<string>(() => {
	if (props.isReward && props.transaction?.rewards) return parseFloat(props.transaction?.rewards)

	if (props.transaction?.processing_amount) return parseFloat(props.transaction?.processing_amount)

	return 0
})

const formatAmount = computed(() => {
	if (props.isReward) return `${n(amount.value)} RNG`

	return n(amount.value, { style: 'currency', currency: props.transaction?.currency || 'EUR' })
})

async function pushToTransactionInfo() {
	if (!props.isLoading) emit('select:transaction', props.transaction)
}
</script>

<script lang="ts">
export default {
	name: 'movement-info',
}
</script>

<style lang="sass" scoped>
<<<<<<< HEAD
@use "src/sass/abstracts/mixins" as mixins
@use "src/sass/abstracts/variables" as variables
@use "../../sass/base/placeholders"
=======
@use "/src/sass/abstracts/mixins" as mixins
@use "/src/sass/abstracts/variables" as variables
@use "/src/sass/base/placeholders" as placeholders
>>>>>>> develop

.movement-info
	display: flex
	align-items: center
	flex-direction: row
	gap: 16px
	padding: 12px 0
	border-bottom: 0.5px solid rgba(255, 255, 255, 0.2)
	user-select: none

	&:not(.placeholder)
		cursor: pointer

	&__info
		display: flex
		flex-direction: column
		width: 100%
		gap: 2px
		flex: 1 1 auto
		max-width: 100%
		min-width: 0

		&--title
			line-break: anywhere
			white-space: nowrap
			overflow: hidden
			text-overflow: ellipsis
			max-width: 100%
			line-height: 110%

			&.placeholder
				height: 14px
				width: 90px

		&--content
			color: variables.$grey-4

			&.placeholder
				height: 12px
				width: 40px

	&__status
		display: flex
		flex-direction: column
		width: fit-content
		align-items: flex-end
		gap: 2px

		&--amount
			width: max-content

			&.placeholder
				height: 14px
				width: 50px

		&--info
			width: max-content
			color: variables.$grey-4

			&.placeholder
				height: 12px
				width: 40px

@include mixins.medium-huge
	.movement-info
		padding: 24px 0
</style>
