<script lang="ts" setup>
import MobileAdapterLayout from '@/layouts/MobileAdapterLayout.vue'
import BackButton from '@/components/buttons/BackButton.vue'
import { onMounted, reactive, ref } from 'vue'
import { onIonViewDidEnter } from '@ionic/vue'
import { generateFullLineGraph } from '@/composables/graphs/FullLineGraph'
import TimeframeSwitcher from '@/views/wallet/TimeframeSwitcher.vue'
import { useTokensStore } from '@/stores/tokens.store'
import { CHAINS } from '@/constants/Chains'
import { GraphPeriodParam, Timeframe } from '@/models/coinGecko/GraphPeriodParam'
import { Chart, ChartEvent } from 'chart.js/auto'
import PurpleRoundedButton from '@/components/buttons/PurpleRoundedButton.vue'
import SwitcherTab from '@/components/general/switcher.vue'
import { useI18n } from 'vue-i18n'
import AssetNetworkHistory from '@/components/AssetNetworkHistory.vue'
import { Asset } from '@/models/web3/Asset'

const emit = defineEmits(['select:transaction', 'select:send', 'select:receive', 'select:buy', 'select:sell', 'select:see-all'])
const props = defineProps({
	selectedAsset: {
		type: Object as () => Asset,
		required: true,
	},
	transactions: { required: true },
	areTransactionsLoading: { required: false, type: Boolean, default: false },
	canBuy: { default: false, required: false },
	canSell: { default: false, required: false },
})

const tokensStore = useTokensStore()

const { t } = useI18n()

const chartRef = ref<HTMLCanvasElement | null>(null)
const chart = ref<Chart | undefined | null>(null)

const timeframes: Timeframe[] = ['24H', '7D', '1M', '3M', '6M', '1Y']
const selectedTimeframe = ref<Timeframe>('24H')
const hoveredValue = reactive({
	date: new Date(),
	price: 0,
})
const isHovering = ref(false)
const tabs = ref([{ name: t('wallet.asset.price') }, { name: t('wallet.asset.balance') }])
const activeTab = ref(t('wallet.asset.price'))

const selectedGraph = ref<[[number, number]] | null>(null)
const latestGraphCall = ref(null)

const initChart = () => {
	if (chart.value) return
	if (!props.selectedAsset) return

	selectedGraph.value = props.selectedAsset.chart
	chart.value = generateFullLineGraph({ chart: chartRef, data: selectedGraph.value, onHover: hoverEvents })
}

onIonViewDidEnter(() => {
	initChart()
})

onMounted(() => {
	initChart()
})

async function hoverEvents(event: ChartEvent, elements: any, chart: any) {
	if (!elements[0]) return

	const { datasetIndex, index } = elements[0]
	const { datasets, labels } = chart.data

	hoveredValue.date = new Date(labels[index])
	hoveredValue.price = datasets[datasetIndex].data[index]
}

async function updateGraphTimeframe(updatedTimeframe: Timeframe) {
	selectedTimeframe.value = updatedTimeframe

	selectedGraph.value = await tokensStore.getMarketChartRange({
		chain: CHAINS[props.selectedAsset.chainId],
		contractAddress: props.selectedAsset?.contractAddress,
		period: GraphPeriodParam[selectedTimeframe.value],
		abortController: (latestGraphCall.value = new AbortController()),
	})

	chart.value?.destroy()

	chart.value = generateFullLineGraph({ chart: chartRef, data: selectedGraph.value, onHover: hoverEvents })
}
</script>

