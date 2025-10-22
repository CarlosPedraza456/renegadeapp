<template>
	<base-card class="striga-iban-card">
		<section class="striga-iban-card__account">
			<img class="striga-iban-card__account--logo" :src="resolveImageUrl('logorng.svg')" />
			<div class="striga-iban-card__account--iban">
				<p class="h7 extra-bold" :class="{ placeholder: !strigaStore?.ibanEUR }">
					<template v-if="strigaStore?.ibanEUR">{{ strigaStore?.ibanEUR }}</template>
				</p>
				<copy-button v-if="strigaStore?.ibanEUR" :state="strigaStore?.ibanEUR?.replaceAll(' ', '')"></copy-button>
			</div>
		</section>

		<section class="striga-iban-card__info">
			<p class="striga-iban-card__info--amount h7 extra-bold" :class="{ placeholder: !strigaStore?.eurAccount }">
				<template v-if="strigaStore?.eurAccount?.availableBalance?.hAmount && isBalanceVisible">
					{{ $n(parseFloat(strigaStore?.eurAccount?.availableBalance?.hAmount || '0'), 'eur') }}
				</template>
				<template v-else-if="!isBalanceVisible"> €**** </template>
			</p>

			<div class="striga-iban-card__info--text">
				<p class="h8">{{ $t('striga.ibanBalance') }}</p>
				<p class="h7 semi-bold" :class="{ placeholder: !squad }">
					<template v-if="squad">{{ squad }}</template>
				</p>
			</div>
		</section>
	</base-card>
</template>

<script setup lang="ts">
import BaseCard from '@/components/cards/BaseCard.vue'
import { resolveImageUrl } from '@/composables/imageUtils'
import { useStriga } from '@/stores/striga.store'
import CopyButton from '@/components/general/CopyButton.vue' // props and emits

// props and emits
defineProps({
	isBalanceVisible: Boolean,
	squad: String,
})

// stores
const strigaStore = useStriga()
</script>

<style lang="sass" scoped>
@use "/src/sass/abstracts/mixins" as mixins
@use "/src/sass/abstracts/variables" as variables


.striga-iban-card
	display: flex
	flex-direction: column
	border-color: #B79FFA47
	border-width: 1px
	gap: 16px

	&.blue-placeholder
		border: 1px solid variables.$border-card !important

	&__account
		display: flex
		gap: 16px
		align-items: center

		&--logo
			height: 46px

		&--iban
			display: inline-flex
			gap: 8px

			& p
				max-width: 200px
				text-wrap: nowrap
				overflow: hidden
				text-overflow: ellipsis

				&.placeholder
					width: 200px

	&__info
		display: flex
		flex-direction: column
		gap: 2px

		&--text
			display: inline-flex
			justify-content: space-between

			& .h7
				color: variables.$orange-renegade

			& .h8
				color: variables.$purple-1

@media (max-width: 364px)
		.striga-iban-card__account--iban
			& p
				max-width: 185px
</style>
