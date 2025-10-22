<template>
	<section class="swap-route-timeline-wrapper">
		<div class="swap-route-timeline__basic swap-route-timeline-wrapper">
			<div class="swap-route-timeline__basic--header">
				<swap-route-info :step="step" :extended-info="extendedInfo" />
				<blue-button-dropdown v-if="extendedInfo" :selected="isDropdownOpen" @click="isDropdownOpen = !isDropdownOpen" />
			</div>
			<section v-auto-animate class="swap-route-timeline" :class="{ 'extended-info': extendedInfo, collapsed: !isDropdownOpen && extendedInfo }">
				<section v-for="fee of step?.estimate.feeCosts" :key="fee.name + fee.amount" class="swap-route-timeline__node">
					<div class="swap-route-timeline__node--icon"></div>
					<div class="swap-route-timeline__node--text">
						<p class="h9">Fees</p>
						<p class="h9">{{ formatUnits(BigInt(fee.amount), fee.token.decimals) }} {{ fee.token.symbol }}</p>
					</div>
					<div class="swap-route-timeline__line"></div>
				</section>

				<section v-if="step?.estimate.tool" class="swap-route-timeline__node">
					<img :src="step?.toolDetails.logoURI" class="swap-route-timeline__node--icon" />

					<div class="swap-route-timeline__node--text">
						<p class="h9">
							{{ $t(checkActionType(step?.action.fromToken.chainId, step?.action.toChainId)) }}
							{{ $t('commons.on') }}
							{{ swapStore.getChainById(step?.action.toChainId)?.name }} {{ $t('commons.via') }}
							{{ step?.estimate.tool }}
						</p>
						<p class="h9">{{ step?.toolDetails.name }}</p>
					</div>
					<div class="swap-route-timeline__line"></div>
				</section>
			</section>
		</div>

		<section v-auto-animate class="swap-route-timeline progress">
			<section v-for="progressStep of step?.execution?.process" :key="progressStep.txHash" class="swap-route-timeline__node progress">
				<div
					:class="{
						done: progressStep.status === 'DONE',
						'icon-simple-check': progressStep.status === 'DONE',
						loading: progressStep.status !== 'DONE',
						error: progressStep.status === 'FAILED',
					}"
					class="swap-route-timeline__node--icon progress"></div>

				<div class="swap-route-timeline__node--text progress">
					<p class="h7">{{ progressStep.message }}</p>

					<div
						v-if="progressStep.txLink"
						@click="openLink(progressStep.txLink)"
						class="swap-route-timeline__node--link icon-link"></div>
				</div>
			</section>
		</section>
	</section>
</template>

<script lang="ts" setup>
import { LiFiStepExtended } from '@lifi/sdk'
import { useSwapStore } from '@/stores/swap.store'
import { formatUnits } from 'viem'
import SwapRouteInfo from '@/components/swap/SwapRouteInfo.vue'
import { Browser } from '@capacitor/browser'
import BlueButtonDropdown from '@/components/swap/BlueButtonDropdown.vue'
import { ref } from 'vue'

const swapStore = useSwapStore()

defineProps({
	step: Object as () => LiFiStepExtended,
	extendedInfo: Boolean,
})

const isDropdownOpen = ref(false)

function checkActionType(fromChainId: number, toChainId: number) {
	if (fromChainId === toChainId) {
		return 'commons.swap'
	} else {
		return 'commons.bridge'
	}
}

async function openLink(url: string) {
	setTimeout(async () => await Browser.open({ url }), 200)
}
</script>

<style lang="sass" scoped>
@use "/src/sass/abstracts/mixins" as mixins
@use "/src/sass/abstracts/variables" as variables

.swap-route-timeline-wrapper
	position: relative
	display: flex
	flex-direction: column
	gap: 8px

.swap-route-timeline
	position: relative
	display: flex
	flex-direction: column
	gap: 24px
	max-height: 600px
	box-sizing: border-box
	opacity: 1
	transition: max-height 0.25s ease-in-out, opacity 0.25s ease-in-out

	&.collapsed
		max-height: 0
		opacity: 0

	&.progress
		padding-bottom: 16px

	.swap-route-timeline__node:last-child
		.swap-route-timeline__line
			&:last-child
				display: none

	&__basic
		&--header
			display: flex
			justify-content: space-between



	&__line
		position: absolute
		top: 0
		left: 0
		margin: 8px 6px
		width: 4px
		height: calc(100% + 24px)
		background: variables.$background-card
		z-index: 0


	&__node
		position: relative
		display: grid
		grid-template-columns: auto 1fr
		gap: 8px

		&:last-child

			.swap-route-timeline__line
				height: calc(100% + 24px)

		&--icon
<<<<<<< HEAD
			@include mixins.flex-center
=======
>>>>>>> develop
			width: 16px
			min-width: 16px
			height: 16px
			min-height: 16px
			border-radius: 100%
			background: variables.$background-card
			z-index: 1
			@include mixins.flex-center

			&.progress
				width: 22px
				min-width: 22px
				height: 22px
				min-height: 22px
				font-size: 9px

			&.done
				border: 1px solid #B79FFA47

			&.error
				border: 1px solid variables.$error

			&.loading
				border: 1px dashed #B79FFA47
				animation: spin 1s ease-in-out infinite
		&--text
			display: flex
			align-items: center
			width: 100%
			color: variables.$grey-4

			&.progress
				display: flex
				justify-content: space-between

		&--link
<<<<<<< HEAD
			@include mixins.flex-center
=======
>>>>>>> develop
			font-size: 12px
			width: 24px
			min-width: 24px
			height: 24px
			min-height: 24px
			border-radius: 100%
			background: variables.$blue-link
			color: variables.$white-less-white
			transition: scale .2s ease-in-out
			@include mixins.flex-center

			&:hover
				scale: 1.02
			&:active
				scale: 0.97
</style>
