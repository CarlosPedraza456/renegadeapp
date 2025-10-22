<template>
	<default-page-layout>
		<template #header>
			<rng-header>
				<template v-slot:left>
					<div>
						<span class="p semi-bold">{{ $t('home.header') }}</span>
						<span class="p init-item__orange-text semi-bold"
							>{{ capitalizeName(userStore?.user?.firstName) }} {{ capitalizeName(userStore?.user?.lastName) }}</span
						>
					</div>
				</template>
				<template v-slot:right>
					<native-settings class="header__icon" />
				</template>
			</rng-header>
		</template>
		<article>
			<div class="init-page__wrapper">
				<FullScreenLoader v-model="isLoadingPrice" />
				<div class="init-page__top">
					<div class="init-page__logo">
						<img class="init-page__logo__img" src="/src/assets/images/logorng.svg" />
						<h1 class="init-page__logo__title">RENEGADE</h1>
					</div>
				</div>

				<div class="init-page__items">
					<div v-if="passedZyptoKyc">
						<p class="init-page__items--item__title">{{ $t('initPage.KYC.title') }}</p>
						<span class="init-page__items--item__subtitle">{{ $t('initPage.KYC.message') }}</span>
					</div>

					<div v-else>
						<p class="init-page__title--after">{{ $t('initPage.start.waitingList.after.congratulationsTitle') }} 🎉</p>
						<span class="init-page__items--item__subtitle">{{
							$t('initPage.start.waitingList.after.congratulationsSubtitle')
						}}</span>
					</div>

					<div class="init-page__items--item">
						<span class="h7 extra-bold">{{ $t('initPage.start.cryptoWeb3Card.title') }}</span>
						<InitItem @click="orderWeb3Card">
							<template #title>
								{{ $t('initPage.start.cryptoWeb3Card.digital') }}
								<span class="h8 init-item__orange-text">({{ $t('initPage.start.cryptoWeb3Card.popular') }})</span>
							</template>
							<template #subtitle>
								<div class="init-item__price">
									<span class="h6 extra-bold"> {{ flatFee }} </span>
									<span class="h8 extra-bold"> / {{ $t('initPage.start.cryptoWeb3Card.payment') }}</span>
								</div>

								<p class="h8 regular">
									{{ $t('initPage.start.cryptoWeb3Card.description') }}
								</p>
							</template>
						</InitItem>
					</div>

					<div class="init-page__items--item">
						<span class="h7 extra-bold">{{ $t('initPage.start.waitingList.after.titleIBAN') }}</span>
						<InitItem @click="clickStartStriga">
							<template #title>{{ $t('initPage.start.waitingList.after.account') }}</template>
							<template #subtitle>
								<div class="init-item__price">
									<span class="h6 extra-bold">
										{{ $n(0, 'usd') }}
									</span>
									<span class="h8 extra-bold"> / {{ $t('initPage.start.cryptoWeb3Card.payment') }}</span>
								</div>
								{{ $t('initPage.start.waitingList.after.description') }}
							</template>
						</InitItem>
					</div>
				</div>
			</div>
		</article>
	</default-page-layout>
</template>

<script setup lang="ts">
import NativeSettings from '@/components/general/NativeSettings.vue'
import RngHeader from '@/components/RngHeader.vue'
import DefaultPageLayout from '@/layouts/DefaultPageLayout.vue'
import InitItem from '@/components/Init/InitItem.vue'
import { useIonRouter } from '@ionic/vue'
import { useUserStore } from '@/stores/user.store'
import { onMounted, ref } from 'vue'
import { ZyptoPremiumVirtualGateway } from '@/api/zypto-premium-virtual/zypto-premium-virtual.gateway'
import { useI18n } from 'vue-i18n'
import FullScreenLoader from '@/components/general/FullScreenLoader.vue'
import { capitalizeName } from '@/composables/stringUtils'

const router = useIonRouter()

const userStore = useUserStore()

const isLoadingPrice = ref(true)
const passedZyptoKyc = ref(false)
const flatFee = ref('')
const { n } = useI18n()

const orderWeb3Card = () => {
	router.push({ name: 'orderVirtualWeb3Card' })
}

const clickStartStriga = () => {
	router.push('/tabs/striga/onboard')
}

onMounted(async () => {
	try {
		const user = await userStore.fetchUser()

		if (user.cardHolderVirtualPremium) {
			const cardHolderDetails = await ZyptoPremiumVirtualGateway.checkVirtualCardHolderStatus()

			passedZyptoKyc.value = cardHolderDetails.message === 'Approved'
		} else passedZyptoKyc.value = false

		const { amount: ourFee } = await ZyptoPremiumVirtualGateway.getOurFee()

		const {
			data: {
				create: { total_to_pay },
			},
		} = await ZyptoPremiumVirtualGateway.checkFee({
			amount: ourFee.toString(),
		})

		flatFee.value = n(Number(total_to_pay.slice(1)), 'usd')
	} finally {
		isLoadingPrice.value = false
	}
})
</script>

<style lang="sass" scoped>
@use "/src/sass/abstracts/mixins" as mixins
@use "/src/sass/abstracts/variables" as variables

.init-item

	&__orange-text
		color: variables.$orange-renegade


	&__price
		padding-bottom: 8px
		line-height: normal

		& .h6
			color: variables.$orange-renegade

		& .h8
			color: variables.$grey-4

.init-page

	&__items
		display: flex
		flex-direction: column
		gap: 1px

		&--item
			display: flex
			flex-direction: column
			gap: 12px
			margin-top: 24px

			&__title
				color: #23FC6C
				@include mixins.h6
				@include mixins.extra-bold
				@include mixins.flex-center
				line-height: normal

			&__subtitle
				color: #F0ECEC
				@include mixins.h7
				@include mixins.semi-bold
				@include mixins.flex-center
				text-align: center
				line-height: normal

	&__wrapper
		display: flex
		flex-direction: column
		width: 100%
		margin-top: 16px
		padding: 0 22px


	&__top
		display: flex
		flex-direction: column
		align-items: center

	&__title
		@include mixins.h6
		@include mixins.extra-bold
		&--after
			color: #F0ECEC
			@include mixins.extra-bold
			line-height: normal
			text-align: center
			margin-bottom: 8px

	&__subtitle
		@include mixins.h8
		@include mixins.semi-bold
		margin-top: 8px


	&__logo
		display: flex
		gap: 4px
		margin-bottom: 16px
		position: relative
		align-items: center

		&__title
			@include mixins.h4
			@include mixins.extra-bold



@include mixins.medium-huge
	.init-page
		&__wrapper
			max-width: 663px
			margin: 114px auto 0

		&__items
			gap: 24px

		&__top
			margin-bottom: 32px

		&__logo
			&__title
				@include mixins.h2
				@include mixins.extra-bold

		&__title
			@include mixins.h3
			@include mixins.extra-bold

		&__subtitle
			@include mixins.h5
			@include mixins.semi-bold
			margin-top: 24px
</style>
