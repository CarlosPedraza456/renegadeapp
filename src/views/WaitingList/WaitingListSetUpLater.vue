<template>
	<mobile-adapter-layout>
		<template #header>
			<rng-header>
				<template v-slot:left>
					<span class="p regular">{{ $t('home.header') }}</span
					><span class="p extra-bold">{{ capitalizeName(userStore?.user?.firstName) }}</span>
				</template>

				<template v-if="!isDesktop" v-slot:right>
					<native-settings class="header__icon" />
				</template>
			</rng-header>
		</template>
		<article class="init-page__wrapper">
			<div class="init-page__top">
				<div class="init-page__logo">
					<img class="init-page__logo__img" src="/src/assets/images/logorng.svg" />
					<h1 class="init-page__logo__title">RENEGADE</h1>
				</div>

				<p class="init-page__title">{{ $t('initPage.title') }}</p>
				<p class="init-page__subtitle">{{ $t('initPage.subtitle') }}😎</p>
				<p class="init-page__subtitle">{{ $t('initPage.subtitle2') }}</p>
			</div>
		</article>
	</mobile-adapter-layout>
</template>

<script setup lang="ts">
import { useUserStore } from '@/stores/user.store'
import { onMounted } from 'vue'
import NativeSettings from '@/components/general/NativeSettings.vue'
import RngHeader from '@/components/RngHeader.vue'
import { capitalizeName } from '@/composables/stringUtils'
import MobileAdapterLayout from '@/layouts/MobileAdapterLayout.vue'
import { useIsDesktop } from '@/composables/useIsDesktop'

const userStore = useUserStore()

const { isDesktop } = useIsDesktop()

onMounted(async () => {
	await userStore.getUser()
})
</script>

<style lang="sass" scoped>
@use "/src/sass/abstracts/mixins" as mixins
@use "/src/sass/abstracts/variables" as variables

:deep(ion-content)
	--overflow: hidden

:deep(.header__wrapper--left)
	gap: 10px

.init-page

	&__top
		display: flex
		flex-direction: column
		align-items: center
		gap: 16px
		margin: 0 24px


	&__wrapper
		display: flex
		flex-direction: column
		align-items: center
		justify-content: center
		gap: 16px
		width: 100%
		height: calc(100dvh - var(--screen-bottom-padding) - var(--tabs-height) - 110px)

	&__title
		@include mixins.h6
		@include mixins.extra-bold
		max-width: 400px
		text-align: center
		line-height: normal


	&__subtitle
		@include mixins.h7
		@include mixins.semi-bold
		max-width: 400px
		text-align: center
		line-height: normal

	&__logo
		display: flex
		gap: 4px
		position: relative
		align-items: center

		&__img
			width: 38px
			height: 34px

		&__title
			@include mixins.h4
			@include mixins.extra-bold


@include mixins.medium-huge
	.init-page

		&__buttons
			width: 318px
			gap: 32px

			&__item
				@include mixins.p

		&__wrapper
			gap: 24px

		&__title
			@include mixins.h3
			@include mixins.extra-bold
			max-width: 410px

		&__subtitle
			@include mixins.h5
			@include mixins.semi-bold
			margin-top: 24px
			max-width: 522px

		&__top
			margin-bottom: 32px

		&__logo

			&__img
				width: 64px
				height: 55px

			&__title
				@include mixins.h2
				@include mixins.extra-bold

.header__icon
	cursor: pointer
	transition: opacity 0.2s ease

	&:hover
		opacity: 0.7
</style>
