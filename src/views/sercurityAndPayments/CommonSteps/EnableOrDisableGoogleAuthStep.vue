<template>
	<div class="modal__header">
		<span class="modal__header__text">{{ modalHeaderTitle }}</span>
	</div>
	<bread-crumbs v-if="!isEnableTwoFa" class="modal__bread" :current-step="currentStepNumber" :steps="3" />

	<div class="modal__content">
		<span v-if="!isEnableTwoFa" class="modal__content__text" name="content"
			><span class="modal__content__text__bold">{{ $t('googleAuthenticatorPage.modal.enableGoogleAuth.stepThree') }}</span>
			{{ $t('googleAuthenticatorPage.modal.enableGoogleAuth.step') }}
			{{ isEnableTwoFa }}
		</span>

		<p class="modal__content__text__disable" v-if="isEnableTwoFa">{{ $t('googleAuthenticatorPage.modal.disableGoogleAuth.text') }}</p>

		<div class="modal__content__form">
			<p class="modal__content__password">{{ $t('googleAuthenticatorPage.modal.enableGoogleAuth.inputPassword') }}</p>

			<FormKit type="form" ref="form$" @keydown="onNext" :style="{ height: '70px' }">
				<FormKit
					:type="isPass ? 'password' : 'text'"
					name="password"
					id="current-password"
					:placeholder="$t('logIn.placeholder.password')"
					autocomplete="current-password"
					validation="required|IsPasswordValidator">
					<!-- Password visibility toggle -->
					<template #suffix>
						<div class="password-icon" @click="onShowPassword">
							<span v-if="isPass" class="icon-eye-crossed" style="color: #50405a" />
							<span v-else class="icon-eye" style="color: #ab8fe9" />
						</div>
					</template>
				</FormKit>
			</FormKit>

			<article class="modal__content__otp">
				<section class="modal__content__otp__content">
					<p class="modal__content__otp__content__title">{{ $t('googleAuthenticatorPage.modal.enableGoogleAuth.inputOtp') }}</p>
					<CodeInput ref="codeInput" :currentCode="otpCode" @update:value="(value) => (otpCode = value)" />
				</section>
			</article>
			<p :class="{ error: !hasSomeError }" class="vf-element-error">
				{{ $t('googleAuthenticatorPage.modal.enableGoogleAuth.error') }}
			</p>
		</div>
	</div>
	<div class="modal__button"></div>
	<div class="modal__button">
		<secondary-button @click="emits('enableGoogleAuthBack')" style="width: 100%">
			{{ $t('googleAuthenticatorPage.modal.enableGoogleAuth.buttonBack') }}
		</secondary-button>
		<primary-button @click="onNext" :disabled="!otpCode || otpCode?.toString()?.length < 6 || load" :loading="load">
			{{ $t('googleAuthenticatorPage.modal.enableGoogleAuth.buttonNext') }}
		</primary-button>
	</div>
</template>
<script setup lang="ts">
import BreadCrumbs from '@/components/breadcrumbs.vue'
import SecondaryButton from '@/components/buttons/SecondaryButton.vue'
import PrimaryButton from '@/components/buttons/PrimaryButton.vue'
import { computed, Ref, ref, watch } from 'vue'
import { onIonViewDidLeave } from '@ionic/vue'
import CodeInput from '@/components/inputs/CodeInput.vue'
import { TwoFaGateway } from '@/api/users/two-fa.gateway'
import { useUserStore } from '@/stores/user.store'
import { useI18n } from 'vue-i18n'

interface IProps {
	currentStepNumber?: number
}

interface IEmits {
	(name: 'enableGoogleAuth'): void
}

withDefaults(defineProps<IProps>(), {
	currentStepNumber: -1,
})

const { t } = useI18n()

const emits = defineEmits<IEmits>()

const isPass = ref<boolean>(true)

const hasSomeError = ref<boolean>(false)

const form$ = ref<{ validate: () => Promise<void>; invalid: boolean; data: IState } | null>(null)

const load = ref(false)
const otpCode: Ref<any | null> = ref(null)
const codeInput = ref<HTMLElement | null>(null)

