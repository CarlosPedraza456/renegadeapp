<template>
	<mobile-adapter-layout>
		<template #header>
			<rng-header can-go-back>
				<template v-slot:left>
					<p class="extra-bold">{{ $t('priorityPass.introPage.backButton') }}</p>
				</template>
			</rng-header>
		</template>

		<article class="main-welcome">
			<div class="main-welcome__top">
				<img src="@/assets/images/welcomePriorityPass.svg" />
				<span class="h5 extra-bold">{{ $t('priorityPass.introPage.title') }}</span>
				<p class="main-welcome_text p">
					{{ $t('priorityPass.introPage.description') }}
				</p>
				<p class="main-welcome_text h7">{{ $t('priorityPass.introPage.description2') }}</p>
				<span class="main-welcome_terms"
					>{{ $t('priorityPass.introPage.description3') }}
					<a target="_blank" href="https://www.prioritypass.com/conditions-of-use" class="main-welcome_terms_color">
						{{ $t('priorityPass.introPage.linkTermsAndConditions') }}</a
					></span
				>
			</div>

			<div class="main-welcome__botton">
				<PrimaryButton @click="goToLinkCardForm" class="main-welcome_boton">{{
					$t('priorityPass.introPage.linkCard')
				}}</PrimaryButton>
				<span @click="goToHomePage" class="h7 extra-bold">{{ $t('priorityPass.introPage.close') }}</span>
			</div>
		</article>
	</mobile-adapter-layout>
</template>

<script setup lang="ts">
import PrimaryButton from '@/components/buttons/PrimaryButton.vue'
import RngHeader from '@/components/RngHeader.vue'
import MobileAdapterLayout from '@/layouts/MobileAdapterLayout.vue'

import { useIonRouter } from '@ionic/vue'

const router = useIonRouter()

const goToHomePage = () => {
	router.push({ name: 'home' })
}

const goToLinkCardForm = () => {
	router.push({ name: 'prioritypasscard' })
}
</script>

<style scoped lang="sass">
<<<<<<< HEAD
@use "../../sass/abstracts/variables" as variables
@use "../../sass/abstracts/mixins" as mixins
=======
@use "/src/sass/abstracts/mixins" as mixins
@use "/src/sass/abstracts/variables" as variables
>>>>>>> develop

.main-welcome
	display: flex
	width: 100%
	align-items: center
	flex-direction: column
	justify-content: space-between
	gap: 24px
	padding: 6px 16px 16px 16px
	position: relative
	min-height: calc(100dvh - var(--tabs-height) - var(--screen-bottom-padding) - 60px)
	&__top
		display: flex
		align-items: center
		flex-direction: column
		gap: 24px
	&__botton
		width: 100%
		display: flex
		align-items: center
		flex-direction: column
		gap: 24px
	&_terms
		font-family: Satoshi, serif
		font-weight: 500
		font-style: italic
		font-size: 12px
		line-height: 22px
		letter-spacing: 0
		text-align: center
		&_color
			color: rgba(0, 133, 255, 1)
			cursor: pointer
			text-decoration: underline

	&_text
		font-weight: 500
		font-size: 16px
		line-height: 22px
		letter-spacing: 0
		text-align: center
	&_img
		width: 186px
		height: 236px
</style>
