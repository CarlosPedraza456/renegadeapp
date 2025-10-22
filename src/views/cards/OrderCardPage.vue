<template>
	<default-page-layout>
		<template #header>
			<rng-header>
				<template v-slot:left>
					<p class="extra-bold">Physical card</p>
				</template>

				<!--				<template v-slot:right>-->
				<!--					<native-settings class="header__icon" />-->
				<!--				</template>-->
			</rng-header>
		</template>

		<article class="order-card">
			<base-card>
				<div>
					<section class="card">
						<div class="card__showcase">
							<img class="card__showcase--ellipsis" src="../../assets/images/card-elipsis.svg" />
							<img class="card__showcase--img" src="../../assets/images/default-card.png" />
						</div>

						<p class="extra-bold">Get your Renegade Physical Card today!</p>
						<primary-button @click="PushtoForm">Order physical card</primary-button>
					</section>
				</div>
			</base-card>
		</article>
	</default-page-layout>
</template>

<script setup lang="ts">
import { useIonRouter } from '@ionic/vue'
import RngHeader from '@/components/RngHeader.vue'
import BaseCard from '@/components/cards/BaseCard.vue'
import DefaultPageLayout from '@/layouts/DefaultPageLayout.vue'
import PrimaryButton from '@/components/buttons/PrimaryButton.vue'
import NativeSettings from '@/components/general/NativeSettings.vue'
const ionRouter = useIonRouter()
function PushtoForm() {
	ionRouter.push('/tabs/cards/order/signup/card-holder')
}
</script>

<style scoped lang="sass">
@use "/src/sass/abstracts/mixins" as mixins
@use "/src/sass/abstracts/variables" as variables

.header__icon
	font-size: 20px

.order-card
	padding: 0 16px

.card
	display: flex
	justify-content: center
	align-items: center
	flex-direction: column
	gap: 24px

	&__showcase
		position: relative
		@include mixins.flex-center

		&--ellipsis
			height: 100%
			position: absolute

		&--img
			box-sizing: border-box
			padding: 20px 0
</style>
