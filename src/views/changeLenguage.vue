<template>
	<mobile-adapter-layout :full-width="true">
		<template #header>
			<rng-header v-if="!isDesktop" can-go-back>
				<template v-slot:left>
					<div>
						<span class="p extra-bold">{{ $t('changelenguage.title') }}</span>
					</div>
				</template>
			</rng-header>
		</template>

		<settings-page-layout title="Change language">
			<article class="changelenguage">
				<section class="changelenguage_form">
					<p class="regular h7">{{ $t('changelenguage.header') }}</p>

					<FormKit
						:type="'dropdownMenu' as any"
						:label="$t('commons.language')"
						:options="languageOptions"
						v-model="draftLanguage"
						:key="draftLanguage"
						@input="onSelectChange"
						:placeholder="`${$t('chooseYourLanguage.selectLanguage')}`"
						name="language"
						validation="required" />
				</section>
			</article>

<<<<<<< HEAD
			<modal-with-header :is-modal-opened="isModalOpened" @closeModal="handleCancel" :custom-styles="true" >
=======
			<modal-with-header :is-modal-opened="isModalOpened" :custom-styles="true" @close-modal="handleCancel">
>>>>>>> develop
				<template #header>
					<h6>{{ $t('changelenguage.title') }}</h6>
				</template>
				<template #content>
					<article class="update-lenguage">
						<span class="h7 regular">{{ $t('changelenguage.modalheader') }}</span>
						<div class="buttons">
							<secondary-button @click="handleCancel">
								{{ $t('commons.cancel') }}
							</secondary-button>
							<primary-button @click="confirmChange">
								{{ $t('changelenguage.title') }}
							</primary-button>
						</div>
					</article>
				</template>
			</modal-with-header>
		</settings-page-layout>
	</mobile-adapter-layout>
</template>

<script lang="ts" setup>
import MobileAdapterLayout from '@/layouts/MobileAdapterLayout.vue'
import PrimaryButton from '@/components/buttons/PrimaryButton.vue'
import RngHeader from '@/components/RngHeader.vue'
import ModalWithHeader from '@/components/modals/ModalWithHeader.vue'
import SecondaryButton from '@/components/buttons/SecondaryButton.vue'
import SettingsPageLayout from '@/components/settings/SettingsPageLayout.vue'
import { computed, ref, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import { availableLanguages } from '@/main'
import { useIsDesktop } from '@/composables/useIsDesktop'

const { isDesktop } = useIsDesktop()
const { locale } = useI18n()
const isModalOpened = ref(false)

const currentLanguageLabel = computed(() => availableLanguages.value.find((lang) => lang.value === locale.value)?.label || '')

const committedLanguage = ref<string>(locale.value)
const draftLanguage = ref<string>(currentLanguageLabel.value)
const prevLanguage = ref<string>(currentLanguageLabel.value)

const languageOptions = computed(() => availableLanguages.value.map((language) => language.label))



watch(locale, (val) => {
	const newLabel = availableLanguages.value.find((lang) => lang.value === val)?.label || ''
	committedLanguage.value = val
	draftLanguage.value = newLabel
	prevLanguage.value = newLabel
})

function onSelectChange(value: unknown): void {
	if (typeof value === 'string') {
		const selectedLanguage = availableLanguages.value.find((lang) => lang.label === value)
		if (selectedLanguage) {
			prevLanguage.value = draftLanguage.value
			draftLanguage.value = selectedLanguage.label
			isModalOpened.value = true
		}
	}
}

function handleCancel() {
	isModalOpened.value = false
	draftLanguage.value = prevLanguage.value
}

function confirmChange() {
	isModalOpened.value = false
	const selectedLanguage = availableLanguages.value.find((lang) => lang.label === draftLanguage.value)
	if (selectedLanguage) {
		committedLanguage.value = selectedLanguage.value
		locale.value = selectedLanguage.value
		localStorage.setItem('lang', selectedLanguage.value)
		prevLanguage.value = selectedLanguage.label
	}
}
</script>

<style lang="sass" scoped>
@use "/src/sass/abstracts/mixins" as mixins
@use "/src/sass/abstracts/variables" as variables

.buttons
  padding: 0 8px
  display: grid
  grid-template-columns: 1fr 1fr
  width: 100%
  gap: 16px

.update-lenguage
  display: grid
  grid-template-rows: 1fr auto
  justify-items: center
  gap: 24px
  padding-top: 23px
  padding: 23px 30px 0px 30px

.changelenguage
  display: grid
  grid-template-rows: 1fr auto
  padding: 0 24px 48px
  height: calc(100dvh - var(--tabs-height) - var(--header-height))

  &_form
    display: flex
    flex-direction: column
    gap: 24px


:deep(.base-modal)
  min-height: 257px !important
</style>
