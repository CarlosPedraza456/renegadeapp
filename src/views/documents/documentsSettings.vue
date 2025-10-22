<template>
	<mobile-adapter-layout :full-width="true">
		<template #header>
			<rng-header v-if="!isDesktop" :can-go-back="true">
				<template v-slot:left>
					<div>
						<span class="p extra-bold"> {{ $t('strigaSettings.title.documents') }} </span>
					</div>
				</template>
			</rng-header>
		</template>

		<settings-page-layout title="Documents">
			<article class="documents">
				<div class="documents__items">
					<SettingItemStriga :settings="documentssMenu"></SettingItemStriga>
				</div>
			</article>
		</settings-page-layout>
	</mobile-adapter-layout>
</template>

<script setup lang="ts">
import RngHeader from '@/components/RngHeader.vue'
import { SettingItemStriga } from '@/components/striga'
import { useIonRouter } from '@ionic/vue'
import { ref } from 'vue'
import MobileAdapterLayout from '@/layouts/MobileAdapterLayout.vue'
import { useIsDesktop } from '@/composables/useIsDesktop'
import SettingsPageLayout from '@/components/settings/SettingsPageLayout.vue'

const { isDesktop } = useIsDesktop()

const router = useIonRouter()

function goToTermsAndConditionsMenu() {
	router.push('/tabs/settings/documents/termsandconditions')
}

function goToPrivacyPolicyMenu() {
	router.push('/tabs/settings/documents/privacypolicy')
}

function goToLegalRightsMenu() {
	router.push('/tabs/settings/documents/legalrights')
}

const documentssMenu = ref([
	{
		display: true,
		title: 'documents.documentsMenu.termAndConditions',
		fn: goToTermsAndConditionsMenu,
	},
	{
		display: true,
		title: 'documents.documentsMenu.privacyPolicy',
		fn: goToPrivacyPolicyMenu,
	},
	{
		display: true,
		title: 'documents.documentsMenu.legalRights',
		fn: goToLegalRightsMenu,
	},
])
</script>

<style lang="sass" scoped>
@use "/src/sass/abstracts/mixins" as mixins
@use "/src/sass/abstracts/variables" as variables


.documents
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
