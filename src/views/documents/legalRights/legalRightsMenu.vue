<template>
	<default-page-layout>
		<template #header>
			<rng-header :can-go-back="true">
				<template v-slot:left>
					<div>
						<span class="p extra-bold">Legal rights</span>
					</div>
				</template>
			</rng-header>
		</template>

		<article class="legalRights">
			<div class="legalRights__items"><SettingItemStriga :settings="legalRightsMenu"></SettingItemStriga></div>
		</article>
	</default-page-layout>
</template>

<script setup lang="ts">
import DefaultPageLayout from '@/layouts/DefaultPageLayout.vue'
import RngHeader from '@/components/RngHeader.vue'
import { SettingItemStriga } from '@/components/striga'
import { ref } from 'vue'

const navigateToLinkGeneral = () => {
	window.open(encodeURI('https://myrenegade.net/home/general'), '_system', 'location=yes')
}

const navigateToLinkImpersonationPolicy = () => {
	window.open(encodeURI('https://myrenegade.net/home/impersonation'), '_system', 'location=yes')
}

const legalRightsMenu = ref([
	{
		display: true,
		title: 'documents.legalRightsMenu.general',
		fn: navigateToLinkGeneral,
		// fn: goToKycSettings,
	},
	{
		display: true,
		title: 'documents.legalRightsMenu.impersonationPolicy',
		fn: navigateToLinkImpersonationPolicy,
		// fn: goToKycSettings,
	},
])
</script>

<style lang="sass" scoped>
@use "/src/sass/abstracts/mixins" as mixins
@use "/src/sass/abstracts/variables" as variables


.legalRights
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
