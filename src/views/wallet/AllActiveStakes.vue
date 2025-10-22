<template>
	<mobile-adapter-layout>
		<template #header>
			<rng-header can-go-back>
				<template v-slot:left>
					<p>{{ $t('stake.activeStakesPageHeader') }}</p>
				</template>
			</rng-header>
		</template>

		<main class="stake">
			<section class="stake__list">
				<base-card
					v-for="stake in stakeStore.activeStakeList"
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
							<span class="h8 semi-bold" :class="false && 'link'">{{
								false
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
		</main>
	</mobile-adapter-layout>
</template>

<script lang="ts" setup>
import RngHeader from '@/components/RngHeader.vue'
import BaseCard from '@/components/cards/BaseCard.vue'

import { onIonViewDidEnter, useIonRouter } from '@ionic/vue'
import MobileAdapterLayout from '@/layouts/MobileAdapterLayout.vue'
import { useStakeStore } from '@/stores/stake.store'
import { useAccount } from '@wagmi/vue'

const { chainId } = useAccount()
const router = useIonRouter()

onIonViewDidEnter(async () => {
	if (!chainId.value || stakeStore.activeStakeList.length == 0) router.push({ name: 'vault' })
})

const stakeStore = useStakeStore()

const goToStakeDetails = (stake) => {
	stakeStore.stakeTokenSelected = stake

	router.push({ name: 'vaultStakeDetails' })
}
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
	padding: 24px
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

			div
				display: flex
				flex-direction: row
				justify-content: center
				align-items: center
				gap: 16px

				img
					height: 48px

			label
				display: flex
				flex-direction: column
				align-items: flex-start
				justify-content: center
</style>
