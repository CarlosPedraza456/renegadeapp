<template>
	<LogInWrapper :logo="false">
		<template #form>
			<rng-header class="mobile-header" :can-go-back="true">
				<template v-slot:left>
					<div>
						<span class="p extra-bold">{{ $t('forgotPassword.header') }}</span>
					</div>
				</template>
			</rng-header>

			<div class="forgot-password">
				<h2 class="forgot-password__title">{{ $t('forgotPassword.header') }}</h2>
				<p class="forgot-password__subtitle">{{ $t('forgotPassword.inputEmail.title') }}</p>

				<form-kit
					id="forgot-password-email-form"
					type="form"
					class="forgot-password__form"
					v-model="form$"
					ref="formRef"
					@submit="onConfirm">
					<!-- Email Field -->
					<form-kit
						id="email"
						name="email"
						type="email"
						:label="$t('logIn.email')"
						:placeholder="$t('logIn.placeholder.email')"
						:validation-label="$t('logIn.placeholder.email')"
						validation="required|email" />

					<FormKitMessages v-show="false" />
				</form-kit>
			</div>
		</template>

		<template v-slot:action>
			<div class="forgot-password__actions">
				<secondary-button v-if="isDesktop" class="forgot-password__back" @click="$router.back()">
					{{ $t('forgotPassword.inputEmail.action.back') }}
				</secondary-button>
				<primary-button
					:loading="isLoading"
					class="forgot-password__confirm"
					@click="onConfirm"
					:disabled="!formRef?.node?.context?.state?.valid">
					{{ $t('forgotPassword.inputEmail.action.confirm') }}
				</primary-button>
			</div>
		</template>
	</LogInWrapper>
</template>
<script setup lang="ts">
import LogInWrapper from '@/components/log-in/LogInWrapper.vue'
import RngHeader from '@/components/RngHeader.vue'
import PrimaryButton from '@/components/buttons/PrimaryButton.vue'
import SecondaryButton from '@/components/buttons/SecondaryButton.vue'
import { ref } from 'vue'
import { FormKitGroupValue } from '@formkit/core'
import { FormKitMessages } from '@formkit/vue'
import { useIsDesktop } from '@/composables/useIsDesktop'

interface IProps {
	isLoading?: boolean
}

interface IEmits {
	(name: 'email', value: string): void
}

withDefaults(defineProps<IProps>(), {
	isLoading: false,
})

const formRef = ref(null)
const form$ = ref<FormKitGroupValue | undefined>(undefined)

const { isDesktop } = useIsDesktop()

const emits = defineEmits<IEmits>()

const onConfirm = async () => {
	if (!form$.value) return
	emits('email', form$.value?.email)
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

	&__title
		display: none

	&__subtitle
		color: #F0ECEC
<<<<<<< HEAD
		@include mixins.h7
=======
>>>>>>> develop
		line-height: 18.9px
		margin-bottom: 12px
		margin-top: 8px
		@include mixins.h7

	&__form
		margin-top: 32px

	&__actions
		padding: 0 24px
		display: flex
		gap: 12px

	&__back, &__confirm
		flex: 1

.mobile-header
	padding: 0 24px

@include mixins.medium-huge
	.mobile-header
		display: none

	.forgot-password
		&__title
<<<<<<< HEAD
			@include mixins.h3
=======
>>>>>>> develop
			display: block
			@include mixins.h3

		&__subtitle
			margin-top: 16px
			margin-bottom: 24px

		&__confirm
			margin-top: 48px

		&__back
			margin-top: 48px
</style>
