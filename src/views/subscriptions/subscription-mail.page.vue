<template>
	<mobile-adapter-layout>
		<template #header>
			<rng-header can-go-back>
				<template v-slot:left>
					<p class="extra-bold">{{ $t('subscriptionMail.header') }}</p>
				</template>
			</rng-header>
		</template>

		<main class="subscriptions">
			<div class="subscriptions__top">
				<div class="subscriptions__img__wrapper">
					<img class="subscriptions__img" :src="resolveImageUrl('inbox.svg')" />
				</div>

				<p class="subscriptions__title">{{ $t('subscriptionMail.title') }}</p>
				<p class="subscriptions__details">
					{{ $t('subscriptionMail.details') }}
				</p>

				<primary-button @click="onGetPaymentLink" class="subscriptions__button">
					{{ $t('subscriptionMail.buttonText') }}
				</primary-button>
			</div>

			<div class="subscriptions__bottom">
				<p class="subscriptions__check-spam">
					{{ $t('subscriptionMail.checkSpam') }}
				</p>
			</div>
		</main>
	</mobile-adapter-layout>
</template>
<script setup lang="ts">
import MobileAdapterLayout from '@/layouts/MobileAdapterLayout.vue'
import RngHeader from '@/components/RngHeader.vue'
import { resolveImageUrl } from '@/composables/imageUtils'
import PrimaryButton from '@/components/buttons/PrimaryButton.vue'

const onGetPaymentLink = async () => {
	window.location.href = 'mailto:'
}
</script>

<style scoped lang="sass">
@use "/src/sass/abstracts/mixins" as mixins
@use "/src/sass/abstracts/variables" as variables

.subscriptions
	height: calc(100dvh - var(--tabs-height) - var(--header-height))
	display: flex
	flex-direction: column
	align-items: center
	justify-content: center

	&__top
		flex: 1
		display: flex
		flex-direction: column
		align-items: center
		justify-content: center

	&__bottom
		display: flex
		justify-content: center
		align-items: center
		margin-bottom: 48px

	&__check-spam
<<<<<<< HEAD
		@include mixins.semi-bold
		@include mixins.h8
=======
>>>>>>> develop
		color: #C9C9C9
		@include mixins.semi-bold
		@include mixins.h8


	&__img
		width: 100px
		height: 100px

		&__wrapper
			margin-bottom: 24px
			width: 157px
			height: 146px
			border-radius: 40px
			background: rgba(0, 133, 255, 0.25)
			display: flex
			justify-content: center
			align-items: center


	&__title
<<<<<<< HEAD
		@include mixins.extra-bold
		@include mixins.h6
=======
>>>>>>> develop
		color: #F0ECEC
		text-align: center
		margin-bottom: 16px
		@include mixins.extra-bold
		@include mixins.h6

	&__details
<<<<<<< HEAD
		@include mixins.semi-bold
		@include mixins.h7
=======
>>>>>>> develop
		text-align: center
		color: #F0ECEC
		margin-bottom: 24px
		margin-left: 24px
		margin-right: 24px
		@include mixins.semi-bold
		@include mixins.h7

	&__button
		width: 227px
</style>
