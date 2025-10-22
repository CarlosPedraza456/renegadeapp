<template>
	<default-page-layout>
		<template #header>
			<rng-header :can-go-back="true">
				<template v-slot:left>
					<div>
						<span class="p extra-bold"> {{$t('strigaSettings.title.documents')}} </span>
					</div>
				</template>
			</rng-header>
		</template>

		<article class="settings">
			<div class="settings__items"><SettingItemStriga :settings="documentssMenu"></SettingItemStriga></div>
		</article>
	</default-page-layout>
</template>

<script setup lang="ts">
import DefaultPageLayout from '@/layouts/DefaultPageLayout.vue'
import RngHeader from '@/components/RngHeader.vue'
import { SettingItemStriga } from '@/components/striga'
import { useUserStore } from '@/stores/user.store'
import { storeToRefs } from 'pinia'
import { onIonViewDidEnter, useIonRouter } from '@ionic/vue'
import { ref } from 'vue'
const router = useIonRouter()
const userStore = useUserStore()
const { user } = storeToRefs(userStore)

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


.settings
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
