<template>
	<div class="modal__header">
		<span class="modal__header__text">{{ $t('googleAuthenticatorPage.modal.downloadAndInstallGoogleAuthApp.title') }}</span>
	</div>
	<bread-crumbs :current-step="currentStepNumber" :steps="3" class="modal__bread" />

	<div class="modal__content">
		<span class="modal__content__text"
			><span class="modal__content__text__bold">{{ $t('googleAuthenticatorPage.modal.secretCode.stepTwo') }}</span>
			{{ $t('googleAuthenticatorPage.modal.secretCode.step') }}
		</span>
		<div class="modal__content__form">
			<FormKit ref="form$" v-model="stateForm" type="form">
				<FormKit id="twoFaSecret" :disabled="true" autocomplete="off" name="twoFaSecret" type="text">
					<!-- Custom Addon-After equivalent -->
					<template #suffix>
						<div v-if="!isShowCodeCopied" class="modal__content__form__input" @click="onCopy">
							<span
								:class="{
									modal__content__form__icon__loading: isLoading,
								}"
								class="icon-copy-text modal__content__form__icon"></span>
							<p
								:class="{
									modal__content__form__input__text__loading: isLoading,
								}"
								class="modal__content__form__input__text">
								{{ $t('googleAuthenticatorPage.modal.secretCode.copy') }}
							</p>
						</div>
						<div v-else class="modal__content__form__input">
							<span class="icon-simple-check modal__content__form__icon"></span>
							<p class="modal__content__form__input__text">
								{{ $t('googleAuthenticatorPage.modal.secretCode.copied') }}
							</p>
						</div>
					</template>
				</FormKit>
			</FormKit>
		</div>
	</div>
	<div class="modal__button"></div>
	<div class="modal__button">
		<secondary-button :disabled="isLoading" style="width: 100%" @click="emits('secretCodeBack')">
			{{ $t('googleAuthenticatorPage.modal.secretCode.buttonBack') }}
		</secondary-button>
		<primary-button :loading="isLoading" @click="emits('secretCode')">
			{{ $t('googleAuthenticatorPage.modal.secretCode.buttonNext') }}
		</primary-button>
	</div>
</template>
<script lang="ts" setup>
import BreadCrumbs from '@/components/breadcrumbs.vue'
import PrimaryButton from '@/components/buttons/PrimaryButton.vue'
import SecondaryButton from '@/components/buttons/SecondaryButton.vue'
import { onMounted, ref } from 'vue'
import { TwoFaGateway } from '@/api/users/two-fa.gateway'
import { useClipboard } from '@vueuse/core'

interface IProps {
	currentStepNumber: number
}

interface IEmits {
	(name: 'secretCode'): void

	(name: 'secretCodeBack'): void
}

defineProps<IProps>()

const emits = defineEmits<IEmits>()

const stateForm = ref({
	twoFaSecret: '',
})

const { copy } = useClipboard()

const isShowCodeCopied = ref(false)
const isLoading = ref(false)
const showCodeCopiedTimeoutId = ref<NodeJS.Timeout | null>(null)

const onCopy = async () => {
	if (!stateForm.value.twoFaSecret) return

	await copy(stateForm.value.twoFaSecret)

	isShowCodeCopied.value = true

	if (showCodeCopiedTimeoutId.value) clearTimeout(showCodeCopiedTimeoutId.value)

	showCodeCopiedTimeoutId.value = setTimeout(() => {
		isShowCodeCopied.value = false
	}, 2_000)
}

onMounted(async () => {
	isLoading.value = true
	try {
		const response = await TwoFaGateway.generateTwoFaSecretToken()
		if (!response) return

		stateForm.value.twoFaSecret = response.twoFaSecret
	} catch (e) {
		console.warn(e)
	} finally {
		isLoading.value = false
	}
})
</script>

<style lang="sass" scoped>
@use "/src/sass/abstracts/mixins" as mixins
@use "/src/sass/abstracts/variables" as variables


.modal

	&__bread
		display: flex
		flex-direction: row
		gap: 2px
		justify-content: center
		align-items: center
		margin-top: 14px
		margin-bottom: 16px

	&__header
<<<<<<< HEAD
		position: relative
		@include mixins.flex-center
=======
>>>>>>> develop
		padding-top: 30px
		padding-bottom: 18px
		border-bottom: 1px solid #23224F
		z-index: 1
		position: relative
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
		flex-direction: column
		align-items: center
		position: relative
		@include mixins.flex-center
=======
>>>>>>> develop
		width: 100%
		height: 100%
		padding-left: 24px
		padding-right: 24px
		text-align: center
		z-index: 1
		display: flex
		flex-direction: column
		align-items: center
		position: relative
		@include mixins.flex-center

		&__text
<<<<<<< HEAD
			max-width: 260px
			@include mixins.h7
			@include mixins.regular
=======
>>>>>>> develop
			line-height: 18.9px
			margin-bottom: 24px
			max-width: 260px
			@include mixins.h7
			@include mixins.regular

			&__bold
				@include mixins.extra-bold

		&__form
			min-width: 358px

			&__icon
				color: #c9c9c9
				font-size: 14px

				&__loading
					color: #3E3E3E

			&__input
				display: flex
				justify-content: center
				align-items: center
				gap: 10px

				&__text
<<<<<<< HEAD
					@include mixins.h7
					@include mixins.extra-bold
=======
>>>>>>> develop
					color: #C9C9C9
					line-height: 160%
					@include mixins.h7
					@include mixins.extra-bold

					&__loading
						color: #3E3E3E

	&__button
		display: flex
		justify-content: center
		align-items: center
		gap: 16px
		padding-right: 24px
		padding-left: 24px
		margin-top: 20px

		&__back
			width: 100%

		&__download
			display: flex
			justify-content: center
			align-items: center
			position: relative
			border-radius: 24px
</style>
