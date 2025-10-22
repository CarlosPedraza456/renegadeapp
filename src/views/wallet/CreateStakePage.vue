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

		<main class="container">
			<div class="stake">
				<section class="stake__info">
					<section class="stake__info--coin">
						<img :src="CHAINS[chainId]?.thumbnail" :alt="CHAINS[chainId]?.name" />
						<div>
							<span class="p extra-bold">{{ CHAINS[chainId]?.name }}</span>
							<span class="h9 semi-bold grey-4">{{ stakeStore?.selectedCoin?.name }}</span>
						</div>
					</section>

					<section class="stake__info--apy">
						<span class="h6 extra-bold warning">{{ selectedApy }}% APY</span>
						<span class="h9 semi-bold grey-4">
							{{ $t('stake.createStake.dailyClaimOf', { coin: stakeStore.selectedCoin.name }) }}
						</span>
					</section>
				</section>

				<vueform ref="stakeForm" :display-errors="false" class="stake__form">
					<TextElement
						:label="$t('stake.createStake.amountInputLabel')"
						:rules="[
							'required',
							'max:255',
							{
								required: ['amount', '>=', Number(userBalance)],
							},
						]"
						field-name="amount"
						input-type="number"
						name="amount">
						<template #addon-before>
							<section class="stake__form--before-slot">
								<img :src="stakeStore.selectedCoin?.image" :alt="stakeStore.selectedCoin?.name" />
							</section>
						</template>
						<template #addon-after>
							<section class="stake__form--after-slot">
								<p class="h7 semi-bold grey-4">{{ stakeStore.selectedCoin?.name }}</p>
							</section>
						</template>
						<template #description>
							<span class="stake__form--description-slot">
								<p class="h9 semi-bold">Current balance:</p>
								<p class="h9 semi-bold warning">{{ userBalance }} {{ stakeStore.selectedCoin?.name }}</p>
							</span>
						</template>
					</TextElement>
				</vueform>

				<section class="stake__option-selector">
					<span class="h7 semi-bold">{{ $t('stake.createStake.lockPeriod') }}</span>

					<base-card
						clickable
						v-for="time in stakeStore.times"
						:key="time.option"
						class="stake__option-selector--card-list"
						:class="{ ['stake__option-selector--active-card']: selectedApy == apyList[time.option] }"
						@click="updateTime(time)">
						<div>
							<span class="icon-close-lock h5 semi-bold"></span>
							<label class="h7 semi-bold">{{ time.name }} </label>
						</div>
						<label class="warning h7 semi-bold">{{ apyList[time.option] }}% {{ $t('stake.createStake.ApyReturn') }} </label>
					</base-card>
				</section>
			</div>

			<primary-button
				@click="handleContinue()"
				:disabled="invalid || !stakeForm?.data.amount || stakeForm?.data.amount > Number(userBalance)">
				{{ $t('stake.createStake.continueButton') }}
			</primary-button>
		</main>
	</mobile-adapter-layout>
</template>

<script lang="ts" setup>
import RngHeader from '@/components/RngHeader.vue'
import BaseCard from '@/components/cards/BaseCard.vue'
import PrimaryButton from '@/components/buttons/PrimaryButton.vue'
import MobileAdapterLayout from '@/layouts/MobileAdapterLayout.vue'
import { computed, ref } from 'vue'
import { useStakeStore } from '@/stores/stake.store'
import { onIonViewDidEnter, onIonViewDidLeave, useIonRouter } from '@ionic/vue'
import { useAccount } from '@wagmi/vue'
import FaqButton from '@/views/wallet/FaqButton.vue'
import { useDestinationRoutesStore } from '@/stores/destinationRoutes.store'
import { CHAINS } from '@/constants/Chains'

const stakeStore = useStakeStore()
const { address, chainId } = useAccount()
const router = useIonRouter()
const destinationRoutesStore = useDestinationRoutesStore()

