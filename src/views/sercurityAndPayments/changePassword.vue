<template>
	<mobile-adapter-layout :full-width="true">
		<template #header>
			<rng-header v-if="!isDesktop" can-go-back>
				<template v-slot:left>
					<div>
						<span class="p extra-bold">{{ $t('securityandpayments.securityandpaymentsMenu.changepassword') }}</span>
					</div>
				</template>
			</rng-header>
		</template>
		<settings-page-layout title="Change password">
			<article class="changepassword">
				<section class="changepassword_card">
					<p class="regular h7">{{ $t('changePassword.description') }}</p>

					<form-kit id="change-password-form" ref="form$" class="changepassword__form" type="form" @submit="openmodal">
						<!-- Current Password Field -->
						<form-kit
							:label="$t('changePassword.currentPassword')"
							:type="isPass ? 'password' : 'text'"
							:validation-messages="{
								required: 'Please fill in this field',
							}"
							name="currentpassword"
							validation="required|length:12|isPasswordValidator">
							<template #suffix>
								<div class="changepassword__password-icon" @click="onShowPassword">
									<img v-if="isPass" class="changepassword__password-icon" src="/src/assets/images/eye-close.svg" />
									<img v-else class="changepassword__password-icon" src="/src/assets/images/eye.svg" />
								</div>
							</template>
						</form-kit>

						<!-- New Password Field -->
						<form-kit
							:label="$t('changePassword.enterNewPassword')"
							:type="isPass ? 'password' : 'text'"
							:validation-messages="{
								required: 'Please fill in this field',
							}"
							name="password"
							validation="required|length:12|isPasswordValidator">
							<template #suffix>
								<div class="changepassword__password-icon" @click="onShowPassword">
									<img v-if="isPass" class="changepassword__password-icon" src="/src/assets/images/eye-close.svg" />
									<img v-else class="changepassword__password-icon" src="/src/assets/images/eye.svg" />
								</div>
							</template>
						</form-kit>

						<!-- Confirm New Password Field -->
						<form-kit
							:label="$t('changePassword.reEnterNewPassword')"
							:type="isPass ? 'password' : 'text'"
							:validation-messages="{
								required: 'Please fill in this field',
							}"
							name="password_confirmation"
							validation="required|length:12|isPasswordValidator|same:password" />
					</form-kit>
				</section>

				<primary-button @click="openmodal" :disabled="!isValid"> {{ $t('changePassword.updatePassword') }}</primary-button>
			</article>

			<modal-with-header :is-modal-opened="isModalOpened" @close-modal="closeModal">
				<template #header>
					<h6>{{ $t('changePassword.updatePassword') }}}</h6>
				</template>
				<template #content>
					<article class="update-passwprd">
						<span class="h7 regular">{{ $t('changePassword.areYouSure') }}</span>
						<div class="buttons">
							<secondary-button @click="openmodal">{{ $t('commons.cancel') }}</secondary-button>
							<primary-button @click="saveChanges">{{ $t('changePassword.updatePassword') }} </primary-button>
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
import { computed, ref } from 'vue'
import { changePasswordUser } from '@/api/users/user'
import { useIonRouter } from '@ionic/vue'
import { Toasts } from '@/composables/Toasts'
import { useI18n } from 'vue-i18n'
import { useIsDesktop } from '@/composables/useIsDesktop'
import SettingsPageLayout from '@/components/settings/SettingsPageLayout.vue'

const router = useIonRouter()
const isModalOpened = ref(false)
const { t } = useI18n()
const isPass = ref<boolean>(true)

const { isDesktop } = useIsDesktop()

function openmodal() {
	if (isModalOpened.value === false) isModalOpened.value = true
	else isModalOpened.value = false
}

const onShowPassword = () => {
	isPass.value = !isPass.value
}

const form$ = ref<{
	validate: () => Promise<void>
	invalid: boolean
	data: { currentpassword: string; password: string }
} | null>(null)

const emit = defineEmits(['closeModal'])

const isValid = computed(() => {
	return form$.value?.node?.context?.state?.valid
})

function closeModal() {
	emit('closeModal')
}

const saveChanges = async () => {
	try {
		const newpassword = {
			oldPass: { ...form$.value.node.value }.currentpassword,
			newPass: { ...form$.value.node.value }.password,
		}
		await changePasswordUser(newpassword)
		Toasts.invokeSuccessToast({ message: t('toasts.passwordChangedSuccessfully') })
		router.replace({ name: 'LogIn' })
	} finally {
		isModalOpened.value = false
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

.update-passwprd
	display: grid
	grid-template-rows: 1fr auto
	justify-items: center
	gap: 24px
	padding-top: 23px

.changepassword
	display: grid
	grid-template-rows: 1fr auto
	padding: 0 24px 48px
	min-height: calc(100dvh - var(--tabs-height) - var(--header-height))

	&__password-icon
		margin-right: 14px
		width: 24px
		height: 24px

	&_card
		width: 100%
		display: flex
		flex-direction: column
		gap: 19px


		& .icon-info
<<<<<<< HEAD
			@include mixins.h8
			font-weight: 500
			color: variables.$orange-renegade
=======
			font-weight: 500
			color: variables.$orange-renegade
			@include mixins.h8
>>>>>>> develop

	&_form
		display: flex
		flex-direction: column
		gap: 24px
</style>
