<template>
	<form-page-layout>
		<LogInWrapper>
			<template v-slot:form>
				<div class="log-in__wrapper">
					<h1 class="log-in__choose">{{ $t('chooseYourLanguage.title') }}</h1>

					<p class="log-in__list_of_language">{{ $t('chooseYourLanguage.description') }}</p>

					<FormKit id="choose-language" ref="form$" type="form" @submit.prevent>
						<FormKit
							:label="$t('commons.language')"
							:options="languageList"
							:value="currentLanguageLabel"
							@input="(value) => changeLanguage(value)"
							:placeholder="`${$t('chooseYourLanguage.selectLanguage')}`"
							name="language"
							type="dropdownMenu"
							validation="required" />
					</FormKit>
				</div>
			</template>

			<template v-slot:action>
				<div class="log-in__wrapper">
					<primary-button class="log-in__next" @click="onNext"> {{ $t('commons.next') }}</primary-button>
				</div>
			</template>
		</LogInWrapper>
	</form-page-layout>
</template>
<script lang="ts" setup>
import LogInWrapper from '@/components/log-in/LogInWrapper.vue'
import PrimaryButton from '@/components/buttons/PrimaryButton.vue'
import { computed, ref } from 'vue'
import { Language } from '@/models/commons/User'
import { useIonRouter } from '@ionic/vue'
import { useI18n } from 'vue-i18n'
import FormPageLayout from '@/layouts/FormPageLayout.vue'
import { availableLanguages } from '@/main'
import logger from '@/config/loggers'

interface IState {
	language?: Language
}

const router = useIonRouter()
const { locale } = useI18n()

const form$ = ref<{ validate: () => Promise<void>; invalid: boolean; data: IState } | null>(null)
const languageList = computed(() => availableLanguages.value.map((lang) => lang.label))
const currentLanguageLabel = computed(() => availableLanguages.value.find((lang) => lang.value === locale.value)?.label)

const changeLanguage = (langLabel: string) => {
	const selectedLanguage = availableLanguages.value.find((lang) => lang.label === langLabel)
	if (!selectedLanguage) return logger.error(`Invalid language: ${langLabel}`)

	localStorage.setItem('lang', selectedLanguage.value)
	locale.value = selectedLanguage.value
}

const onNext = async () => {
	const { language } = form$?.value?.node?.value || currentLanguageLabel.value
	if (!language) return

	changeLanguage(language)
	router.replace({ name: 'LogIn' })
}
</script>

<style lang="sass" scoped>
@use "/src/sass/abstracts/mixins" as mixins
@use "/src/sass/abstracts/variables" as variables


.log-in
	padding: 0 24px
	&__wrapper


	&__choose
<<<<<<< HEAD
		@include mixins.h6
=======
>>>>>>> develop
		margin-bottom: 58px
		text-align: center
		line-height: 30px
		@include mixins.h5

	&__list_of_language
		display: none



@include mixins.medium-huge

	.log-in
		&__choose
<<<<<<< HEAD
			@include mixins.h2
=======
>>>>>>> develop
			margin-bottom: 8px
			text-align: left
			@include mixins.h2


		&__list_of_language
<<<<<<< HEAD
			@include mixins.h7
=======
>>>>>>> develop
			display: block
			color: #C9C9C9
			margin-bottom: 32px
			@include mixins.h7

		&__logo_wrapper
			display: none

		&__next
			margin-top: 48px

//@media (max-width: 360px)
//	.log-in
//		&__choose
//			font-size: 20px !important
</style>
