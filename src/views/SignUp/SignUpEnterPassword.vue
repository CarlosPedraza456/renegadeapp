<template>
	<form-page-layout>
		<LogInWrapper :logo="false">
			<template #form>
				<rng-header :can-go-back="false" class="mobile-header">
					<template v-slot:left>
						<div class="sign-up__header">
							<back-button @back="onBack" :use-cb="true" />
							<span class="p extra-bold">{{ $t('singUp.header') }}</span>
						</div>
					</template>

					<template #right>
						<BreadCrumbs :currentStep="2" :steps="3"></BreadCrumbs>
					</template>
				</rng-header>

				<div class="sign-up">
					<h2 class="sign-up__title">{{ $t('singUp.enterPassword.title') }}</h2>

					<FormKit
						id="passwordForm"
						ref="form$"
						v-model="state"
						:config="{ classes: { input: 'md' } }"
						class="forgot-password__form"
						type="form"
						@submit="onNext">
						<FormKit
							:label="$t('forgotPassword.inputNewPassword.createPass')"
							:type="isPass ? 'password' : 'text'"
							:value="state.password"
							:validation-label="$t('forgotPassword.inputNewPassword.password')"
							name="password"
							validation="required|length:12|isPasswordValidator">
							<template #suffix>
								<span
									:class="isPass ? 'icon-eye' : 'icon-eye-crossed'"
									class="sign-up__password-icon"
									@click="onShowPassword"></span>
							</template>
						</FormKit>

						<div class="sign-up__rule">
							{{ $t('singUp.enterPassword.rule') }}
						</div>

						<FormKit
							:key="state.password"
							:label="$t('forgotPassword.inputNewPassword.reEnterPass')"
							:value="state.password_confirm"
							name="password_confirm"
							:validation-label="$t('forgotPassword.inputNewPassword.password')"
							type="password"
							validation="required|length:12|isPasswordValidator|confirm" />
					</FormKit>
				</div>
			</template>

			<template #action>
				<div class="sign-up__next-wrapper">
					<secondary-button class="sign-up__back" @click="onBack">
						{{ $t('singUp.actions.goBack') }}
					</secondary-button>

					<primary-button :disabled="!form$?.node?.context?.state?.valid" class="sign-up__next" @click="onNext">
						{{ $t('singUp.actions.signUp') }}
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

import { nextTick, ref } from 'vue'
import FormPageLayout from '@/layouts/FormPageLayout.vue'
import { useSignUpStore } from '@/stores/sign-up.store'
import { onIonViewDidEnter, useIonRouter } from '@ionic/vue'
import { storeToRefs } from 'pinia'
import BackButton from '@/components/buttons/BackButton.vue'

import { createAnimation } from '@ionic/vue'
import SecondaryButton from '@/components/buttons/SecondaryButton.vue'

const isPass = ref<boolean>(true)
const router = useIonRouter()

const signUpStore = useSignUpStore()
const { userData } = storeToRefs(signUpStore)
const state = ref({
	password: '',
	password_confirm: '',
})

const form$ = ref<{ validate: () => Promise<void>; invalid: boolean } | null>(null)

const onNext = async () => {
	if (!form$.value) return
	const data = form$.value.node.value

	await nextTick(() => {
		signUpStore.onSignUp(data.password)

		router.push({
			path: '/tabs/sign-up/terms-conditions-privacy-policy',
		})
	})
}

const onShowPassword = () => {
	isPass.value = !isPass.value
}

const onBack = () => {
	router.back(() => createAnimation().duration(0))
	router.back()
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


.sign-up
	display: flex
	flex-direction: column
	padding: 0 24px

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
<<<<<<< HEAD
		@include mixins.flex-center
=======
>>>>>>> develop
		font-size: 24px
		padding-right: 14px
		color: #4A325D
		@include mixins.flex-center

	&__title
<<<<<<< HEAD
		@include mixins.h5
=======
>>>>>>> develop
		color: #F3E7F8
		margin-bottom: 26px
		@include mixins.h5

	&__rule
		margin-top: 8px
		color: #C9C9C9
<<<<<<< HEAD
		@include mixins.h8
=======
>>>>>>> develop
		margin-bottom: 24px
		@include mixins.h8

	&__back
		display: none

	&__header
		display: flex
		align-items: center
		gap: 16px

	&__next-wrapper
		display: flex
		gap: 18px
		margin-top: 32px
		padding: 0 24px

.mobile-header
	padding: 0 24px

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
			margin-bottom: 32px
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



:deep(.formkit-outer)
	margin-bottom: 1px !important
</style>