<template>
	<mobile-adapter-layout>
		<main class="asset">
			<section class="asset__header">
				<div class="asset__header--back">
					<back-button></back-button>
				</div>
				<div class="asset__header--icon">
					<img v-if="selectedAsset?.live" :src="selectedAsset?.live?.image?.small" class="asset__header--icon" />
					<span v-else class="icon-default-token"></span>
				</div>
				<!--				<native-settings class="asset__header&#45;&#45;settings"></native-settings>-->
			</section>

			<section class="asset__price">
				<transition mode="out-in" name="fade">
					<h5 v-if="activeTab === $t('wallet.asset.price')" class="asset__price--live semi-bold">
						{{ $n(isHovering ? hoveredValue.price : selectedAsset?.live?.currentPrice?.usd || 0, 'currency') }}
					</h5>
					<h5 v-else class="asset__price--live semi-bold">
						{{ $n(parseFloat(selectedAsset?.balanceUsd || '0'), 'currency') }}
					</h5>
				</transition>

				<p class="h7 semi-bold">
					{{ $t('wallet.asset.24hChange') }}
					<span
						:class="{
							danger: (selectedAsset?.live?.priceChangePercentage24h || 0) < 0,
							success: (selectedAsset?.live?.priceChangePercentage24h || 0) > 0,
						}"
						class="h7 danger"
						>{{ $n((selectedAsset?.live?.priceChangePercentage24h || 0) / 100, 'percent') }}</span
					>
				</p>

				<switcher-tab
					:active-tab="activeTab"
					:tabs="tabs"
					class="asset__price--switch"
					@update:tab="(tab) => (activeTab = tab)"></switcher-tab>
			</section>

			<section class="asset__graph">
				<div v-if="!selectedAsset?.chart" class="asset__graph--no-data">
					<div class="asset__graph--no-data-card h7 extra-bold">{{ $t('wallet.asset.noData') }}</div>
				</div>
				<div :class="{ blurred: !selectedAsset?.chart }" class="asset__graph--content">
					<div class="asset__graph--wrapper">
						<canvas
							ref="chartRef"
							@mouseleave="isHovering = false"
							@mouseover="isHovering = true"
							@touchend="isHovering = false"
							@touchstart="isHovering = true"></canvas>
					</div>

					<timeframe-switcher
						:selected-timeframe="selectedTimeframe"
						:timeframes="timeframes"
						@update:selected="updateGraphTimeframe" />
				</div>
			</section>

			<transition mode="out-in" name="fade" id="Transacrions">
				<div v-if="!isHovering" class="asset__actions--info-group">
					<div class="asset__actions--info">
						<h6 class="asset__actions--balance semi-bold">{{ selectedAsset?.balance }}</h6>
						<p class="h8 semi-bold">
							{{ $t('wallet.asset.tokenBalance', { symbol: selectedAsset?.tokenSymbol }) }}
						</p>
					</div>

					<div class="asset__actions--info">
						<h6 class="semi-bold">
							{{ $n(parseFloat(selectedAsset?.balanceUsd || '0'), 'currency') }}
						</h6>
						<p class="h8 semi-bold">{{ $t('wallet.asset.value') }}</p>
					</div>
				</div>

				<div v-else class="asset__actions--info-group time-info">
					<div class="asset__actions--info">
						<h6 class="semi-bold">
							{{ $d(hoveredValue.date, 'hour', 'en-US') }}
						</h6>
						<p class="h8 semi-bold">{{ $t('wallet.asset.time') }}</p>
					</div>

					<div class="asset__actions--info">
						<h6 class="semi-bold">{{ $d(hoveredValue.date) }}</h6>
						<p class="h8 semi-bold">
							{{ $t('wallet.asset.date') }}
						</p>
					</div>
				</div>
			</transition>

			<div class="asset__actions__wrapper">
				<section class="asset__actions">
					<div class="asset__actions--button" v-if="canBuy" id="buttonBuy">
						<purple-rounded-button class="icon-plus" @click="emit('select:buy')"></purple-rounded-button>
						<p class="h7 semi-bold">{{ $t('strigaWallet.home.buy') }}</p>
					</div>

					<div class="asset__actions--button" v-if="canSell" id="buttonSell">
						<purple-rounded-button class="icon-minus" @click="emit('select:sell')"></purple-rounded-button>
						<p class="h7 semi-bold">{{ $t('strigaWallet.home.sell') }}</p>
					</div>

					<div class="asset__actions--button" id="buttonSend">
						<purple-rounded-button class="icon-send" @click="emit('select:send')"></purple-rounded-button>
						<p class="h7 semi-bold">{{ $t('wallet.actions.send') }}</p>
					</div>

					<div class="asset__actions--button" id="buttonReceive">
						<purple-rounded-button class="icon-receive" @click="emit('select:receive')"></purple-rounded-button>
						<p class="h7 semi-bold">{{ $t('wallet.actions.receive') }}</p>
					</div>
				</section>
			</div>

			<section class="asset__history">
				<AssetNetworkHistory
					:transactions="transactions"
					:is-loading="areTransactionsLoading"
					@select:see-all="emit('select:see-all')"
					@select:transaction="emit('select:transaction', $event)" />
			</section>
		</main>
	</mobile-adapter-layout>
