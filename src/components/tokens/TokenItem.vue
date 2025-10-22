<template>
	<section class="token-item" :class="{ disabled: disabled }">
		<div class="token-item__img">
			<img v-if="currency" :alt="`${currency?.symbol} logo`" :src="currency?.thumbnail" />
		</div>
		<div class="token-item__info">
			<span :class="{ placeholder: isLoading }" class="h7 extra-bold">
				<template v-if="!isLoading">
					{{ currency?.name }}
				</template>
			</span>
			<span :class="{ placeholder: isLoading }" class="h7">
				<template v-if="!isLoading">
					{{ currency?.symbol }}
				</template>
			</span>
		</div>
		<div class="token-item__value">
			<span :class="{ placeholder: isLoading }" class="token-item__value--amount h7">
				<template v-if="!isLoading">
					{{ balance?.balance }}
				</template>
			</span>
			<span v-if="balance?.balance" :class="{ placeholder: isLoading }" class="token-item__value--amount h7">
				<template v-if="!isLoading">
					{{ $n(tokenPrice, 'currency') }}
				</template>
			</span>
		</div>
	</section>
</template>

<script lang="ts" setup>
import { CurrencyDetailsExtended } from '@ankr.com/ankr.js'
import { Balance } from '@ankr.com/ankr.js/dist/types'
import { GetCurrentPriceDTO } from '@/models/coinGecko/GetCurrentPriceDTO'
import { useTokensStore } from '@/stores/tokens.store'
import { onBeforeMount, ref } from 'vue'

const props = defineProps({
	currency: {
		type: Object as () => CurrencyDetailsExtended | any,
		required: true,
	},
	balance: {
		type: (Object as () => Balance) || undefined,
		required: false,
		default: undefined,
	},
	disabled: {
		required: false,
		default: false,
		type: Boolean,
	},
})

const tokensStore = useTokensStore()

const isLoading = ref(true)
const singleTokenPrice = ref<GetCurrentPriceDTO | null>(null)
const tokenPrice = ref<number>(0)

onBeforeMount(() => {
	getCurrentTokenPrice()
})

async function getCurrentTokenPrice() {
	if (!props.currency) return (isLoading.value = true)
	isLoading.value = true
	if (!props.balance?.balance) return (isLoading.value = false)

	const response = await tokensStore.getTokenPrice(Number.parseFloat(props.balance?.balance), {
		chain: props.currency?.chain,
		contractAddress: props.balance.contractAddress,
		currency: 'usd',
	})

	singleTokenPrice.value = response.singleTokenPrice
	tokenPrice.value = response.tokenPrice

	isLoading.value = false
	return tokenPrice.value
}
</script>

<script lang="ts">
export default {
	name: 'TokenItem',
}
</script>

<style lang="sass" scoped>
@use "/src/sass/abstracts/mixins" as mixins
@use "/src/sass/abstracts/variables" as variables

.token-item
  width: 100%
  display: flex
  align-items: center
  gap: 8px
  scale: 1
  opacity: 1
  transition: scale ease-out 0.1s, opacity ease-out 0.1s

  &__img
<<<<<<< HEAD
    @include mixins.flex-center
=======
>>>>>>> develop
    min-width: 26px
    min-height: 26px
    border-radius: 100%
    background: variables.$background-card
    border: 1px solid rgba(183, 159, 250, 0.25)
    @include mixins.flex-center

    & img
      width: 14px
      height: 14px

  &__info
    width: 100%
    display: flex
    gap: 4px
    flex-direction: column

  &__value
    display: flex
    width: 100%
    align-items: flex-end
    flex-direction: column
    gap: 4px
    justify-content: flex-end

  &.disabled
    pointer-events: none
    opacity: 0.4

  &:active
    scale: 0.97 0.97
</style>