const userStore = useUserStore()

const isEnableTwoFa = computed(() => {
	return Boolean(userStore.user?.twoFa)
})

const onNext = async () => {
	if (otpCode.value?.toString()?.length !== 6) return
	load.value = true

	try {
		await TwoFaGateway.enableOrDisableTwoFa({
			twoFaOtp: otpCode.value?.toString(),
			pass: form$.value.node.value.password,
		}).then(() => {
			emits('enableGoogleAuth')
		})
	} catch (e) {
		hasSomeError.value = true
		console.warn(e)
	} finally {
		load.value = false
	}
}

const modalHeaderTitle = computed(() => {
	return isEnableTwoFa.value
		? t('googleAuthenticatorPage.modal.disableGoogleAuth.title')
		: t('googleAuthenticatorPage.modal.downloadAndInstallGoogleAuthApp.title')
})

const onShowPassword = () => {
	isPass.value = !isPass.value
}

onIonViewDidLeave(() => {
	otpCode.value = null
})

watch(
	() => form$.value?.data?.password,
	() => {
		hasSomeError.value = false
	}
)
watch(
	() => otpCode.value?.toString(),
	() => {
		hasSomeError.value = false
	}
)
</script>

<style scoped lang="sass">
@use "/src/sass/abstracts/mixins" as mixins
@use "/src/sass/abstracts/variables" as variables

.error
	opacity: 0
.password-icon
	font-size: 24px

.modal
	&__container
		position: relative
		width: 100%

	&__bread
		display: flex
		flex-direction: row
		gap: 2px
		justify-content: center
		align-items: center
		margin-top: 14px
		margin-bottom: 16px

	&__header
		position: relative
<<<<<<< HEAD
		@include mixins.flex-center
=======
>>>>>>> develop
		padding-top: 30px
		padding-bottom: 18px
		border-bottom: 1px solid #23224F
		z-index: 1
		@include mixins.flex-center

		&__text
<<<<<<< HEAD
			@include mixins.semi-bold
=======
>>>>>>> develop
			font-size: 18px
			line-height: normal
			@include mixins.semi-bold

	&__content
<<<<<<< HEAD
		display: flex
		justify-content: center
		align-items: center
		flex-direction: column
		position: relative
		@include mixins.flex-center
=======
>>>>>>> develop
		width: 100%
		height: 100%
		padding: 0 24px 16px 24px
		text-align: center
		z-index: 1
		display: flex
		justify-content: center
		align-items: center
		flex-direction: column
		position: relative
		@include mixins.flex-center

		&__password
<<<<<<< HEAD
			@include mixins.h8
			@include mixins.semi-bold
=======
>>>>>>> develop
			line-height: 160%
			display: flex
			align-items: start
			margin-bottom: 10px
			@include mixins.h8
			@include mixins.semi-bold

		&__form
			min-width: 358px
			min-height: 50px

		&__text
<<<<<<< HEAD
			@include mixins.h7
			@include mixins.regular
=======
>>>>>>> develop
			line-height: 18.9px
			margin-bottom: 20px
			@include mixins.h7
			@include mixins.regular

			&__disable
<<<<<<< HEAD
				@include mixins.h8
				@include mixins.regular
=======
>>>>>>> develop
				line-height: 16.2px
				color: #C9C9C9
				margin-bottom: 13px
				margin-top: 18px
				@include mixins.h8
				@include mixins.regular

			&__bold
				@include mixins.extra-bold
<<<<<<< HEAD
=======

>>>>>>> develop
		&__otp
			margin-bottom: 4px
			&__content
				&__title
<<<<<<< HEAD
					@include mixins.h8
					@include mixins.semi-bold
=======
>>>>>>> develop
					line-height: 160%
					text-align: start
					margin-bottom: 10px
					@include mixins.h8
					@include mixins.semi-bold


	&__button
		display: flex
		justify-content: center
		align-items: center
		gap: 16px
		padding-left: 24px
		padding-right: 24px
		&__back
			width: 100%
</style>