</template>

<style lang="sass" scoped>
@use "/src/sass/abstracts/mixins" as mixins
@use "/src/sass/abstracts/variables" as variables


.fade-enter-active, .fade-leave-active
  transition: opacity 0.2s ease-in-out

.fade-enter-from

  opacity: 0

.fade-enter-to
  opacity: 1

.fade-enter, .fade-leave-to

  opacity: 0

.timeframe-switcher
<<<<<<< HEAD
  @include mixins.flex-center
=======
>>>>>>> develop
  gap: 13px
  @include mixins.flex-center

  &__item
<<<<<<< HEAD
    @include mixins.h8
    @include mixins.semi-bold
=======
>>>>>>> develop
    padding: 8px
    border: 1px solid transparent
    border-radius: 6px
    user-select: none
    cursor: pointer
    transition: background-color 0.2s ease-in-out, border-color 0.2s ease-in-out
    @include mixins.h8
    @include mixins.semi-bold

    &:hover
      background-color: rgba(0, 133, 255, 0.05)
      border-color: rgba(255, 255, 255, 0.04)


    &.active
      background-color: rgba(0, 133, 255, 0.1)
      border-color: rgba(255, 255, 255, 0.04)

.asset
  display: flex
  flex-direction: column
  gap: 16px
  width: 100%
  padding: var(--screen-padding)
  padding-top: 32px

  &__header
    display: grid
    grid-template-columns: 32px auto 32px
    align-items: center
    width: 100%

    &--back
      display: flex
      justify-content: flex-start

    &--icon
      display: flex
      justify-content: center
      height: 38px

      & .icon-default-token
        font-size: 38px
        color: variables.$grey-4

    &--settings
      display: flex
      justify-content: flex-end

  &__price
<<<<<<< HEAD
    @include mixins.flex-center
=======
>>>>>>> develop
    flex-direction: column
    gap: 2px
    @include mixins.flex-center

    &--switch
      margin-top: 6px

  &__graph
    position: relative

    &--no-data
      width: 100%
      height: 100%
<<<<<<< HEAD
      @include mixins.flex-center
=======
>>>>>>> develop
      position: absolute
      @include mixins.flex-center

    &--no-data-card
      padding: 10px
      border-radius: 8px
      background: #412760

    &--content
      &.blurred
        filter: blur(4px)
        user-select: none
        pointer-events: none

    &--wrapper
      height: 200px

  &__actions
    display: flex
    flex-wrap: nowrap
    justify-content: space-between
    max-width: 355px
    width: 100%
    gap: 8px

    &__wrapper
      display: flex
      justify-content: center
      margin: 8px 0


    &--buttons
      @include mixins.flex-center


    &--button
<<<<<<< HEAD
      @include mixins.flex-center
=======
>>>>>>> develop
      flex-direction: column
      gap: 6px
      @include mixins.flex-center

    &--info-group
<<<<<<< HEAD
      @include mixins.flex-center
=======
>>>>>>> develop
      gap: 48px
      @include mixins.flex-center

      &.time-info
        display: grid
        grid-template-columns: repeat(2, 1fr)
        justify-content: center
        align-items: center
        gap: 16px

    &--info
<<<<<<< HEAD
      @include mixins.flex-center
=======
>>>>>>> develop
      flex-direction: column
      gap: 2px
      @include mixins.flex-center

<<<<<<< HEAD
    &--balance
//word-break: break-all




=======
>>>>>>> develop
@include mixins.large-huge
  .asset

      &--info-group
        width: 100%

      &--buttons
        width: 100%
        justify-content: space-evenly


@include mixins.small-medium
  .asset
    &__actions
      max-width: 320px

      &--info-group
        width: 100%

      &--button
        padding: 0 8px

      &--buttons
        gap: 24px

        &:first-child
          order: 2

        &:last-child
          order: 3
</style>
