<template>
	<form-page-layout>
		<LogInWrapper :logo="false">
			<template #form>
				<rng-header class="mobile-header" :can-go-back="true">
					<template v-slot:left>
						<span class="p extra-bold">T&C</span>
					</template>
				</rng-header>

				<div class="sign-up">
					<h2 class="sign-up__title">{{ $t('singUp.termsConditionsPrivacyPolicy.header') }}</h2>
					<p class="sign-up__description">{{ $t('singUp.termsConditionsPrivacyPolicy.description') }}</p>
					<div class="sign-up__link__container" @click="openTermsAndConditions">
						<p class="sign-up__link">
							{{ $t('singUp.termsConditionsPrivacyPolicy.termsAndConditions') }}
						</p>
						<img :src="resolveImageUrl('pdf.svg')" />
					</div>
					<div class="sign-up__link__container" @click="openPrivacyPolicy">
						<p class="sign-up__link">{{ $t('singUp.termsConditionsPrivacyPolicy.privacyPolicy') }}</p>
						<img :src="resolveImageUrl('pdf.svg')" />
					</div>
				</div>
			</template>

			<template #action>
				<div class="sign-up__next-wrapper">
					<BaseDialog :is-modal-opened="isOpenTermsAndCondition" :disable-close="true">
						<div>
							<h4 class="sign-up__terms-and-conditions__title">
								{{ $t('singUp.termsConditionsPrivacyPolicy.termsAndConditions') }}
							</h4>

							<TermsAndConditions class="sign-up__terms-and-conditions__text" />

							<div class="sign-up__terms-and-conditions__actions">
								<primary-button class="sign-up__terms-and-conditions__actions__cancel" @click="onCancelTermsAndConditions">
									Close
								</primary-button>
							</div>
						</div>
					</BaseDialog>

					<BaseDialog :is-modal-opened="isOpenPrivacyPolicy" :disable-close="true">
						<div>
							<h4 class="sign-up__terms-and-conditions__title">
								{{ $t('singUp.termsConditionsPrivacyPolicy.privacyPolicy') }}
							</h4>

							<PrivacyPolicy class="sign-up__terms-and-conditions__text" />

							<div class="sign-up__terms-and-conditions__actions">
								<primary-button class="sign-up__terms-and-conditions__actions__cancel" @click="onCancelPrivacyPolicy">
									Close
								</primary-button>
							</div>
						</div>
					</BaseDialog>

					<ErrorDialog :is-modal-opened="state.showError" @close-modal="signUpStore.onCloseErrorModal">
						<template #header>
							<div class="error-modal__top">
								<p class="error-modal__top__title">{{ $t('logIn.modal.error.title') }}</p>
								<img class="error-modal__top__icon" src="/src/assets/images/error.svg" />
							</div>
						</template>

						<template #content>
							<div class="error-modal">
								<p class="error-modal__describe">{{ prettyErrorText }}</p>

								<primary-button class="error-modal__button error-modal__try-again" @click="signUpStore.onCloseErrorModal">
									{{ $t('logIn.modal.error.action.tryAgain') }}
								</primary-button>
							</div>
						</template>
					</ErrorDialog>

					<secondary-button class="sign-up__back" @click="router.back()">
						{{ $t('singUp.actions.goBack') }}
					</secondary-button>

					<primary-button :loading="state.isLoading" class="sign-up__next" @click="onConfirmPrivacyPolicy">
						{{ $t('singUp.termsConditionsPrivacyPolicy.button') }}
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

import { nextTick, ref } from 'vue'
import FormPageLayout from '@/layouts/FormPageLayout.vue'

import TermsAndConditions from '@/components/sign-up/TermsAndConditions.vue'
import BaseDialog from '@/components/modals/BaseDialog.vue'
import PrivacyPolicy from '@/components/sign-up/PrivacyPolicy.vue'
import { resolveImageUrl } from '@/composables/imageUtils'
import ErrorDialog from '@/components/modals/ErrorDialog.vue'
import { useSignUpStore } from '@/stores/sign-up.store'
import { storeToRefs } from 'pinia'
import { onIonViewDidEnter, useIonRouter } from '@ionic/vue'
import SecondaryButton from '@/components/buttons/SecondaryButton.vue'

const router = useIonRouter()

const signUpStore = useSignUpStore()
const { state, prettyErrorText, userData } = storeToRefs(signUpStore)

const isOpenTermsAndCondition = ref(false)
const isOpenPrivacyPolicy = ref(false)

const onCancelTermsAndConditions = () => {
	isOpenTermsAndCondition.value = false
}

const openTermsAndConditions = () => {
	isOpenTermsAndCondition.value = true
}

const openPrivacyPolicy = () => {
	isOpenPrivacyPolicy.value = true
}

