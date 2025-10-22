<template>
	<mobile-adapter-layout>
		<main class="hosted-cards-page">
			<section class="hosted-cards-page__title">
				<p class="h6 semi-bold">{{ $t('hostedCards.takingYouToTheCardsSection') }}</p>
				<p class="h7">{{ $t('hostedCards.redirecting') }}</p>
			</section>

			<section class="hosted-cards-page__icon icon-route"></section>

			<p class="h7">{{ $t('hostedCards.takingTooLong') }}</p>

			<primary-button @click="openHostedCards">{{ $t('hostedCards.redirectToCards') }}</primary-button>
		</main>
	</mobile-adapter-layout>
</template>

<script lang="ts" setup>
import { Browser } from '@capacitor/browser'
import { onMounted } from 'vue'
import { HostedCardsApi } from '@/api/striga/HostedCards.api'
import { useUserStore } from '@/stores/user.store'
import MobileAdapterLayout from '@/layouts/MobileAdapterLayout.vue'
import PrimaryButton from '@/components/buttons/PrimaryButton.vue'

const userStore = useUserStore()

async function getHostedCardsSessionId() {
	return await HostedCardsApi.getHostedCardSession()
}

const openHostedCards = async () => {
	const sessionId = (await getHostedCardsSessionId()).sessionId
	const userId = userStore.user?.cryptoStriga?.externalUserId

	const baseUrl = import.meta.env.VITE_STRIGA_HOSTED_CARDS_URL
	const applicationId = import.meta.env.VITE_STRIGA_APPLICATION_ID
	const uiSecret = import.meta.env.VITE_STRIGA_UI_SECRET

	await Browser.open({
		url: `${baseUrl}?sessionId=${sessionId}&userId=${userId}&applicationId=${applicationId}&uiSecret=${uiSecret}`,
		presentationStyle: 'popover',
	})
}

onMounted(() => {
	openHostedCards()
})
</script>

<style lang="sass" scoped>
@use "/src/sass/abstracts/mixins" as mixins
@use "/src/sass/abstracts/variables" as variables

.hosted-cards-page
<<<<<<< HEAD
	@include mixins.flex-center
=======
>>>>>>> develop
	flex-direction: column
	gap: 24px
	padding: var(--screen-padding)
	height: 100dvh
	@include mixins.flex-center

	&__title
		display: flex
		flex-direction: column
		gap: 8px

	&__icon
<<<<<<< HEAD
		@include mixins.flex-center
=======
>>>>>>> develop
		width: 110px
		height: 110px
		background: variables.$background-card
		border-radius: 32px
		font-size: 61px
		@include mixins.flex-center
</style>
