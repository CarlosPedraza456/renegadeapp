<template>
	<div class="container__horizontal-chart" :class="{ 'blue-placeholder': isLoading }">
		<div v-if="!isLoading" class="container__horizontal-chart-info">
			<p class="container__horizontal-chart-info__text">{{ $t('assetsReport.assetAllocation.title') }}</p>
			<span @click="openInfoAssetAllocationtModal" class="icon-info container__horizontal-chart-info__icon icon-info-color"></span>
		</div>
		<span ref="hiddenElementRef" class="hidden_element asset__price">{{ maxAmount }} EUR</span>

		<div class="assets" ref="elementRef">
			<template v-if="!isLoading">
				<div class="asset" v-for="asset of simpleCryptoAssets" :key="asset.currency">
					{{ $t(`assetsReport.currency.${asset.currency}`) }}

					<div class="asset__line">
						<div class="bar" :style="{ width: `${asset.hFiatEquivalentBalanceNumber * coefficient}px` }"></div>

						<p class="asset__price">{{ asset.hFiatEquivalentBalance }} EUR</p>
					</div>
				</div>

				<div v-if="topTwoAssets.length" class="container__horizontal-chart-tip">
					<span class="icon-info-popup container__horizontal-chart-tip__icon"></span>
					<p v-if="topTwoAssets.length" class="container__horizontal-chart-tip__text">
						{{ $t('assetsReport.assetAllocation.renegadeTip') }}
						{{ topTwoAssets.map((asset) => asset.currency).join(' & ') }}.
					</p>
				</div>
			</template>
		</div>
	</div>

	<base-dialog :is-modal-opened="InfoAssetAllocationModalOpened" @close-modal="closeInfoAssetAllocationModal">
		<article class="infoModal">
			<p class="infoModal__title">{{ $t('assetsReport.assetAllocation.infoModal.title') }}</p>
			<p class="infoModal__description">{{ $t('assetsReport.assetAllocation.infoModal.description') }}</p>
			<primary-button @click="closeInfoAssetAllocationModal" class="extra-bold h7 infoModal__button">{{
				$t('assetsReport.assetAllocation.infoModal.closeButton')
			}}</primary-button>
		</article>
	</base-dialog>
</template>

<script setup lang="ts">
import { ref, onMounted, computed, onUnmounted } from 'vue'
import { useStriga } from '@/stores/striga.store'
import { storeToRefs } from 'pinia'
import BaseDialog from '@/components/modals/BaseDialog.vue'
import PrimaryButton from '@/components/buttons/PrimaryButton.vue'

const elementRef = ref<HTMLElement | null>(null)
const hiddenElementRef = ref<HTMLElement | null>(null)
const width = ref<number>(0)
let resizeObserver: ResizeObserver | null = null

const strigaStore = useStriga()
const { cryptoAccounts } = storeToRefs(strigaStore)
const isLoading = ref<boolean>(true)

const InfoAssetAllocationModalOpened = ref<boolean>(false)

const closeInfoAssetAllocationModal = () => {
	InfoAssetAllocationModalOpened.value = false
}
const openInfoAssetAllocationtModal = () => {
	InfoAssetAllocationModalOpened.value = true
}

const simpleCryptoAssets = computed<{ hFiatEquivalentBalance: string; currency: string; hFiatEquivalentBalanceNumber }>(() => {
	return cryptoAccounts.value
		.map(({ currency, availableBalance: { hFiatEquivalentBalance } }) => {
			return {
				currency,
				hFiatEquivalentBalance,
				hFiatEquivalentBalanceNumber: parseFloat(hFiatEquivalentBalance),
			}
		})
		.sort((a, b) => b.hFiatEquivalentBalance - a.hFiatEquivalentBalance)
})

const maxAmount = computed(() => {
	if (!simpleCryptoAssets.value) return 0
	if (simpleCryptoAssets.value.legth) return 0

	return Math.max(...simpleCryptoAssets.value.map((item) => item.hFiatEquivalentBalanceNumber), 0)
})

