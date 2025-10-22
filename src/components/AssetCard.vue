<template>
	<base-card ref="card" :is-loading="!asset?.tokenName" class="asset-card" clickable>
		<div class="asset-card__info">
			<section class="asset-card__token">
				<div :class="{ placeholder: !asset?.tokenSymbol && !asset?.live?.image?.small }" class="asset-card__token--icon">
					<img v-if="asset?.tokenSymbol && asset?.live?.image?.small" :src="asset?.live?.image?.small" />
					<span v-else-if="asset?.tokenSymbol" class="icon-default-token"></span>
				</div>

				<div class="asset-card__token--symbol">
					<p :class="{ placeholder: !asset?.tokenSymbol }" class="h7 extra-bold">{{ asset?.tokenSymbol }}</p>
					<p :class="{ placeholder: !asset?.tokenName }" class="h8">{{ asset?.tokenName }}</p>
				</div>
			</section>

			<section class="asset-card__balance">
				<p :class="{ placeholder: !asset?.balance }" class="h7 extra-bold">{{ asset?.balance }}</p>
				<p :class="{ placeholder: !asset?.balanceFiat || tokenFIATBalance == null }" class="h8">
					<template v-if="asset?.balanceFiat && tokenFIATBalance != null">
						{{ $n(tokenFIATBalance, user.currency?.toLocaleLowerCase()) }}
					</template>
				</p>
			</section>

			<section :style="{ width: `${width}px`, height: `${height * 0.6}px` }" class="asset-card__chart">
				<canvas ref="chart"></canvas>
			</section>
		</div>

		<div class="asset-card__separator"></div>
		<div class="asset-card__live">
			<p :class="{ placeholder: !asset?.tokenSymbol && !asset?.live?.currentPrice?.eur }" class="h8 semi-bold">
				<template v-if="asset?.live?.currentPrice?.eur">
					{{ $n(asset?.live?.currentPrice?.eur || 0, user.currency?.toLocaleLowerCase()) }}
				</template>
			</p>

			<p
				:class="{
					placeholder: !asset?.tokenSymbol && !asset?.live?.priceChangePercentage24h,
					danger: (asset?.live?.priceChangePercentage24h || 0) < 0,
					success: (asset?.live?.priceChangePercentage24h || 0) > 0,
				}"
				class="h8">
				<template v-if="asset?.live?.priceChangePercentage24h">
					{{ priceChangePercentage24h }}
				</template>
			</p>
		</div>
	</base-card>
</template>

<script lang="ts" setup>
import BaseCard from '@/components/cards/BaseCard.vue'
import { Asset } from '@/models/web3/Asset'
import { computed, onMounted, ref } from 'vue'
import { computedAsync, useElementBounding } from '@vueuse/core'
import { generateCardLineGraph } from '@/composables/graphs/CardLineGraph'
import { convertCurrency } from '@/composables/money.utils'
import { CurrencyFixer } from '@/models/currencyRates/currencyFixer.enum'
import { useI18n } from 'vue-i18n'
import { useUserStore } from '@/stores/user.store'

const chart = ref<any | null>(null)
const card = ref<HTMLElement | null>(null)

const { height, width } = useElementBounding(card)
const { n } = useI18n()
const userStore = useUserStore()
const { user } = userStore

const props = defineProps({
	asset: Object as () => Asset,
})

const priceChangePercentage24h = computed(() => {
	const changeRatio = (props.asset?.live?.priceChangePercentage24h || 0) / 100
	const percentage = n(changeRatio, 'percent')
	return (changeRatio > 0 ? '+' : '') + percentage
})

const tokenFIATBalance = computedAsync(async () => {
	const fiatBalance = parseFloat(props.asset?.balanceFiat || '0')

	return await convertCurrency({
		amount: fiatBalance,
		from: props.asset?.fiatCurrency || CurrencyFixer.USD,
		to: user.currency,
	})
}, null)

onMounted(() => {
	if (props.asset?.chart) generateCardLineGraph(chart, props.asset.chart)
})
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
    position: relative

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
