<template>
	<base-card :class="{ selected: isSelected }" :clickable="isClickable" class="swap-route">
		<section v-if="showRefresh" class="swap-route__header">
			<div :class="{ placeholder: !route && routes == undefined, empty: routes?.length === 0 }" class="swap-route__header--tag">
				<template v-if="route"> Recommended</template>
			</div>
			<refresh-button class="reset-button" :is-loading="!(route || routes !== undefined)" @refresh="triggerRefresh" />
		</section>

		<template v-if="routes?.length === 0">
			<section class="swap-route__no-routes">
				<span class="swap-route__no-routes--icon icon-route"></span>
				<div class="swap-route__no-routes--text">
					<p class="semi-bold">{{ $t('swap.noAvailableRoutesInThisMoment') }}</p>
					<p class="h7 semi-bold">{{ $t('swap.tryAnotherCombinationOfTokens') }}</p>
				</div>
			</section>
		</template>

		<template v-else>
			<section v-if="showETA" class="swap-route__header">
				<span :class="{ placeholder: !route }" class="h7 extra-bold">
					<template v-if="route">
						{{ capitalizeWord($t('commons.swap')) }}
					</template>
				</span>
				<span :class="{ placeholder: !route }" class="h8 extra-bold">
					<template v-if="route && !showSwapProgress">
						{{ estimatedTime }}
					</template>
					<template v-if="route && showSwapProgress">
						{{ formatSeconds(timeLeft) }}
					</template>
				</span>
			</section>

			<section v-if="!showSummary" class="swap-route__info">
				<div class="asset-icons">
					<div :class="{ 'blue-placeholder': !route }" class="asset-icons__token">
						<img v-if="route && asset?.live?.image?.small" :alt="asset?.tokenSymbol" :src="asset?.live?.image?.small" />
					</div>
					<div :class="{ 'blue-placeholder': !route }" class="asset-icons__network">
						<img v-if="route && chain?.thumbnail" :alt="chain.name" :src="chain?.thumbnail" />
					</div>
				</div>
				<div class="swap-route__info--prices">
					<p :class="{ placeholder: !route }" class="h7 semi-bold">
						<template v-if="route">{{ toAmmount }}</template>
					</p>
					<p :class="{ placeholder: !route }" class="h9">
						<template v-if="route && !showRouteSneakPeek">
							{{ $n(toAmmountFiat || 0, user.currency?.toLocaleLowerCase()) }} · {{ asset.tokenSymbol }}
							{{ $t('commons.on') }}
							{{ toChainName }}
						</template>

						<template v-if="route && showRouteSneakPeek">
							{{ $n(toAmmountFiat || 0, user.currency?.toLocaleLowerCase()) }} · {{ route.steps[0]?.toolDetails.name }}
							<img :src="route.steps[0]?.toolDetails.logoURI" alt="logo" class="swap-route__info--route-sneak-peek-img" />
						</template>
					</p>
				</div>

				<div
					:class="{ selected: isRouteShown, placeholder: !route, 'icon-dropdown': route }"
					class="swap-route__info--dropdown"
					@click="isRouteShown = !isRouteShown"></div>
			</section>

			<section v-if="showSummary" class="swap-route__info">
				<div class="asset-icons">
					<div :class="{ 'blue-placeholder': !route }" class="asset-icons__token">
						<img v-if="route && route.fromToken.logoURI" :alt="route.fromToken.name" :src="route.fromToken.logoURI" />
					</div>
					<div :class="{ 'blue-placeholder': !route }" class="asset-icons__network">
						<img v-if="route && fromChainImage" :alt="'chainId' + route.fromChainId" :src="fromChainImage" />
					</div>
				</div>
				<div class="swap-route__info--prices">
					<p :class="{ placeholder: !route }" class="h7 semi-bold">
						<template v-if="route">{{ formatUnits(BigInt(route.fromAmount || '0'), route.fromToken.decimals) }}</template>
					</p>
					<p :class="{ placeholder: !route }" class="h9">
						<template v-if="route">
							{{ $n(toAmmountFiat || 0, user.currency?.toLocaleLowerCase()) }} · {{ toTokenSymbol }} {{ $t('commons.on') }}
							{{ fromChainName }}
						</template>
					</p>
				</div>
			</section>

			<section :class="{ collapsed: !isRouteShown }" class="swap-route__routes">
				<swap-route-timeline v-for="step of route?.steps" :key="step.id" :extended-info="showSwapProgress" :step="step" />
			</section>

			<section v-if="showGas" class="swap-route__gas">
				<div :class="{ 'blue-placeholder': !route, 'icon-gas': route }" class="swap-route__gas--icon"></div>
				<p :class="{ placeholder: !route }" class="h9 semi-bold">
					<template v-if="route"> Estimated gas fee: {{ $n(gasFee || 0, user.currency?.toLocaleLowerCase()) }}</template>
				</p>
			</section>

			<section v-if="showAdditionalInfo" class="swap-route__fees">
				<div :class="{ placeholder: !route }" class="swap-route__fees--gas">
					<template v-if="route">
						<span class="icon-gas"></span>
						<p class="h9 semi-bold">{{ $n(gasFee || 0, user.currency?.toLocaleLowerCase()) }}</p>
					</template>
				</div>
				<div :class="{ placeholder: !route }" class="swap-route__fees--fees">
					<template v-if="route">
						<span class="icon-fees"></span>
						<p class="h9 semi-bold">{{ $n(otherFees || 0, user.currency?.toLocaleLowerCase()) }}</p>
					</template>
				</div>
				<div :class="{ placeholder: !route }" class="swap-route__fees--eta">
					<template v-if="route">
						<span class="icon-timer-slim"></span>
						<p class="h9 semi-bold">{{ estimatedTime }}</p>
					</template>
				</div>
				<div :class="{ placeholder: !route }" class="swap-route__fees--exchanges">
					<template v-if="route">
						<span class="icon-exchanges"></span>
						<p class="h9 semi-bold">{{ exchanges }}</p>
					</template>
				</div>
			</section>

			<section v-if="showSummary" class="swap-route__info">
				<div class="asset-icons">
					<div :class="{ 'blue-placeholder': !route }" class="asset-icons__token">
						<img v-if="route && asset?.live?.image?.small" :alt="asset?.tokenSymbol" :src="asset?.live?.image?.small" />
					</div>
					<div :class="{ 'blue-placeholder': !route }" class="asset-icons__network">
						<img v-if="route && chain?.thumbnail" :alt="chain.name" :src="chain?.thumbnail" />
					</div>
				</div>
				<div class="swap-route__info--prices">
					<p :class="{ placeholder: !route }" class="h7 semi-bold">
						<template v-if="route">{{ toAmmount }}</template>
					</p>
					<p :class="{ placeholder: !route }" class="h9">
						<template v-if="route">
							{{ $n(toAmmountFiat || 0, user.currency?.toLocaleLowerCase()) }} · {{ toTokenSymbol }} {{ $t('commons.on') }}
							{{ toChainName }}
						</template>
					</p>
				</div>
			</section>

			<section v-if="showActions" class="swap-route__actions">
				<div :class="{ placeholder: !route }" class="swap-route__actions--show-all" @click="emit('select:show-all')">
					<template v-if="route">
						{{ $t('commons.showAll') }}
					</template>
				</div>
			</section>
		</template>
	</base-card>