const coefficient = computed(() => {
	if (!maxAmount.value) return -1

	return width.value / maxAmount.value
})

const topTwoAssets = computed(() => {
	const assets = simpleCryptoAssets.value.slice(0, 2)
	return assets.length === 2 && assets.every((asset) => asset.hFiatEquivalentBalanceNumber > 0) ? assets : []
})

onMounted(async () => {
	isLoading.value = true
	try {
		await strigaStore.load()
		await strigaStore.loadWallet()

		if (elementRef.value) {
			resizeObserver = new ResizeObserver(([entry]) => {
				if (hiddenElementRef.value) width.value = entry.contentRect.width - hiddenElementRef.value.offsetWidth - 8
			})
			resizeObserver.observe(elementRef.value)
		}
	} catch (e) {
		console.error(e)
	} finally {
		isLoading.value = false
	}
})

onUnmounted(() => {
	resizeObserver?.disconnect()
})
</script>

<style lang="sass" scoped>
@use "/src/sass/abstracts/mixins" as mixins
@use "/src/sass/abstracts/variables" as variables


.icon-info-color
  color: rgba(201, 201, 201, 1)

.infoModal
  display: flex
  justify-content: normal
  align-items: center
  flex-direction: column
  &__title
    color:  #F0ECEC
<<<<<<< HEAD
    @include mixins.h6
    @include mixins.extra-bold
=======
>>>>>>> develop
    line-height: normal
    padding-bottom: 16px
    @include mixins.h6
    @include mixins.extra-bold
  &__description
    color:  #F0ECEC
<<<<<<< HEAD
    @include mixins.h7
    @include mixins.semi-bold
=======
>>>>>>> develop
    line-height: normal
    text-align: center
    padding-bottom: 32px
    @include mixins.h7
    @include mixins.semi-bold


.bar
  border-radius: 30px
  border: 0.5px solid var(--Card-strokes, rgba(183, 159, 250, 0.28))
  background: #6E5A95
  height: 16px
  min-width: 1px

.assets
  display: flex
  flex-direction: column
  gap: 8px


.hidden_element
  position: absolute
  left: 999999999px


.asset
<<<<<<< HEAD
  @include mixins.semi-bold
  @include mixins.h8
=======
>>>>>>> develop
  display: flex
  flex-direction: column
  gap: 4px
  line-height: normal
  padding: 0 16px
  @include mixins.semi-bold
  @include mixins.h8

  &__line
    display: flex
    gap: 8px
    align-items: center
    line-height: 160%

  &__price
    color: #FFF
    white-space: nowrap
<<<<<<< HEAD
    @include mixins.semi-bold
    @include mixins.h9
=======
>>>>>>> develop
    line-height: normal
    @include mixins.semi-bold
    @include mixins.h9


.container__horizontal-chart
  padding-top: 16px
  margin-top: 24px
  width: 100%
  background-color: rgba(0, 133, 255, 0.17)
  border-radius: 8px
  border: 1px solid rgba(183, 159, 250, 0.20)
  min-height: 290px
  overflow-x: hidden

  &-info
    padding-left: 16px
    display: flex
    flex-direction: row
    align-items: center
    gap: 8px
    padding-bottom: 8px
    &__text
<<<<<<< HEAD
      @include mixins.h8
      @include mixins.semi-bold
=======
>>>>>>> develop
      line-height: 160%
      @include mixins.h8
      @include mixins.semi-bold
  &-tip
    display: flex
    align-items: center
    gap: 8px
    background-color: rgba(252, 159, 51, 0.10)
    padding: 16px 10px
    margin-top: 16px
    border: 1px solid rgba(183, 159, 250, 0.20)

    border-radius: 0 0 8px 8px
    &__text
<<<<<<< HEAD
      @include mixins.h8
      line-height: 150%
      @include mixins.semi-bold
=======
      line-height: 150%
>>>>>>> develop
      color: #C9C9C9
      @include mixins.h8
      @include mixins.semi-bold

@include mixins.medium-huge

  ion-modal
    --max-width: 546px
</style>
