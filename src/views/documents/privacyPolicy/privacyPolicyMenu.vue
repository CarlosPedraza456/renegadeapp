<template>
	<default-page-layout>
		<template #header>
			<rng-header :can-go-back="true">
				<template v-slot:left>
					<div>
						<span class="p extra-bold">Privacy policy</span>
					</div>
				</template>
			</rng-header>
		</template>

		<article class="privacy-policy">
			<div class="privacy-policy__items"><SettingItemStriga :settings="privacyPolicyMenu"></SettingItemStriga></div>
		</article>
	</default-page-layout>
</template>

<script setup lang="ts">
import DefaultPageLayout from '@/layouts/DefaultPageLayout.vue'
import RngHeader from '@/components/RngHeader.vue'
import { SettingItemStriga } from '@/components/striga'
import { onMounted, ref } from 'vue'
import { PdfUtils } from '@/utils'
import { useUserStore } from '@/stores/user.store'
import { storeToRefs } from 'pinia'

const userStore = useUserStore()
const { user } = storeToRefs(userStore)

const privacyPolicyMenu = ref([
	{
		display: true,
		title: 'documents.privacyPolicyMenu.renegadePolicy',
		fn: () => {
			window.open(encodeURI('https://myrenegade.net/home/privacy'), '_system', 'location=yes')
		},
	},
	{
		display: !!user.value?.cryptoStriga,
		title: 'documents.privacyPolicyMenu.strigaPolicy',
		fn: async () => {
			await PdfUtils.downloadPDF(`${import.meta.env.VITE_API_BASE_URL}/Striga-PP.pdf`)
		},
	},
])

onMounted(async () => {
	await userStore.getUser()
})
</script>

<style lang="sass" scoped>
@use "/src/sass/abstracts/mixins" as mixins
@use "/src/sass/abstracts/variables" as variables


.privacy-policy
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
