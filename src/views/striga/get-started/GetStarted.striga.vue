<template>
	<default-page-layout>
		<template #header>
			<rng-header>
				<template v-slot:left>
					<div>
						<span class="p extra-bold">{{ $t('home.header') }}</span>
						<span class="p home__name extra-bold">{{ user?.firstName }}</span>
					</div>
				</template>
			</rng-header>
		</template>

		<article class="home">
			<div class="get-started">
				<img class="get-started__icon" :src="resolveImageUrl('bank.svg')" />
				<h1 class="get-started__title">{{ $t('getStarted.title') }}</h1>
				<p class="get-started__description">{{ $t('getStarted.description') }}</p>

				<primary-button :loading="isLoading" :disabled="isLoading" @click="onClick">
					{{ $t('getStarted.action') }}
				</primary-button>
			</div>
		</article>
	</default-page-layout>
</template>
<script setup lang="ts">
import DefaultPageLayout from '@/layouts/DefaultPageLayout.vue'
import RngHeader from '@/components/RngHeader.vue'
import { useUserStore } from '@/stores/user.store'
import { storeToRefs } from 'pinia'
import PrimaryButton from '@/components/buttons/PrimaryButton.vue'
import { ref } from 'vue'
import { StrigaWalletGateway } from '@/api/striga'
import { useIonRouter } from '@ionic/vue'
import { resolveImageUrl } from '@/composables/imageUtils'
import { useStriga } from '@/stores/striga.store'

const isLoading = ref<boolean>(false)

const router = useIonRouter()

const strigaStore = useStriga()
const userStore = useUserStore()
const { user } = storeToRefs(userStore)

const onClick = async () => {
	isLoading.value = true
	try {
		await StrigaWalletGateway.create()

		await userStore.fetchUser()

		await strigaStore.load(true)

		if (user.value?.cryptoStriga?.externalWalletId) router.push('/tabs/home')
	} finally {
		isLoading.value = false
	}
}
</script>

<style lang="sass" scoped>
@use "/src/sass/abstracts/mixins" as mixins
@use "/src/sass/abstracts/variables" as variables


.home
	display: flex
	flex-direction: column
	justify-content: center
	align-items: center
	padding: 0 24px 48px
	width: 100%
	height: calc(100dvh - var(--tabs-height) - var(--header-height))

	&__name
		color: variables.$orange-renegade

	&__card
		display: flex
		flex-direction: column
		justify-content: center
		gap: 8px

		&--tools
			display: flex
			justify-content: space-between

.get-started
	border-radius: 8px
	border: 0.5px solid var(--Card-strokes, rgba(183, 159, 250, 0.28))
	background: var(--card-background, rgba(0, 133, 255, 0.17))
	backdrop-filter: blur(5px)
	padding: 26px
	display: flex
	justify-content: center
	align-items: center
	flex-direction: column

	&__icon
		margin-bottom: 21px

	&__title
		color: var(--White-less-white, var(--new-white-less-white, #F0ECEC)) !important
		font-family: Satoshi, sans-serif !important
		font-size: 19px !important
		font-style: normal !important
		font-weight: 500 !important
		line-height: 140% !important
		margin-bottom: 8px

	&__description
		color: var(--Grey-4, #C9C9C9) !important
		text-align: center !important
		font-family: Satoshi, sans-serif !important
		font-style: normal !important
		font-weight: 400 !important
		line-height: 160% !important
		margin-bottom: 17px
</style>
