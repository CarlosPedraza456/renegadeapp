<template>
	<mobile-adapter-layout>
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
		<article>
			<!--			<ibanSwitcher class="outside-sepa__iban-switcher" :is-loading="false"></ibanSwitcher>-->
			<div class="outside-sepa">
				<div class="outside-sepa__change-locations">
					<img class="outside-sepa__change-locations__icon" :src="resolveImageUrl('outside-sepa/warning.svg')" />
					<p class="outside-sepa__change-locations__title">{{ $t('outsideSEPA.title') }}</p>
					<p class="outside-sepa__change-locations__subtitle">{{ $t('outsideSEPA.subtitle') }}</p>
					<primary-button @click="goToChangeLocation">
						{{ $t('outsideSEPA.changeLocation') }}
					</primary-button>
				</div>
			</div>
		</article>
	</mobile-adapter-layout>
</template>
<script setup lang="ts">
import RngHeader from '@/components/RngHeader.vue'
import { useUserStore } from '@/stores/user.store'
import { storeToRefs } from 'pinia'
import { useIonRouter } from '@ionic/vue'
import PrimaryButton from '@/components/buttons/PrimaryButton.vue'
import { resolveImageUrl } from '@/composables/imageUtils'
import { onMounted } from 'vue'
import { WaitingStatus } from '@/models/commons/User'
import MobileAdapterLayout from '@/layouts/MobileAdapterLayout.vue'

const router = useIonRouter()

const userStore = useUserStore()
const { user } = storeToRefs(userStore)

const goToChangeLocation = () => {
	router.push('/tabs/striga/edit-user')
}

onMounted(async () => {
	await userStore.fetchUser()

	const user = await userStore.fetchUser()

	if (user?.cryptoStriga) {
		router.replace('/tabs/home')
		return
	}

	if (user?.waiting === WaitingStatus.NOT_JOINED) router.replace('/tabs/home/init')
	if (user?.waiting === WaitingStatus.REQUESTED_TO_JOIN) router.replace('/tabs/home/waiting')
})
</script>

<style lang="sass" scoped>
@use "/src/sass/abstracts/mixins" as mixins
@use "/src/sass/abstracts/variables" as variables


.outside-sepa
	display: flex
	flex-direction: column
	justify-content: center
	align-items: center
	padding: 0 24px 48px
	width: 100%
	height: calc(100dvh - var(--tabs-height) - var(--header-height))
	gap: 40px 17px

	&__iban-switcher
		margin-left: 24px

	&__change-locations
		display: flex
		flex-direction: column
		align-items: center
		border-radius: 8px
		border: 0.5px solid var(--Card-strokes, rgba(183, 159, 250, 0.28))
		background: var(--card-background, rgba(0, 133, 255, 0.17))
		backdrop-filter: blur(5px)
		padding: 26.5px 26px
		width: 100%

		&__icon
			width: 48px
			height: 48px
			margin-bottom: 21.5px

		&__title
			color: var(--White-less-white, var(--new-white-less-white, #F0ECEC)) !important
			text-align: center !important
			font-family: Inter, sans-serif !important
			font-size: 14px !important
			font-style: normal !important
			font-weight: 500 !important
			line-height: 140% !important
			margin-bottom: 8px

		&__subtitle
			color: var(--Grey-4, #C9C9C9) !important
			text-align: center !important
			font-family: Satoshi, sans-serif !important
			font-size: 12px !important
			font-style: normal !important
			font-weight: 400 !important
			line-height: normal !important
			margin-bottom: 37px

	&__card__tools
		display: flex
		justify-content: flex-end

	&__tabs
		display: grid
		grid-template-columns: 1fr 1fr
		row-gap: 17px
		column-gap: 16px


.tools
	&__balance
		display: flex
		gap: 8px
		align-items: center
		&_text
			color: #FFF
			text-align: center !important
			font-family: Satoshi, sans-serif !important
			font-size: 14px !important
			font-style: normal !important
			font-weight: 500 !important
			line-height: normal !important
</style>
