<template>
	<div class="account" :class="{ account__loading: isLoading }">
		<template v-if="isLoading">
			<img class="account__iban__icon" :src="resolveImageUrl('loader.svg')" />
		</template>
		<template v-else>
			<div class="account__loaded">
				<div class="account__iban">
					<img class="account__iban__icon" :src="resolveImageUrl('logorng.svg')" />

					<div class="account__iban__copy">
						<p class="account__iban__copy_text">{{ ibanEUR }}</p>
						<img :src="resolveImageUrl('copy.svg')" @click="onCopy" />
					</div>
				</div>

				<div class="account__balance">
					<p v-if="!showBalance" class="account__balance_amount">{{ eurBalance }}</p>
					<p v-else class="account__balance_amount">**** EUR</p>
					<p class="account__balance_subtitle">{{ $t('striga.ibanBalance') }}</p>
				</div>
			</div>
		</template>
	</div>
</template>

<script setup lang="ts">
import { useStriga } from '@/stores/striga.store'
import { storeToRefs } from 'pinia'
import { onMounted, ref } from 'vue'
import { resolveImageUrl } from '@/composables/imageUtils'

const isLoading = ref(true)

const strigaStore = useStriga()
const { eurAccount, showBalance, eurBalance, ibanEUR } = storeToRefs(strigaStore)

const onCopy = () => {
	if (!eurAccount.value) return

	const { bankingDetails } = eurAccount.value

	if (!bankingDetails) return

	const { iban } = bankingDetails

	navigator.clipboard.writeText(iban)
}

const load = async () => {
	isLoading.value = true

	try {
		await strigaStore.loadWallet()
		await strigaStore.loadAccountEur()
	} finally {
		isLoading.value = false
	}
}

onMounted(load)
</script>

<style lang="sass" scoped>


.account
	border-radius: 8px
	border: 1px solid rgba(183, 159, 250, 0.28)
	background: var(--card-background, rgba(0, 133, 255, 0.17))
	padding: 16px
	height: 131px

	&__loading
		display: flex
		justify-content: center
		align-items: center

	&__loaded
		display: flex
		flex-direction: column
		row-gap: 16px

	&__balance
		display: flex
		flex-direction: column
		row-gap: 2px
		align-items: flex-start

		&_amount
			color: #FFF !important
			text-align: right !important
			font-family: Satoshi, sans-serif !important
			font-size: 14px !important
			font-style: normal !important
			font-weight: 700 !important
			line-height: normal !important

		&_subtitle
			color: var(--Purple-1, #AB8FE9)  !important
			font-family: Satoshi, sans-serif  !important
			font-size: 12px  !important
			font-style: normal  !important
			font-weight: 400  !important
			line-height: normal  !important

	&__iban
		display: flex
		justify-content: space-between
		align-items: center
		gap: 8px

		&__icon
			width: 52px
			height: 46px
			flex-shrink: 0
		&__copy
			display: flex
			gap: 8px
			align-items: center
			&_text
				color: #F9F9F9 !important
				text-align: right !important
				font-family: Satoshi, sans-serif !important
				font-size: 14px !important
				font-style: normal !important
				font-weight: 700 !important
				line-height: normal !important
</style>
