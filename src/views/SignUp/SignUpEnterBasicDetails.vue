<template>
	<form-page-layout>
		<LogInWrapper :logo="false">
			<template #form>
				<rng-header :can-go-back="true" class="mobile-header">
					<template v-slot:left>
						<span class="p extra-bold">{{ $t('singUp.header') }}</span>
					</template>

					<template #right>
						<BreadCrumbs :currentStep="0" :steps="3"></BreadCrumbs>
					</template>
				</rng-header>

				<div class="sign-up">
					<h2 class="sign-up__title">{{ $t('singUp.enterBasicDetails.title') }}</h2>

					<FormKit id="signupForm" ref="form$" v-model="data" type="form" @submit="onNext">
						<FormKit
							:label="`${$t('singUp.enterBasicDetails.form.email')} *`"
							name="email"
							:value="userData.email"
							type="email"
							validation="required|email|emailExists"
							:validation-rules="{ emailExists }"
							:validation-visibility="live"
							:validation-messages="{
								emailExists: $t('validation.emailExists'),
							}" />

						<FormKit
							:attrs="{
								inputmode: 'tel',
							}"
							:label="`${$t('singUp.enterBasicDetails.form.phoneNumber')} *`"
							name="phone"
							:value="userData.phone ? userData.phone : '+'"
							type="tel"
							validation="required|phoneNumber|phoneExists"
							:validation-rules="{ phoneExists }"
							:validation-visibility="live"
							:validation-messages="{
								phoneExists: $t('validation.phoneExists'),
							}" />

						<FormKit
							:label="`${$t('singUp.enterBasicDetails.form.firstName')} *`"
							name="firstName"
							:value="userData.firstName"
							type="text"
							validation="required|length:2,40|isLatin" />

						<FormKit
							:label="`${$t('singUp.enterBasicDetails.form.lastName')} *`"
							name="lastName"
							:value="userData.lastName"
							type="text"
							validation="required|length:2,40|isLatin" />

						<FormKit
							:datepicker-options="{
								maxDate: years18Ago,
								format: 'MMMM DD, YYYY',
								valueFormat: 'YYYY-MM-DD',
							}"
							:input-class="'datepicker-input'"
							:label="`${$t('singUp.enterBasicDetails.form.dateOfBirth')} *`"
							name="dateOfBirth"
							:value="userData.dateOfBirth"
							type="date"
							validation="required|isAdult|isSeniorAgeLimit">
							<template #suffix>
								<!-- Bind click here -->
								<span
									:style="{ fontSize: '18px', cursor: 'pointer', 'padding-right': '14px' }"
									class="icon-cal"
									@click="triggerDatepicker"></span>
							</template>
						</FormKit>
					</FormKit>
				</div>
			</template>

			<template #action>
				<div class="sign-up__next-wrapper">
					<secondary-button class="sign-up__back" @click="router.back()">
						{{ $t('singUp.actions.goBack') }}
					</secondary-button>

					<primary-button :disabled="!form$?.node?.context?.state?.valid" class="sign-up__next" @click="onNext">
						{{ $t('singUp.actions.next') }}
					</primary-button>
				</div>
			</template>
		</LogInWrapper>
	</form-page-layout>
</template>

<script lang="ts" setup>
import LogInWrapper from '@/components/log-in/LogInWrapper.vue'
import PrimaryButton from '@/components/buttons/PrimaryButton.vue'
import RngHeader from '@/components/RngHeader.vue'
import BreadCrumbs from '@/components/breadcrumbs.vue'
import { computed, ref, watch } from 'vue'
import FormPageLayout from '@/layouts/FormPageLayout.vue'
import { useIonRouter } from '@ionic/vue'
import { useSignUpStore } from '@/stores/sign-up.store'
import { storeToRefs } from 'pinia'
import SecondaryButton from '@/components/buttons/SecondaryButton.vue'
import emailExists from '@/validator/is-exists-email.validator'
import phoneExists from '@/validator/is-exists-phone.validator'

interface IState {
	email: string
	phone: string
	firstName: string
	lastName: string
	dateOfBirth: string
}

const signUpStore = useSignUpStore()
const { userData } = storeToRefs(signUpStore)
const router = useIonRouter()

const form$ = ref<{ validate: () => Promise<void>; invalid: boolean; data: IState } | null>(null)
const data = ref<IState>({})

const years18Ago = computed(() => {
	const today = new Date()
	today.setFullYear(today.getFullYear() - 18)

	return today.toJSON().slice(0, 10)
})

watch(
	() => data.value.phone,
	(newPrefix, oldPrefix) => {
		if (newPrefix !== oldPrefix && !newPrefix.startsWith('+')) data.value.phone = '+' + data.value.phone
	}
)

// Function to focus or trigger the datepicker
const triggerDatepicker = () => {
	// Locate the input element inside FormKit with the date type
	const datepickerInput = document.querySelector('.datepicker-input')

	if (datepickerInput) {
		;(datepickerInput as HTMLInputElement).showPicker()
	}
}

const onNext = async () => {
	if (!form$.value) return
	const data = form$.value.node.value

	signUpStore.onBasicDetails(data)

	router.push({
		path: '/tabs/sign-up/enter-address-details',
	})
}
</script>

<style lang="sass" scoped>
@use "/src/sass/abstracts/mixins" as mixins
@use "/src/sass/abstracts/variables" as variables

input
	&::-webkit-inner-spin-button, &::-webkit-calendar-picker-indicator
		display: none !important
		-webkit-appearance: none !important

.sign-up
	padding: 0 24px
	display: flex
	flex-direction: column

	&__title
<<<<<<< HEAD
		@include mixins.h5
=======
>>>>>>> develop
		color: #F3E7F8
		margin-bottom: 16px
		@include mixins.h5

	&__form
		&--phone
			display: flex
			flex-direction: row
			gap: 8px
			align-items: flex-end
	&__back
		display: none

	&__next
		margin-top: 32px

		&-wrapper
			padding: 0 24px
			display: flex
			gap: 18px
			margin-top: 32px

.mobile-header
	padding: 0 24px

@include mixins.medium-huge

	.mobile-header
		display: none

	.sign-up
		&__back
			display: block
			margin-top: 48px
			flex: 1
		&__next
			flex: 1
			margin-top: 48px

		&__title
<<<<<<< HEAD
			@include mixins.h3
=======
>>>>>>> develop
			margin-bottom: 24px
			@include mixins.h3
</style>
