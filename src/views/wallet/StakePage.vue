<template>
	<mobile-adapter-layout>
		<template #header>
			<rng-header can-go-back>
				<template v-slot:left>
					<p class="extra-bold">{{ $t('stake.stakePageHeader') }}</p>
				</template>

				<template v-slot:right>
					<faq-button @click="navigateToStakingInfo" />
				</template>
			</rng-header>
		</template>

		<main class="stake">
			<base-card class="stake__total-balance-card">
				<section class="stake__total-balance-card--balance-info">
					<stake-network-selector />

					<p class="p semi-bold">{{ $t('stake.totalBalance') }}</p>
					<p class="h6 semi-bold">{{ $n(totalBalanceFiat || 0, user?.currency?.toLocaleLowerCase()) }}</p>
				</section>

				<section class="stake__total-balance-card--action-button">
					<purple-rounded-button @click="navigateToStakeSelectTokenPage"
						><span class="h5 icon-lock"></span
					></purple-rounded-button>
					<span class="h7 semi-bold">{{ $t('stake.createStakeButton') }}</span>
				</section>
			</base-card>

			<!-- Active stakes -->
			<section v-if="stakeStore.activeStakeList.length > 0" class="stake__list">
				<div class="stake__list--title">
					<label>
						<span class="h7 semi-bold">{{ $t('stake.activeStakes.title') }}</span>
						<span class="icon-close-lock warning p"></span>
					</label>
					<span
						v-if="stakeStore.activeStakeList.length > 2"
						@click="() => router.push({ name: 'vaultStakeActives' })"
						class="link h7 semi-bold"
						>{{ $t('stake.activeStakes.seeAllButton') }}</span
					>
				</div>
				<base-card
					v-for="stake in stakeStore.activeStakeList.slice(0, 2)"
					:key="stake.depositId"
					class="stake__list--card"
					@click="goToStakeDetails(stake)">
					<div>
						<img
							:src="stakeStore.getToken(stake.token, chainId)?.image"
							:alt="stakeStore.getToken(stake.token, chainId)?.name" />
						<label>
							<span class="p extra-bold"
								>{{ stake.depositData.amount }} {{ stakeStore.getToken(stake.token, chainId)?.name }}</span
							>
							<span class="h8 semi-bold" :class="rewardValidations[stake.depositId] && 'link'">{{
								rewardValidations[stake.depositId]
									? $t('stake.activeStakes.dailyClaimAvailable')
									: $t('stake.activeStakes.datesToStake', {
											initDate: new Date(Number(stake.depositData.initDepositTimestamp) * 1000).toLocaleString(
												'es-ES',
												{
													year: 'numeric',
													month: 'numeric',
													day: 'numeric',
												}
											),
											endDate: new Date(Number(stake.depositData.endDepositTimestamp) * 1000).toLocaleString(
												'es-ES',
												{
													year: 'numeric',
													month: 'numeric',
													day: 'numeric',
												}
											),
										})
							}}</span>
						</label>
					</div>

					<span class="icon-arrowright warning h8"></span>
				</base-card>
			</section>

			<!-- Completed stakes -->
			<section v-if="stakeStore.completedStakeList.length > 0" class="stake__list">
				<div class="stake__list--title">
					<label>
						<span class="h7 semi-bold">{{ $t('stake.completedStakes.title') }}</span>
						<span class="icon-open-lock good p"></span>
					</label>
					<span
						v-if="stakeStore.completedStakeList.length > 2"
						@click="() => router.push({ name: 'vaultStakeCompleted' })"
						class="link h7 semi-bold"
						>{{ $t('stake.completedStakes.seeAllButton') }}</span
					>
				</div>
				<base-card
					v-for="stake in stakeStore.completedStakeList.slice(0, 2)"
					:key="stake.depositId"
					class="stake__list--card"
					@click="goToStakeDetails(stake)">
					<div>
						<img
							:src="stakeStore.getToken(stake.token, chainId)?.image"
							:alt="stakeStore.getToken(stake.token, chainId)?.name" />
						<label>
							<span class="p extra-bold"
								>{{ stake.depositData.amount }} {{ stakeStore.getToken(stake.token, chainId)?.name }}</span
							>
							<span class="h8 semi-bold" :class="stake.depositData.isInStake ? 'link' : 'good'">{{
								stake.depositData.isInStake
									? $t('stake.completedStakes.stakeClaimAvailable')
									: $t('stake.completedStakes.cycleCompleted')
							}}</span>
						</label>
					</div>

					<span class="icon-arrowright warning h8"></span>
				</base-card>
			</section>
		</main>
		<available-chain-dialog
			:is-modal-opened="stakeStore.isAvailableChainModalOpened"
			@close-modal="() => (stakeStore.isAvailableChainModalOpened = false)"></available-chain-dialog>
	</mobile-adapter-layout>
</template>

<script lang="ts" setup>
import RngHeader from '@/components/RngHeader.vue'
import BaseCard from '@/components/cards/BaseCard.vue'
import PurpleRoundedButton from '@/components/buttons/PurpleRoundedButton.vue'
import AvailableChainDialog from '@/components/modals/AvailableChainDialog.vue'