</template>

<script lang="ts" setup>
import BaseCard from '@/components/cards/BaseCard.vue'
import { Route as LifiRoute, RouteExtended } from '@lifi/sdk'
import { Asset } from '@/models/web3/Asset'
import { Chain } from '@/models/web3/Chain'
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { formatUnits } from 'viem'
import { computedAsync } from '@vueuse/core'
import { convertCurrency } from '@/composables/money.utils'
import { CurrencyFixer } from '@/models/currencyRates/currencyFixer.enum'
import { useSwapStore } from '@/stores/swap.store'
import { useUserStore } from '@/stores/user.store'
import { formatSeconds } from '@/composables/dateUtils'
import SwapRouteTimeline from '@/components/swap/SwapRouteTimeline.vue'
import { capitalizeWord } from '@walletconnect/utils'
import { useCountdown } from '../../composables/useCountdown'
import RefreshButton from '@/components/swap/RefreshButton.vue'

// stores
const swapStore = useSwapStore()
const userStore = useUserStore()
const { user } = userStore

// props & emits
const props = defineProps({
	route: Object as () => RouteExtended | LifiRoute,
	routes: (Object as () => RouteExtended[] | LifiRoute[]) || undefined,
	asset: Object as () => Asset,
	chain: Object as () => Chain,
	showRefresh: Boolean,
	showActions: Boolean,
	showETA: Boolean,
	showGas: Boolean,
	showSummary: Boolean,
	showRouteSneakPeek: Boolean,
	showAdditionalInfo: Boolean,
	showSwapProgress: Boolean,
	isSelected: Boolean,
	isClickable: Boolean,
})

