<template>
	<article class="my-transactions">
		<span class="h7 extra-bold">{{ $t('wallet.transactions.title') }}</span>
		<div class="my-transactions__wrapper" :style="{ height: height + 30 + 'px' }">
			<section v-if="transactions.length == 0">
				<EmptyBoxCard :message="$t('noTransactions')"></EmptyBoxCard>
			</section>

			<section ref="cards" class="my-transactions__cards" v-auto-animate>
				<transactions-card
					v-for="transaction of transactions"
					:key="transaction.hash"
					:transaction="transaction"
					@select:transaction="selectTransaction"
					class="my-transactions__cards--card" />
			</section>
		</div>
	</article>
</template>

<script lang="ts" setup>
import TransactionsCard from '@/components/TransactionsCard.vue'
import { ref } from 'vue'
import { useElementSize } from '@vueuse/core'
import EmptyBoxCard from './cards/EmptyBoxCard.vue'
import { Web3Transaction } from '@/models/web3/Web3Transaction'
import { useIonRouter } from '@ionic/vue'

const cards = ref(null)
const { height } = useElementSize(cards)

defineProps({
	transactions: {
		required: true,
	},
})

const router = useIonRouter()

const selectTransaction = (transaction: Web3Transaction) => {
	router.push(`/tabs/vault/transactions/details/${transaction?.blockchain}/${transaction?.hash}`)
}
</script>

<style lang="sass" scoped>
@use "../sass/abstracts/mixins" as mixins
@use "../sass/abstracts/variables" as variables

.my-transactions
    display: flex
    flex-direction: column
    gap: 8px

    &__cards
        display: flex
        flex-direction: column
        gap: 16px

@include mixins.large-huge
    .my-transactions
        gap: 16px
        &__wrapper
            position: relative
            overflow-x: auto
            overflow-y: hidden
            margin: 0 calc(0px - var(--screen-sides-padding))
            mask-image: linear-gradient(90deg, rgba(0, 0, 0, 0) 0%, rgba(0, 0, 0, 1) 5%, rgba(0, 0, 0, 1) 95%, rgba(0, 0, 0, 0) 100%)

        &__cards
            position: absolute
            flex-direction: row
            padding: 0 var(--screen-sides-padding)

            &--card
                width: 380px
                height: 136px
</style>
