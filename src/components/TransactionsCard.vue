<template>
	<base-card ref="card" :is-loading="!transaction?.name" class="transaction-card" @click="emit('select:transaction', transaction)">
		<section class="transaction-card__token">
			<div
				v-if="transaction?.img === null"
				:class="{ placeholder: !transaction.img && transaction.img !== null }"
				class="transaction-card__token--icon">
				<span class="icon-default-token transaction-card__token--default-icon"></span>
			</div>
			<div v-else :class="{ placeholder: !transaction?.img }" class="transaction-card__token--icon">
				<img v-if="transaction?.img" :src="transaction?.img" />
			</div>

			<div class="transaction-card__token--symbol">
				<text-clamp
					:autoResize="true"
					:class="{ placeholder: !transaction?.name }"
					class="extra-bold text"
					:text="transaction?.name"
					:max-lines="1" />

				<div :class="{ placeholder: !transaction?.type }" class="transaction-card__token--status">
					<span v-if="transaction?.description" class="h8 semi-bold text">
						{{ $t(transaction.description) }}
					</span>
					<span
						v-if="transaction?.type"
						class="transaction-card__token--status__icon"
						:class="TX_RECEIVED.includes(transaction?.type) ? 'icon-receive' : 'icon-send'"></span>
				</div>
			</div>
		</section>

		<section class="transaction-card__balance">
			<text-clamp
				v-if="transaction?.amount"
				:autoResize="true"
				:class="{ placeholder: !transaction?.amount }"
				class="extra-bold text"
				:text="`${TX_RECEIVED.includes(transaction?.type) ? '+' : '-'}${transaction?.amount}`"
				:max-lines="1" />

			<p :class="{ placeholder: !transaction?.date }" class="h8 semi-bold text text__time">{{ formattedDate }}</p>
		</section>
	</base-card>
</template>

<script lang="ts" setup>
import BaseCard from '@/components/cards/BaseCard.vue'
import { onMounted, ref, computed } from 'vue'
import { Web3Transaction } from '@/models/web3/Web3Transaction'
import { TX_RECEIVED } from '@/constants/transaction-types'
import moment from 'moment'

const card = ref<HTMLElement | null>(null)

const emit = defineEmits(['select:transaction'])
const props = defineProps({
	transaction: Object as () => Web3Transaction,
})

// function navigateToDetails() {
// 	router.push(`/tabs/vault/transactions/details/${props?.transaction?.blockchain}/${props?.transaction?.hash}`)
// }
const formattedDate = computed(() => {
	if (props.transaction?.timestamp) return moment(props.transaction?.timestamp).format('YYYY-MM-DD - HH:mm')

	return ''
})

onMounted(() => {})
</script>

<style lang="sass" scoped>
@use "../sass/abstracts/mixins" as mixins
@use "../sass/abstracts/variables" as variables

$spacing-left: 40px

.transaction-card
    box-sizing: border-box
    display: flex
    justify-content: space-between
    gap: 8px
    padding: 13px 24px 13px 16px

    &__token
        position: relative
        z-index: 1
<<<<<<< HEAD
        @include mixins.flex-center
        gap: 8px

        &--icon
            @include mixins.flex-center
=======
        gap: 8px
        @include mixins.flex-center

        &--icon
>>>>>>> develop
            width: 38px
            height: 38px
            border-radius: 100%
            background: #022F5F
            z-index: 1
            flex: 0 0 38px
<<<<<<< HEAD
=======
            @include mixins.flex-center
>>>>>>> develop

            & img
                width: 24px
                height: 24px

        &--default-icon
            @include mixins.h6

        &--status
            display: flex
            gap: 4px
            align-items: center

            &__icon
                font-size: 10.1px

        &--symbol
            display: flex
            flex-direction: column
            gap: 1px

            & p.placeholder
                width: 80px

            & p.h8.placeholder
                width: 40px

    &__balance
        //display: flex
        //flex-direction: column
        //justify-content: center
        //align-items: flex-end
        //gap: 1px

        width: 115px
        text-align: end
        align-content: center
        //width: 100%

.text
    line-height: 130%
    &__time
        text-wrap: nowrap
        line-height: 160%

@include mixins.large-huge
    .transaction-card
        padding: 32px 24px
        gap: 16px

        &__token

            &--icon
                width: 64px
                height: 64px
                flex: 0 0 64px
            &--default-icon
                @include mixins.h3

@media (max-width: 370px)
    .transaction-card__token--symbol
        width: 100px
</style>