const emit = defineEmits(['refresh:route', 'select:route', 'select:show-all'])

// variables & refs
const isRouteShown = ref(false)

// computed
const toChainName = computed(() => {
	return swapStore.getChainById(props.route?.toChainId)?.name
})
const fromChainName = computed(() => {
	return swapStore.getChainById(props.route?.fromChainId)?.name
})
const fromChainImage = computed(() => {
	return swapStore.getChainById(props.route?.fromChainId)?.thumbnail
})
const toTokenSymbol = computed(() => {
	return props.route?.toToken?.symbol
})

const toAmmount = computed(() => {
	return formatUnits(BigInt(props.route?.toAmount || 0), props.asset?.tokenDecimals as number)
})

const toAmmountFiat = computedAsync(async () => {
	return await convertCurrency({
		amount: parseFloat(props.route?.toAmountUSD || '0'),
		from: CurrencyFixer.USD,
		to: user.currency,
	})
})

// const fromAmmount = computed(() => {
// 	return formatUnits(BigInt(props.route?.fromAmount || 0), props.route?.fromToken.decimals as number)
// })
//
// const fromAmmountFiat = computedAsync(async () => {
// 	return await convertCurrency({
// 		amount: parseFloat(props.route?.fromAmountUSD || '0'),
// 		from: CurrencyFixer.USD,
// 		to: user.currency,
// 	})
// })

const gasFee = computedAsync(async () => {
	return await convertCurrency({
		amount: parseFloat(props.route?.gasCostUSD || '0'),
		from: CurrencyFixer.USD,
		to: user.currency,
	})
})

const otherFees = computedAsync(async () => {
	const fees = props.route?.steps.reduce((total, step) => {
		if (step.estimate && Array.isArray(step.estimate.feeCosts)) {
			const stepFees = step.estimate.feeCosts.reduce((sum, fee) => sum + (parseFloat(fee.amountUSD || '0') || 0), 0)
			return total + stepFees
		}
		return total
	}, 0)

	return await convertCurrency({
		amount: fees || 0,
		from: CurrencyFixer.USD,
		to: user.currency,
	})
})

const estimatedTimeInSeconds = computed(() => {
	return props.route?.steps.reduce((sum, item) => sum + item.estimate.executionDuration, 0) || 0
})

const estimatedTime = computed(() => {
	return formatSeconds(estimatedTimeInSeconds.value)
})

const { timeLeft, startCountdown, pauseCountdown, resetCountdown } = useCountdown(estimatedTimeInSeconds.value)

const exchanges = computed(() => {
	return props.route?.steps.length || 0
})

// watchers
watch(
	isRouteShown,
	() => {
		if (props.showSwapProgress) isRouteShown.value = true
	},
	{ immediate: true }
)

// Watch the `estimatedTimeInSeconds` and reset the countdown if it changes
watch(estimatedTimeInSeconds, (newTime) => {
	resetCountdown(newTime) // Resets countdown with updated value
	startCountdown()
})

// functions
async function triggerRefresh() {
	emit('refresh:route')
}

// lifecycles
onMounted(() => {
	startCountdown()
})

onBeforeUnmount(() => {
	pauseCountdown()
})
</script>

<style lang="sass" scoped>
@use "/src/sass/abstracts/mixins" as mixins
@use "/src/sass/abstracts/variables" as variables
.reset-button
	padding-right: 4px
	box-sizing: content-box

