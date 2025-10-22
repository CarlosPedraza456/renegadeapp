<template>
	<mobile-adapter-layout>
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
				<template v-if="!isDesktop" v-slot:right>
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

					<template v-if="!passedZyptoKyc">
						<p class="init-page__title">{{ $t('initPage.start.title') }}</p>
						<p class="init-page__subtitle">{{ $t('initPage.start.subtitle') }}:</p>
					</template>
				</div>

				<div class="init-page__items">
					<div v-if="passedZyptoKyc">
						<p class="init-page__items--item__title">{{ $t('initPage.KYC.title') }}</p>
						<span class="init-page__items--item__subtitle">{{ $t('initPage.KYC.message') }}</span>
					</div>
					<div v-else class="init-page__items--item">
						<span class="h7 extra-bold">{{ $t('initPage.start.waitingList.title') }}</span>
						<InitItem @click="joinToWaitingList">
							<template #title>{{ $t('initPage.start.waitingList.join') }}</template>
							<template #subtitle>
								<div class="init-item__price">
									<span class="h6 extra-bold">
										{{ $n(0, 'eur') }}
									</span>
								</div>
								{{ $t('initPage.start.waitingList.description') }}
							</template>
						</InitItem>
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
									<span class="h8 extra-bold">/ {{ $t('initPage.start.cryptoWeb3Card.payment') }}</span>
								</div>

								<p class="h8 regular">
									{{ $t('initPage.start.cryptoWeb3Card.description') }}
								</p>
							</template>
						</InitItem>
					</div>
				</div>
			</div>
		</article>
	</mobile-adapter-layout>
</template>

<script setup lang="ts">
import NativeSettings from '@/components/general/NativeSettings.vue'
import RngHeader from '@/components/RngHeader.vue'
import InitItem from '@/components/Init/InitItem.vue'
import { useIonRouter } from '@ionic/vue'
import { requestToJoin } from '@/api/users/user'
import { useUserStore } from '@/stores/user.store'
import { onMounted, ref } from 'vue'
import { ZyptoPremiumVirtualGateway } from '@/api/zypto-premium-virtual/zypto-premium-virtual.gateway'
import { useI18n } from 'vue-i18n'
import FullScreenLoader from '@/components/general/FullScreenLoader.vue'
import { capitalizeName } from '@/composables/stringUtils'
import MobileAdapterLayout from '@/layouts/MobileAdapterLayout.vue'
import { useIsDesktop } from '@/composables/useIsDesktop'

const router = useIonRouter()

const userStore = useUserStore()

const { isDesktop } = useIsDesktop()

const isLoadingPrice = ref(true)
const passedZyptoKyc = ref(false)
const flatFee = ref('')
const { n } = useI18n()

const orderWeb3Card = () => {
	router.push({ name: 'orderVirtualWeb3Card' })
}

const joinToWaitingList = async () => {
	router.replace('/tabs/home/waiting')
	await requestToJoin()
	await userStore.fetchUser()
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

<<<<<<< HEAD
		& .h7
=======
		& .h8
>>>>>>> develop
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
		//margin-bottom: 24px

	&__title
		@include mixins.h6
		@include mixins.extra-bold

	&__subtitle
<<<<<<< HEAD
		@include mixins.h8
		@include mixins.semi-bold
=======
>>>>>>> develop
		margin-top: 8px
		@include mixins.h8
		@include mixins.semi-bold


	&__logo
		display: flex
		gap: 4px
		margin-bottom: 16px
		position: relative
		align-items: center

		&__img
			width: 38px
			height: 34px

			&--decorator-left
				position: absolute
				top: -39px
				right: 208px
				rotate: 22deg

			&--decorator-right
				position: absolute
				top: 536px
				right: -94px
				rotate: 180deg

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

			&__img
				width: 64px
				height: 55px

				&--decorator-left
					width: 80px
					height: 80px
					top: -39px
					right: 331px
					rotate: 22deg

				&--decorator-right
					width: 80px
					height: 80px
					top: 690px
					right: -160px
					rotate: 180deg

			&__title
				@include mixins.h2
				@include mixins.extra-bold

		&__title
			@include mixins.h3
			@include mixins.extra-bold

		&__subtitle
<<<<<<< HEAD
			@include mixins.h5
			@include mixins.semi-bold
=======
>>>>>>> develop
			margin-top: 24px
			@include mixins.h5
			@include mixins.semi-bold
</style>
