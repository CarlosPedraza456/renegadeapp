<template>
	<mobile-adapter-layout>
		<template #header>
			<rng-header can-go-back>
				<template v-slot:left>
					<p class="extra-bold">{{ $t('priorityPass.helpCentre.backButton') }}</p>
				</template>
			</rng-header>
		</template>
		<article class="help-center">
			<div class="container">
				<div>
					<h6 class="container__title">{{ $t('priorityPass.helpCentre.title') }}</h6>
					<span class="container__text">{{ $t('priorityPass.helpCentre.subTitle') }}</span>

					<div class="help-center__form">
						<FormKit
							type="form"
							:config="{ allowErrors: false }"
							v-model="state"
							form-class="help-center__form__items"
							size="md"
							ref="formRef">
							<FormKit
								type="text"
								name="firstname"
								autocomplete="off"
								:label="`${$t('priorityPass.helpCentre.form.firstName')}`"
								:validation-label="$t('priorityPass.helpCentre.form.firstName')"
								validation="required|isLatin|length:0,35" />

							<FormKit
								type="text"
								name="lastname"
								autocomplete="off"
								:label="`${$t('priorityPass.helpCentre.form.lastName')}`"
								:validation-label="$t('priorityPass.helpCentre.form.lastName')"
								validation="required|isLatin|length:0,35" />

							<FormKit
								type="email"
								name="emailAddress"
								autocomplete="off"
								:label="`${$t('priorityPass.helpCentre.form.emailAddress')}`"
								:validation-label="$t('priorityPass.helpCentre.form.emailAddress')"
								validation="required|email" />

							<FormKit
								type="dropdownMenu"
								name="subject"
								:search="false"
								:options="subjectOptions"
								:label="`${$t('priorityPass.helpCentre.form.selectSubject')}`"
								:validation-label="$t('priorityPass.helpCentre.form.selectSubject')"
								:placeholder="`${$t('priorityPass.helpCentre.form.selectSubjectPlaceholder')}`"
								:validation="'required'" />
						</FormKit>
					</div>
				</div>
				<primary-button class="help-center__form__button" :disabled="disabled" @click="redirectToSendMessage">{{
					$t('priorityPass.helpCentre.form.button')
				}}</primary-button>
			</div>
		</article>
	</mobile-adapter-layout>
</template>

<script setup lang="ts">
import RngHeader from '@/components/RngHeader.vue'
import MobileAdapterLayout from '@/layouts/MobileAdapterLayout.vue'
import { useI18n } from 'vue-i18n'
import { computed, ref } from 'vue'
import PrimaryButton from '@/components/buttons/PrimaryButton.vue'

const { t } = useI18n()

interface IForm {
	subject: string
	emailAddress: string
	lastname: string
	firstname: string
}

const state = ref<IForm>({
	subject: '',
	emailAddress: '',
	lastname: '',
	firstname: '',
})

const formRef = ref<{ validate: () => Promise<void>; reset: () => Promise<void>; invalid: boolean; data: IForm } | null>(null)

const disabled = computed(() => !formRef.value?.node?.context?.state?.valid)

const subjectOptions = computed(() => [
	t('priorityPass.helpCentre.form.selectSubjectOptions.option1'),
	t('priorityPass.helpCentre.form.selectSubjectOptions.option2'),
	t('priorityPass.helpCentre.form.selectSubjectOptions.option3'),
	t('priorityPass.helpCentre.form.selectSubjectOptions.option4'),
])

const redirectToSendMessage = async () => {
	const message = {
		app: 'gmail',
		to: 'support@myrenegade.net',
		subject: `${state.value.subject} [${state.value.firstname} ${state.value.lastname} ${state.value.emailAddress}]`,
		body: t('priorityPass.helpCentre.form.bodyMessage'),
		isHtml: false,
	}

	const subject = encodeURIComponent(message.subject)
	const body = encodeURIComponent(message.body)

	const mailtoUrl = `mailto:${message.to}?subject=${subject}&body=${body}`

	try {
		window.location.href = mailtoUrl
	} catch (e) {
		console.error('Failed to open email client:', e)
	}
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

.container
  padding: 0 24px 45px
  display: flex
  justify-content: space-between
  flex-direction: column
  min-height: calc(100dvh - var(--tabs-height) - var(--header-height))

  &__title
<<<<<<< HEAD
    @include mixins.h6
    @include mixins.flex-center
    color: #F0ECEC
    @include mixins.semi-bold
=======
    color: #F0ECEC
>>>>>>> develop
    line-height: 120%
    margin-bottom: 8px
    margin-top: 2px
    @include mixins.h6
    @include mixins.flex-center
    @include mixins.semi-bold
  &__text
    color: #F0ECEC
<<<<<<< HEAD
    @include mixins.flex-center
    @include mixins.h7
    @include mixins.semi-bold
=======
>>>>>>> develop
    line-height: normal
    margin-bottom: 24px
    text-align: center
    @include mixins.flex-center
    @include mixins.h7
    @include mixins.semi-bold

.help-center
  display: flex
  flex-direction: column
  justify-content: space-between
  height: 100%

  &__form
    display: flex
    flex-direction: column
    gap: 16px

@include mixins.medium-huge
  .container
    &__title
      margin-top: 16px
  .help-center
    &__form
      &__items
        display: flex
        flex-direction: column
        gap: 16px
</style>
