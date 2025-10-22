<template>
	<LogInWrapper>
		<template v-slot:form>
			<h1 class="log-in__choose">{{ $t('logIn.title') }}</h1>

			<p class="log-in__list_of_language">{{ $t('logIn.subTitle') }}</p>

			<form-kit id="log-in-form" v-model="form$" class="formkit-form" type="form" @submit="onNext" ref="formRef">
				<!-- Email Field -->
				<form-kit
					id="email"
					:label="$t('logIn.email')"
					:placeholder="$t('logIn.placeholder.email')"
					:validation-label="$t('logIn.placeholder.email')"
					autocomplete="username"
					:value="''"
					name="email"
					type="email"
					validation="required|email" />

				<!-- Password Field -->
				<form-kit
					id="current-password"
					:label="$t('logIn.password')"
					:placeholder="$t('logIn.placeholder.password')"
					:type="isPass ? 'password' : 'text'"
					:validation-label="$t('logIn.placeholder.password')"
					autocomplete="current-password"
					name="password"
					:value="''"
					validation="required|isPassword">
					<!-- Password Toggle -->
					<template #suffix>
						<span
							:class="isPass ? 'icon-eye-crossed' : 'icon-eye'"
							class="log-in__password-icon"
							@click="onShowPassword"></span>
					</template>
				</form-kit>

				<FormKitMessages v-show="false" />
			</form-kit>

			<p class="log-in__forgot-password" @click="onForgotPassword">Forgot Password?</p>
		</template>

		<template v-slot:action>
			<div>
				<primary-button
					:disabled="!formRef?.node?.context?.state?.valid || isLoading"
					:loading="props.isLoading"
					class="log-in__next"
					@click="submitForm('log-in-form')"
					>{{ $t('logIn.action.logIn') }}
				</primary-button>

				<p class="log-in__sign-up__title">
					Don’t have an account?
					<span class="log-in__sign-up__link" @click="onSignUp"> Sign up</span>
				</p>
			</div>
		</template>
	</LogInWrapper>
</template>
<script lang="ts" setup>
import LogInWrapper from '@/components/log-in/LogInWrapper.vue'
import PrimaryButton from '@/components/buttons/PrimaryButton.vue'
import { ref, watch } from 'vue'
import { LogInRequest } from '@/models/auth'
import { useIonRouter } from '@ionic/vue'
import { FormKitMessages, submitForm } from '@formkit/vue'
import { FormKitGroupValue } from '@formkit/core'
import { useRoute } from 'vue-router'

interface IProps {
	isLoading: boolean
}

interface IEmits {
	(name: 'log-in', params: LogInRequest): string
}

const isPass = ref<boolean>(true)

const props = defineProps<IProps>()

const emits = defineEmits<IEmits>()

const form$ = ref<FormKitGroupValue | undefined>(undefined)
const formRef = ref(null)

const router = useIonRouter()
const route = useRoute()

const onNext = async () => {
	emits('log-in', {
		password: form$.value.password,
		username: form$.value.email,
	})
}

const onShowPassword = () => {
	isPass.value = !isPass.value
}

const onForgotPassword = () => {
	router.push({ name: 'ForgotPassword' })
}

const onSignUp = () => {
	router.push({ name: 'SignUp' })
}

watch(
	() => route,
	() => {
		if (form$.value)
			setTimeout(() => {
				form$.value.password = ''
				form$.value.email = ''
			}, 500)
	},
	{ deep: true }
)
</script>

<style lang="sass" scoped>
<<<<<<< HEAD
@use "src/sass/abstracts/mixins" as mixins
@use "src/sass/abstracts/variables" as variables
=======
@use "/src/sass/abstracts/mixins" as mixins
@use "/src/sass/abstracts/variables" as variables
>>>>>>> develop


.log-in

	&__sign-up

		&__title
<<<<<<< HEAD
			@include mixins.h7
			@include mixins.semi-bold
=======
>>>>>>> develop
			color: #F3E7F8
			text-align: center
			margin-top: 24px
			@include mixins.h7
			@include mixins.semi-bold

		&__link
<<<<<<< HEAD
			@include mixins.h7
			@include mixins.extra-bold
=======
>>>>>>> develop
			color: #0085FF
			cursor: pointer
			@include mixins.h7
			@include mixins.extra-bold

	&__choose
<<<<<<< HEAD
		@include mixins.h5
=======
>>>>>>> develop
		margin-bottom: 58px
		text-align: center
		@include mixins.h5

	&__list_of_language
		display: none


	&__password-icon
<<<<<<< HEAD
		@include mixins.flex-center
=======
>>>>>>> develop
		font-size: 24px
		padding-right: 14px
		color: #4A325D
		@include mixins.flex-center
		&:hover
			cursor: pointer
			color: #AB8FE9

	&__forgot-password
<<<<<<< HEAD
		@include mixins.h7
		@include mixins.extra-bold
=======
>>>>>>> develop
		color: #0085FF !important
		margin-top: 12px
		display: inline-block
		cursor: pointer
		@include mixins.h7
		@include mixins.extra-bold

@include mixins.medium-huge

	:deep(.log-in__wrapper)
		justify-content: center
		padding: 1px
		min-height: 1px

	.log-in

		&__sign-up

			&__title
				margin-top: 49px
		&__forgot-password
<<<<<<< HEAD
			@include mixins.h7
			@include mixins.regular
=======
>>>>>>> develop
			color: #F3E7F8
			margin-top: 16px
			text-align: right
			line-height: 20px
			@include mixins.h7
			@include mixins.regular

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
</style>
