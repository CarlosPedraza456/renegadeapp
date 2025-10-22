<template>
	<LogInWrapper :logo="false">
		<template #form>
			<rng-header :can-go-back="true" class="mobile-header">
				<template v-slot:left>
					<div>
						<span class="p extra-bold">{{ $t('forgotPassword.header') }}</span>
					</div>
				</template>
			</rng-header>

			<div class="forgot-password">
				<form-kit
					id="forgot-password-password-form"
					ref="formRef"
					v-model="form$"
					class="forgot-password__form"
					type="form"
					@submit="confirmNewPassword">
					<!-- New Password Field -->
					<form-kit
						:label="$t('forgotPassword.inputNewPassword.createPass')"
						:help="$t('forgotPassword.inputNewPassword.rule')"
						name="pass1"
						:type="isPass ? 'password' : 'text'"
						validation="required|length:12|isPasswordValidator">
						<template #suffix>
							<span
								:class="isPass ? 'icon-eye' : 'icon-eye-crossed'"
								class="forgot-password__password-icon"
								@click="onShowPassword"></span>
						</template>
					</form-kit>

					<!-- Re-enter Password Field -->
					<form-kit
						:key="form$?.pass1"
						:label="$t('forgotPassword.inputNewPassword.reEnterPass')"
						name="pass2"
						type="password"
						validation="required|length:12|isPasswordValidator|same:pass1" />

					<FormKitMessages v-show="false" />
				</form-kit>
			</div>
		</template>

		<template v-slot:action>
			<div class="forgot-password__next-wrapper">
				<secondary-button class="forgot-password__back" @click="emits('back')">
					{{ $t('singUp.actions.goBack') }}
				</secondary-button>

				<primary-button
					:disabled="!formRef?.node?.context?.state?.valid || isLoading || form$?.pass1 !== form$?.pass2"
					:loading="isLoading"
					class="forgot-password__confirm"
					@click="confirmNewPassword">
					{{ $t('forgotPassword.inputNewPassword.action.confirm') }}
				</primary-button>
			</div>
		</template>
	</LogInWrapper>
</template>
<script lang="ts" setup>
import LogInWrapper from '@/components/log-in/LogInWrapper.vue'
import RngHeader from '@/components/RngHeader.vue'
import PrimaryButton from '@/components/buttons/PrimaryButton.vue'
import { ref } from 'vue'
import { FormKitMessages } from '@formkit/vue'
import SecondaryButton from '@/components/buttons/SecondaryButton.vue'

interface IProps {
	isLoading: boolean
}

interface IEmits {
	(name: 'confirmNewPassword', password: string): void
	(name: 'back'): void
}

const emits = defineEmits<IEmits>()

withDefaults(defineProps<IProps>(), {})

const formRef = ref(null)
const form$ = ref<{ pass1: string; pass2: string } | undefined>(undefined)
const isPass = ref<boolean>(true)

const confirmNewPassword = async () => {
	if (!form$.value) return
	emits('confirmNewPassword', form$.value.pass2)
}

const onShowPassword = () => {
	isPass.value = !isPass.value
}
</script>

<style lang="sass" scoped>
<<<<<<< HEAD
@use "src/sass/abstracts/mixins" as mixins
@use "src/sass/abstracts/variables" as variables
=======
@use "/src/sass/abstracts/mixins" as mixins
@use "/src/sass/abstracts/variables" as variables
>>>>>>> develop

.forgot-password
	padding: 0 24px
	display: flex
	flex-direction: column

	&__back
		display: none !important

	&__next-wrapper
		padding: 0 24px
		display: flex
		gap: 18px
		margin-top: 32px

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
		@include mixins.h5

	&__subtitle
		margin-top: 8px
		color: #F0ECEC
		margin-bottom: 24px
<<<<<<< HEAD
		@include mixins.h7
=======
>>>>>>> develop
		display: flex
		@include mixins.h7


	&__resend
<<<<<<< HEAD
		@include mixins.h7
		margin-top: 12px
		color: #0085FF
		text-align: center
=======
		margin-top: 12px
		color: #0085FF
		text-align: center
		@include mixins.h7
>>>>>>> develop
		@include mixins.extra-bold

	&__check-spam
		@include mixins.extra-bold


.mobile-header
	padding: 0 24px

@include mixins.medium-huge

	.mobile-header
		display: none

	.forgot-password
		&__title
			@include mixins.h3

		&__next-wrapper
			margin-top: 48px

		&__back
			display: block !important
			flex: 1
		&__subtitle
			margin-top: 12px


		&__confirm
			flex: 1

		&__resend
			text-align: left
</style>
