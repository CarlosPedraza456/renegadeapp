<template>
	<mobile-adapter-layout>
		<template #header>
			<rng-header can-go-back>
				<template v-slot:left>
					<p class="extra-bold">{{ $t('subscriptions.header') }}</p>
				</template>
			</rng-header>
		</template>

		<swiper-container
			ref="slider"
			class="subscriptions"
			:space-between="8"
			centered-slides
			:slides-per-view="sliderRatio"
			@swiperslidechange="({ detail }) => (swiperIndex = detail[0].realIndex)">
			<swiper-slide class="subscriptions__slide" v-for="squad in squads" :key="squad?.card?.squad">
				<section class="subscriptions__card">
					<div class="subscriptions__card--img">
						<img class="subscriptions__card--ring" src="/src/assets/images/card-elipsis.svg" />
						<img :src="`/src/assets/images/cards/card-${squad.card.squad.toLowerCase()}.webp`" />
					</div>

					<h6 class="subscriptions__card--name extra-bold">{{ squad.card.squad }}</h6>
				</section>

				<section class="subscriptions__pricing">
					<h3 class="semi-bold">{{ $n(squad?.card?.price || 0, 'eur') }}</h3>
					<span class="h7 semi-bold">{{ $t(`periodicity.${squad?.card?.periodicity}`) }}</span>
				</section>

				<base-card class="subscriptions__info">
					<img class="subscriptions__info--badge" :src="`/src/assets/images/badges/${squad.card.squad}.svg`" />
					<section class="subscriptions__info--features">
						<section class="subscriptions__info--feature" v-for="info of squad.info" :key="info.title">
							<div class="bullet-check icon-simple-check"></div>

							<div class="subscriptions__info--feature-info">
								<span class="h7 extra-bold">{{ $t(info.title) }}</span>
								<span class="h8 semi-bold">{{ $t(info.content) }}</span>
							</div>
						</section>
					</section>
					<primary-button @click="goToPayments(squad)" class="subscriptions__info--button">
						{{ $t(`subscriptions.${squad.card.squad.toLowerCase()}.button`) }}
					</primary-button>
				</base-card>
			</swiper-slide>
		</swiper-container>
	</mobile-adapter-layout>
</template>

<script setup lang="ts">
import MobileAdapterLayout from '@/layouts/MobileAdapterLayout.vue'
import { computed, onMounted, ref } from 'vue'
import { ISquadInfo } from '@/models/commons/ISquadInfo'
import { Squads } from '@/models/commons/Squads.enum'
import { Periodicity } from '@/models/commons/Periodicity.enum'
import PrimaryButton from '@/components/buttons/PrimaryButton.vue'
import BaseCard from '@/components/cards/BaseCard.vue'
import RngHeader from '@/components/RngHeader.vue'
import { useCssVar, useWindowSize } from '@vueuse/core'
import { SubscriptionsApi } from '@/api/subscriptions/subscriptions.api'
import { useUserStore } from '@/stores/user.store'
import { WaitingStatus } from '@/models/commons/User'
import { useIonRouter } from '@ionic/vue' //composables

//stores
const userStore = useUserStore()

//composables
const { width } = useWindowSize()
const desktopBreakpoint = useCssVar('--breakpoints-medium-number')

const router = useIonRouter()

// variables
const swiperIndex = ref(0)

const squads = ref<ISquadInfo[]>([
	{
		card: {
			squad: Squads.EXPLORER,
			price: 199,
			periodicity: Periodicity.ONE_TIME,
		},
		info: [
			{
				title: 'subscriptions.explorer.info.1.title',
				content: 'subscriptions.explorer.info.1.content',
			},
			{
				title: 'subscriptions.explorer.info.2.title',
				content: 'subscriptions.explorer.info.2.content',
			},
			{
				title: 'subscriptions.explorer.info.3.title',
				content: 'subscriptions.explorer.info.3.content',
			},
		],
	},
])

// computeds
const sliderRatio = computed(() => {
	// hardoced padding due to vueuse not refreshing css vars on breakpoint changes
	const screenPadding = ref(width.value > desktopBreakpoint.value ? 64 : 24)

	const maxWidthThreshold = ref(width.value > desktopBreakpoint.value ? 650 + screenPadding.value * 2 : width.value)
	const screenWidth = ref(width.value <= maxWidthThreshold.value ? width.value : maxWidthThreshold.value)

	return screenWidth.value / (screenWidth.value - screenPadding.value * 2)
})

const goToPayments = (squad: ISquadInfo) => {
	if (squad.card.periodicity === Periodicity.ONE_TIME) router.push('/tabs/subscriptions/one-time')
	else router.push('/tabs/subscriptions/mail')
}

// lifecycles
onMounted(async () => {
	await userStore.getUser()
	if (userStore.user.waiting === WaitingStatus.JOINED) squads.value = await SubscriptionsApi.getSubscriptionsDetails()
})
</script>

<style scoped lang="sass">
@use "/src/sass/abstracts/mixins" as mixins
@use "/src/sass/abstracts/variables" as variables

.subscriptions
	height: calc(100dvh - var(--header-height))

	&__slide
		display: flex
		flex-direction: column
		gap: 8px

	&__card
<<<<<<< HEAD
		@include mixins.flex-center
=======
>>>>>>> develop
		flex-direction: column
		gap: 24px
		@include mixins.flex-center

		&--img
<<<<<<< HEAD
			@include mixins.flex-center
=======
>>>>>>> develop
			padding-top: 24px
			position: relative
			@include mixins.flex-center

		&--ring
			position: absolute
			height: 100%

		&--name
			text-align: center
			color: variables.$orange-renegade

	&__pricing
<<<<<<< HEAD
		@include mixins.flex-center
=======
>>>>>>> develop
		flex-direction: column
		padding-bottom: 8px
		@include mixins.flex-center

		& .h7
			color: variables.$purple-1

	&__info-wrapper
		position: relative


	&__info
		display: flex
		justify-content: flex-start
		gap: 32px
		flex-direction: column
		height: fit-content

		&--badge
			position: absolute
			top: -24px
			right: 0
			z-index: 1

		&--features
			display: flex
			gap: 32px
			justify-content: flex-start
			flex-direction: column
			overflow: auto

		&--feature
<<<<<<< HEAD
			@include mixins.flex-center
=======
>>>>>>> develop
			justify-content: flex-start
			gap: 8px
			@include mixins.flex-center

			& .bullet-check
<<<<<<< HEAD
				@include mixins.flex-center
=======
>>>>>>> develop
				margin-top: 8px
				border-radius: 100%
				font-size: 11px
				min-width: 28px
				width: 28px
				height: 28px
				background: #0085FF40
				@include mixins.flex-center

		&--feature-info
			display: flex
			flex-direction: column
			gap: 4px

			& .h8
				line-height: 16.85px

@media all and (max-height: 740px)
	.subscriptions__info--features
		max-height: 137px
</style>
