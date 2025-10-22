<template>
	<article class="my-transactions">
		<div class="my-transactions__title-container">
			<span class="h7 extra-bold">{{ $t('wallet.transactions.assetDetaill') }}</span>
			<span
				v-if="transactions?.length > 3"
				@click="emit('select:see-all')"
				class="h7 extra-bold my-transactions__title-container--link"
				>{{ $t('wallet.transactions.seeAll') }}</span
			>
		</div>
		<div class="my-transactions__wrapper" :class="{ placeholders: transactions.length == 0 }" :style="{ height: height + 30 + 'px' }">
			<section v-if="transactions" ref="cards" class="my-transactions__cards">
				<transactions-card
					@select:transaction="emit('select:transaction', $event)"
					v-for="transaction of isLoading ? placeholders : transactions"
					:key="transaction.hash"
					:transaction="transaction"
					class="my-transactions__cards--card" />
			</section>
			<section v-if="transactions?.length == 0">
				<EmptyBoxCard :message="$t('noTransactions')"></EmptyBoxCard>
			</section>
		</div>
	</article>
</template>

<script lang="ts" setup>
import TransactionsCard from '@/components/TransactionsCard.vue'
import { ref } from 'vue'
import { useElementSize } from '@vueuse/core'
import EmptyBoxCard from '@/components/cards/EmptyBoxCard.vue'

const cards = ref(null)

const { height } = useElementSize(cards)

const emit = defineEmits(['select:transaction', 'select:see-all'])
defineProps({
	transactions: { required: true },
	isLoading: { required: false, default: false, type: Boolean },
})

const placeholders = ref([{}, {}, {}, {}, {}, {}])

// todo: change this
// function handleClick() {
// 	router.push(
// 		`/tabs/vault/transactions/${walletStore?.selectedAsset?.blockchain}/${walletStore?.selectedAsset?.contractAddress || walletStore?.selectedAsset?.tokenType}`
// 	)
// }
</script>

<style lang="sass" scoped>
@use "../sass/abstracts/mixins" as mixins
@use "../sass/abstracts/variables" as variables

$spacing-left: 40px

.asset-card
    position: relative
    box-sizing: border-box
    display: flex
    flex-direction: column
    gap: 8px
    padding: 16px
<<<<<<< HEAD
    position: relative
=======
>>>>>>> develop

    &__info
        display: flex
        justify-content: space-between

    &__token
        position: relative
        z-index: 1
<<<<<<< HEAD
        @include mixins.flex-center
        gap: 16px

        &--icon
            @include mixins.flex-center
=======
        gap: 16px
        @include mixins.flex-center

        &--icon
>>>>>>> develop
            width: 38px
            min-width: 38px
            height: 38px
            min-height: 38px
            border-radius: 100%
            padding: 8px
            background: #022F5F
            z-index: 1
<<<<<<< HEAD
=======
            @include mixins.flex-center
>>>>>>> develop

            & img
                border-radius: 100%

            & .icon-default-token
                font-size: 22px
                color: variables.$grey-4

        &--symbol
            display: flex
            flex-direction: column
            gap: 1px

            & p.placeholder
                width: 80px

            & p.h8.placeholder
                width: 40px

    &__balance
        display: flex
        flex-direction: column
        justify-content: center
        align-items: flex-end
        gap: 1px

    &__separator
        position: relative
        z-index: 1
        margin-left: $spacing-left
        height: 1px
        width: auto
        background: #B79FFA29

    &__live
        position: relative
        z-index: 1
        margin-left: $spacing-left
        display: flex
        justify-content: space-between
        align-items: center

    &__chart
        user-select: none
        pointer-events: none
        position: absolute
        bottom: 0
        left: 0
        right: 0
        width: 100%
        height: 100%


@include mixins.medium-huge
    .asset-card
        user-select: none
        padding: 32px 32px 48px
        gap: 16px

        &__token

            &--icon
                width: 64px
                height: 64px
                aspect-ratio: 1/1
                padding: 16px

                & .icon-default-token
                    font-size: 32px
                    color: variables.$grey-4

        &__separator
            margin-top: 32px
</style>