onIonViewDidEnter(async () => {
	if (!chainId.value || !address.value) return router.push({ name: 'vault' })
	getApyList()
	const apy = await stakeStore.getAPY(selectedTime.value.option, chainId.value)
	if (apy) selectedApy.value = (apy / selectedTime.value.months) * 12
	const coinBalance = await stakeStore.getTokenBalance(stakeStore.selectedCoin.contract as `0x${string}`, chainId.value, address.value)
	userBalance.value = coinBalance
})

onIonViewDidLeave(() => {
	if (stakeForm.value) stakeForm.value.reset()
})

const stakeForm = ref<{
	validate: () => Promise<void>
	invalid: boolean
	dirty: boolean
	update: (data: any) => Promise<void>
	data: { amount: number }
} | null>(null)

const selectedTime = ref(stakeStore.times[0])
const selectedApy = ref('0')
const userBalance = ref('0')
const apyList = ref<{ [key: number]: number | null }>({})

function navigateToStakingInfo() {
	destinationRoutesStore.stakeFaqReturn = 'vaultCreateStake'
	router.replace({ name: 'vaultStakeOverview' })
}

const updateTime = async (newValue: any) => {
	const apy = await stakeStore.getAPY(newValue.option, chainId.value)

	if (apy) selectedApy.value = (Number(apy) / newValue.months) * 12
	selectedTime.value = newValue
}

const getApyList = async () => {
	const promises = stakeStore.times.map(async (time) => {
		apyList.value[time.option] = await getAPY(time)
	})
	await Promise.all(promises)
}

const getAPY = async (newValue: any) => {
	const apy = await stakeStore.getAPY(newValue.option, chainId.value)
	if (apy) return (Number(apy) / newValue.months) * 12
	return null
}

const invalid = computed(() => {
	if (!stakeForm.value?.dirty) return true

	return stakeForm.value.invalid
})

const handleContinue = async () => {
	stakeStore.amountToStake = stakeForm.value?.data.amount ? stakeForm.value?.data.amount : 0
	stakeStore.selectedTime = selectedTime.value
	stakeStore.selectedApy = selectedApy.value

	const dailyApy = await stakeStore.getDailyAPY(chainId.value)

	if (dailyApy) stakeStore.dailyApy = dailyApy

	router.push({ name: 'reviewStakeDetails' })
}
</script>

<style lang="sass" scoped>
@use "/src/sass/abstracts/mixins" as mixins
@use "/src/sass/abstracts/variables" as variables

.warning
	color: #FC9F33

.grey-4
	color: variables.$grey-4

.container
	display: flex
	flex-direction: column
	justify-content: space-between
	align-items: center
	padding: 24px
	height: calc(100dvh - var(--tabs-height) - var(--header-height))

.stake
	display: flex
	flex-direction: column
	justify-content: center
	align-items: center
	gap: 26px
	width: 100%

	&__info
		display: flex
		flex-direction: row
		justify-content: space-between
		align-items: center
		width: 100%

		&--coin
			display: flex
			flex-direction: row
			justify-content: flex-start
			align-items: center
			gap: 8px

			img
				height: 35px

			div
				display: flex
				flex-direction: column
				align-items: flex-start
				gap: 5px


		&--apy
			display: flex
			flex-direction: column
			align-items: flex-end
			gap: 5px

	&__option-selector
		display: flex
		flex-direction: column
		justify-content: flex-start
		align-items: flex-start
		width: 100%
		gap: 8px

		&--active-card
			border: 2px solid var(--Card-strokes, rgba(183, 159, 250, 0.75))

		&--card-list
			display: flex
			flex-direction: row
			align-items: center
			width: 100%
			justify-content: space-between

			div
				display: flex
				flex-direction: row
				justify-content: center
				align-items: center
				gap: 8px


			label
				display: flex
				flex-direction: column
				align-items: flex-start
				justify-content: center

	&__form
		width: 100%
		&--before-slot
			width: 25px
			display: flex
			align-items: center
			justify-content: center
			img
				width: 25px
				height: 25px

		&--after-slot
			width: 25px
			display: flex
			align-items: center
			justify-content: center
			padding-right: 20px

		&--description-slot
			display: flex
			flex-direction: row
			gap: 5px
</style>
