<template>
	<default-page-layout>
		<template #header>
			<rng-header>
				<template v-slot:left>
					<p class="extra-bold">Cards</p>
				</template>
			</rng-header>
		</template>
		<article class="order-card">
<!--			<div  class="switcher"><ibanSwitcher></ibanSwitcher></div>-->
			<base-card-purple class="order-card__card">
				<section class="card">
					<div class="card__showcase">
						<img class="card__showcase--img" src="/src/assets/images/physicalcard.svg" />
					</div>

					<div>
						<span class="h7 extra-bold">{{ $t('cards.onTheyWay.tittle') }}</span>
					</div>
					<div class="card__showcase--p">
						<span class="h7">{{ $t('cards.onTheyWay.content') }}</span>
					</div>
				</section>
				<primary-button @click="router.push('/tabs/cards/order/activate')">{{
					$t('cards.onTheyWay.button')
				}}</primary-button>
			</base-card-purple>
		</article>
	</default-page-layout>
</template>

<script setup lang="ts">
import RngHeader from '@/components/RngHeader.vue'
import DefaultPageLayout from '@/layouts/DefaultPageLayout.vue'
import { useIonRouter } from '@ionic/vue'
import BaseCardPurple from '@/components/cards/BaseCardPurple.vue'
import PrimaryButton from '@/components/buttons/PrimaryButton.vue'
import ibanSwitcher from '@/components/ibanSwitcher/ibanSwitcher.vue'
const tabsSwitcher = [
	{
		name: 'IBAN'
	},
	{
		name: 'Web3Card'
	},

]
const router = useIonRouter()
</script>

<style scoped lang="sass">
@use "/src/sass/abstracts/mixins" as mixins
@use "/src/sass/abstracts/variables" as variables
.switcher
	display: flex
	padding: 0 8px 12px 0
.header__icon
	font-size: 20px

.order-card
	padding: 0 16px

	&__card
		display: flex
		flex-direction: column
		gap: 32px

.card
	display: flex
	justify-content: center
	align-items: center
	flex-direction: column
	gap: 24px




	&__showcase
		display: flex
		&--p
			text-align: center

			& span
				font-weight: 500
		&--img
			box-sizing: border-box
			padding: 20px 1px
</style>
