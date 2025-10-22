<template>
	<mobile-adapter-layout :full-width="true">
		<template #header>
			<rng-header v-if="!isDesktop" :can-go-back="true">
				<template v-slot:left>
					<div>
						<span class="p extra-bold"> Terms and conditions </span>
					</div>
				</template>
			</rng-header>
		</template>

		<settings-page-layout title="Terms and conditions">
			<article class="termsandconditions">
				<div>
					<div class="termsandconditions__items">
						<SettingItemStriga :settings="ttermAndConditionsMenu"></SettingItemStriga>
					</div>
				</div>
			</article>
		</settings-page-layout>
	</mobile-adapter-layout>
</template>

<script setup lang="ts">
import RngHeader from '@/components/RngHeader.vue'
import { SettingItemStriga } from '@/components/striga'
import { computed, onMounted } from 'vue'
import { useUserStore } from '@/stores/user.store'
import { storeToRefs } from 'pinia'
import { PdfUtils } from '@/utils'
import { useIsDesktop } from '@/composables/useIsDesktop'
import MobileAdapterLayout from '@/layouts/MobileAdapterLayout.vue'
import SettingsPageLayout from '@/components/settings/SettingsPageLayout.vue'

const { isDesktop } = useIsDesktop()

const userStore = useUserStore()
const { user } = storeToRefs(userStore)

const ttermAndConditionsMenu = computed(() => [
	{
		display: true,
		title: 'documents.termAndConditionsMenu.renegadeTerms',
		fn: () => {
			window.open(encodeURI('https://myrenegade.net/home/terms'), '_system', 'location=yes')
		},
	},
	{
		display: !!user.value?.cryptoStriga,
		title: 'documents.termAndConditionsMenu.strigaTerms',
		fn: async () => {
			await PdfUtils.downloadPDF(`${import.meta.env.VITE_API_BASE_URL}/Striga-Terms-of-Service-Co-Brand-Partners-End-Users.pdf`)
		},
	},
])

onMounted(async () => {
	await userStore.getUser()
})
</script>

<style lang="sass" scoped>
@use "/src/sass/abstracts/mixins" as mixins
<<<<<<< HEAD
@use "/src/sass/abstracts/variables" as variables"
=======
@use "/src/sass/abstracts/variables" as variables
>>>>>>> develop

.sign-up
	display: flex
	flex-direction: column

	&__terms-and-conditions
		&__title
			@include mixins.p
			@include mixins.semi-bold
<<<<<<< HEAD
			margin-bottom: 13px

		&__text
			@include mixins.h8
=======

			&
				margin-bottom: 13px

		&__text
>>>>>>> develop
			height: calc(100dvh - 300px)
			overflow-y: scroll
			margin-bottom: 16px
			@include mixins.h8
.termsandconditions
	display: flex
	flex-direction: column
	justify-content: flex-start
	padding: 0 24px 48px
	width: 100%
	height: calc(100dvh - var(--tabs-height) - var(--header-height))
	gap: 16px 17px

	&__items div:not(:last-child)
		border-bottom: 1px solid var(--new-white-less-white, rgb(240, 236, 236, 0.2))
</style>