import { onIonViewDidEnter, useIonRouter } from '@ionic/vue'
import MobileAdapterLayout from '@/layouts/MobileAdapterLayout.vue'
import { useStakeStore } from '@/stores/stake.store'
import { useAccount } from '@wagmi/vue'
import { ref } from 'vue'
import { useStake } from '@/composables/useStake'
import { useBlockchainsStore } from '@/stores/blockchains.store'
import { watch } from 'vue'
import StakeNetworkSelector from '@/components/wallet/StakeNetworkSelector.vue'

import FaqButton from '@/views/wallet/FaqButton.vue'
import { computedAsync, useAsyncState } from '@vueuse/core'
import { useWalletStore } from '@/stores/wallet.store'
import { useDestinationRoutesStore } from '@/stores/destinationRoutes.store'
import { convertCurrency } from '@/composables/money.utils'
import { CurrencyFixer } from '@/models/currencyRates/currencyFixer.enum'
import { useUserStore } from '@/stores/user.store'
import logger from '@/config/loggers'

const router = useIonRouter()
const { chainId } = useAccount()

const { getUserStakes } = useStake()

const walletStore = useWalletStore()

const blockchainStore = useBlockchainsStore()

const destinationRoutesStore = useDestinationRoutesStore()

const userStore = useUserStore()
const { user } = userStore

onIonViewDidEnter(async () => {
	try {
		if (!chainId.value) return router.push({ name: 'vault' })

		if (!stakeStore.availableChainId.includes(chainId.value)) return blockchainStore.changeChain(stakeStore.availableChainId[0])

		executeAssets()

		const stakes = await getUserStakes()
		if (stakes.length == 0) router.replace({ name: 'vaultCreateStake' })
		preloadValidations()
	} catch (error) {
		logger.error(error)
		return router.replace({ name: 'vault' })
	}
})

watch(
	() => blockchainStore.isSwitchingChain,
	async () => {
		if (stakeStore.availableChainId.includes(chainId.value)) {
			stakeStore.activeStakeList = []
			stakeStore.completedStakeList = []
			const stakes = await getUserStakes()
			executeAssets()
			if (stakes.length == 0) router.replace({ name: 'vaultCreateStake' })
		}
	}
)
const { execute: executeAssets } = useAsyncState(walletStore.getAssets, {}, { immediate: false })

const stakeStore = useStakeStore()
const rewardValidations = ref<Record<number, boolean>>({})

function navigateToStakingInfo() {
	destinationRoutesStore.stakeFaqReturn = 'vaultStake'
	router.replace({ name: 'vaultStakeOverview' })
}

const preloadValidations = async () => {
	for (const stake of stakeStore.activeStakeList) {
		const isValid = await validateDailyReward(stake)
		rewardValidations.value[stake.depositId] = isValid
	}
}

const validateDailyReward = async (stake) => {
	const nextReward = new Date(
		(await stakeStore.validateRewardTime(stake.depositId, stakeStore.stakeContractAddress(chainId.value))) * 1000
	)
	const now = new Date()
	return now >= nextReward
}

function navigateToStakeSelectTokenPage() {
	router.push({ name: 'stakeSelectToken' })
}

const goToStakeDetails = (stake) => {
	stakeStore.stakeTokenSelected = stake

	router.push({ name: 'vaultStakeDetails' })
}

const totalBalanceFiat = computedAsync(async () => {
	return await convertCurrency({
		amount: parseFloat(stakeStore.stakeTotalBalance.toString() || '0'),
		from: CurrencyFixer.USD,
		to: user.currency,
	})
})
</script>

<style lang="sass" scoped>
@use "/src/sass/abstracts/mixins" as mixins
@use "/src/sass/abstracts/variables" as variables

.warning
	color: variables.$warning

.link
	color: #0085FF

.good
	color: #23FC6C

.stake
	display: flex
	flex-direction: column
	justify-content: space-between
	align-items: center
	padding: 0px 24px 24px 24px
	width: 100%
	gap: 24px

	&__total-balance-card
		display: flex
		flex-direction: row
		justify-content: space-between
		align-items: center
		width: 100%

		&--balance-info
			display: flex
			flex-direction: column
			align-items: flex-start
			justify-content: center
			gap: 8px

			div
				display: flex
				flex-direction: row
				align-items: center
				justify-content: center
				gap: 8px

				img
					height: 16px

		&--action-button
			display: flex
			flex-direction: column
			justify-content: center
			align-items: center
			gap: 5px

	&__list
		display: flex
		flex-direction: column
		gap: 8px
		width: 100%

		&--title
			display: flex
			flex-direction: row
			justify-content: space-between
			align-items: center

			label
				display: flex
				flex-direction: row
				gap: 8px
				align-items: center

		&--card
			display: flex
			flex-direction: row
			align-items: center
			justify-content: space-between
			height: 72px

			div
				display: flex
				flex-direction: row
				justify-content: center
				align-items: center
				gap: 16px

				img
					height: 40px

			label
				display: flex
				flex-direction: column
				align-items: flex-start
				justify-content: center
</style>