const onCancelPrivacyPolicy = () => {
	isOpenPrivacyPolicy.value = false
}

const onConfirmPrivacyPolicy = async () => {
	await nextTick(async () => {
		await signUpStore.onConfirmPrivacyPolicy()
	})
}

onIonViewDidEnter(async () => {
	if (!userData.value.email)
		router.replace({
			path: '/tabs/sign-up',
		})
})
</script>

<style lang="sass" scoped>
@use "/src/sass/abstracts/mixins" as mixins
@use "/src/sass/abstracts/variables" as variables


.error-modal
	display: flex
	flex-direction: column
	align-items: center
	justify-content: center
	margin: 0

	&__top
		display: flex
		gap: 11px
		margin-bottom: 16px
		align-items: flex-end

		&__title
			@include mixins.h5

		&__icon
			width: 38px
			height: 38px

	&__describe
<<<<<<< HEAD
		@include mixins.h7
=======
>>>>>>> develop
		margin-top: 24px
		margin-bottom: 24px
		text-align: center
		@include mixins.h7

	&__button
		max-width: 375px

	&__try-again
		margin-bottom: 32px

	&__understood
<<<<<<< HEAD
		@include mixins.p
=======
>>>>>>> develop
		color: #F0ECEC
		@include mixins.p

.sign-up
	display: flex
	flex-direction: column
	padding: 0 24px

	&__terms-and-conditions
		&__title
<<<<<<< HEAD
			@include mixins.p
			@include mixins.semi-bold
=======
>>>>>>> develop
			margin-bottom: 13px
			display: flex
			justify-content: center
			color: #FFF
			line-height: normal
			@include mixins.p
			@include mixins.semi-bold

		&__text
<<<<<<< HEAD
			@include mixins.h8
=======
>>>>>>> develop
			height: calc(100dvh - 300px)
			overflow-y: scroll
			margin-bottom: 16px
			@include mixins.h8

		&__actions
			display: flex
			justify-content: flex-end
			align-items: center
			gap: 33px

			&__cancel
<<<<<<< HEAD
				@include mixins.p
=======
>>>>>>> develop
				color: #F0ECEC
				flex: 1
				text-align: center
				@include mixins.p

			&__agree
				flex: 1

	&__password-icon
		width: 24px
		height: 24px

	&__title
<<<<<<< HEAD
		@include mixins.h5
=======
>>>>>>> develop
		color: #F3E7F8
		margin-bottom: 16px
		@include mixins.h5

	&__description
<<<<<<< HEAD
		@include mixins.h8
		@include mixins.semi-bold
=======
>>>>>>> develop
		line-height: normal
		color: #C9C9C9

	&__link
		@include mixins.h8
<<<<<<< HEAD
		@include mixins.regular
=======
		@include mixins.semi-bold
	&__link
>>>>>>> develop
		color: #0085FF
		line-height: normal
		@include mixins.h8
		@include mixins.regular



		&__container
			display: flex
			gap: 8px
			margin-top: 8px
			align-items: center

	&__rule
		color: #C9C9C9
		@include mixins.h8

	&__back
		display: none

	&__header
		display: flex
		align-items: center
		gap: 16px
		padding: 0 24px

	&__next-wrapper
		padding: 0 24px
		display: flex
		gap: 18px
		margin-top: 32px

:deep(p)
<<<<<<< HEAD
	@include mixins.h8
=======
>>>>>>> develop
	line-height: 160%
	color: #C9C9C9
	@include mixins.h8
:deep(li)
<<<<<<< HEAD
	@include mixins.h8
=======
>>>>>>> develop
	line-height: 160%
	color: #C9C9C9
	@include mixins.h8

@include mixins.medium-huge


	.mobile-header
		display: none

	.sign-up
		&__terms-and-conditions
			&__title
<<<<<<< HEAD
				@include mixins.h5
				@include mixins.extra-bold
=======
>>>>>>> develop
				margin-bottom: 11px
				@include mixins.h5
				@include mixins.extra-bold

			&__text
<<<<<<< HEAD
				@include mixins.h7
=======
>>>>>>> develop
				margin-bottom: 32px
				@include mixins.h7

			&__actions
				display: flex
				justify-content: flex-end
				align-items: center
				gap: 33px

				&__cancel
<<<<<<< HEAD
					@include mixins.p

=======
>>>>>>> develop
					color: #F0ECEC
					flex: 0
					text-align: center
					@include mixins.p

				&__agree
					flex: 0
					width: 263px
		&__rule
			color: #C9C9C9
			@include mixins.h7

		&__next
			flex: 1

		&__back
			display: block
			flex: 1


		&__title
<<<<<<< HEAD
			@include mixins.h3
=======
>>>>>>> develop
			margin-bottom: 24px
			@include mixins.h3
</style>