.icon-dropdown
	&::before
		padding-top: 2px

.swap-route
<<<<<<< HEAD
	@include mixins.flex-center
=======
>>>>>>> develop
	justify-content: flex-start
	flex-direction: column
	width: 100%
	gap: 8px
	@include mixins.flex-center

	&.selected
		background: #0085FF40
		border: 1px solid #B79FFA80
		transition: border 0.25s ease-in-out, background 0.25s ease-in-out

	&__header
		display: flex
		justify-content: space-between
		width: 100%

		&--tag
<<<<<<< HEAD
			@include mixins.h9
			@include mixins.extra-bold
=======
>>>>>>> develop
			padding: 4px 8px
			background: variables.$blue-link
			border-radius: 20px
			@include mixins.h9
			@include mixins.extra-bold

			&.empty
				opacity: 0

			&.placeholder
				width: 86px

	&__no-routes
<<<<<<< HEAD
		@include mixins.flex-center
=======
>>>>>>> develop
		flex-direction: column
		gap: 16px
		@include mixins.flex-center

		&--icon
			font-size: 54px

		&--text
<<<<<<< HEAD
			@include mixins.flex-center
=======
>>>>>>> develop
			flex-direction: column
			gap: 8px
			@include mixins.flex-center

	&__info
		display: flex
		justify-content: space-between
		gap: 8px
		width: 100%

		&--prices
			display: flex
			gap: 1px
			flex-direction: column
			width: 100%

			& p
				display: flex
				align-items: center

		&--route-sneak-peek-img
			height: 10px
			border-radius: 100%
			padding-left: 3px

		&--dropdown
<<<<<<< HEAD
			@include mixins.flex-center
=======
>>>>>>> develop
			width: 24px
			min-width: 24px
			height: 24px
			min-height: 24px
			border-radius: 24px
			font-size: 9px
			background: variables.$blue-link
			transition: rotate 0.25s ease-in-out
			@include mixins.flex-center

			&.selected
				rotate: 180deg

	&__routes
		display: flex
		flex-direction: column
		gap: 24px
		width: 100%
		max-height: 600px
		overflow: auto
		opacity: 1
		transition: max-height 0.25s ease-in-out, opacity 0.25s ease-in-out

		&.collapsed
			max-height: 0
			opacity: 0

	&__gas
		width: 100%
		display: flex
		align-items: center
		gap: 8px
		padding-bottom: 8px

		&--icon
<<<<<<< HEAD
			@include mixins.flex-center
=======
>>>>>>> develop
			width: 23px
			min-width: 23px
			height: 23px
			min-height: 23px
			font-size: 13px
			border-radius: 100%
			background: variables.$background-card
			border: 1px solid #B79FFA47
			@include mixins.flex-center

	&__fees
		display: flex
		gap: 32px
		width: 100%
		padding-top: 8px

		& div
			display: flex
<<<<<<< HEAD
			@include mixins.flex-center
=======
>>>>>>> develop
			gap: 3px
			@include mixins.flex-center

			&.placeholder
				width: 40px
				height: 13px

			& span
				font-size: 13px

	&__actions
		padding-top: 16px
		width: 100%

		&--show-all
<<<<<<< HEAD
			@include mixins.h7
			@include mixins.extra-bold
			@include mixins.flex-center
=======
>>>>>>> develop
			background: variables.$background-card
			padding: 14px
			width: 100%
			border-radius: 8px
			transition: scale 0.25s ease-in-out
			user-select: none
			cursor: pointer
			@include mixins.h7
			@include mixins.extra-bold
			@include mixins.flex-center

			&.placeholder
				height: 42px

			&:hover
				scale: 1.01

			&:active
				scale: 0.99

.asset-icons
	position: relative
	padding-right: 2px


	&__token
		width: 20px
		height: 20px
		border-radius: 20px
		background: variables.$background-card

		& img
			border-radius: 100%


	&__network
		position: absolute
		top: 11px
		left: 8px
		width: 14px
		height: 14px
		border-radius: 14px
		background: variables.$background-card

		& img
			border-radius: 100%
</style>
