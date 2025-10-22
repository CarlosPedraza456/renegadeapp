<template>
	<article class="striga-onboard">
		<div class="re-enter-basic-details">
			<!--			<ibanSwitcher></ibanSwitcher>-->
			<h6 class="card-holder__title">{{ $t('strigaOnboard.title.basicDetails') }}</h6>

			<FormKit id="signupForm" ref="form$" v-model="onboard" type="form" @submit="onValidate">
				<FormKit
					:label="`${$t('strigaOnboard.basicDetails.email')} *`"
					name="email"
					readonly
					type="email"
					validation="required|email|length:0,255" />

				<FormKit
					:label="`${$t('strigaOnboard.basicDetails.firstName')} *`"
					name="firstName"
					type="text"
					validation="required|length:2,40|isLatin" />

				<FormKit
					:label="`${$t('singUp.enterBasicDetails.form.lastName')} *`"
					name="lastName"
					type="text"
					validation="required|length:2,40|isLatin" />

				<FormKit
					:attrs="{
						inputmode: 'tel',
					}"
					:label="`${$t('strigaOnboard.basicDetails.phoneNumber')} *`"
					name="phoneNumber"
					type="tel"
					validation="required|phoneNumber" />
			</FormKit>
		</div>

		<slot name="actions" :onValidate="onValidate" :valid="isValid" :isLoading="isLoading" />
	</article>
</template>

<script setup lang="ts">
import { useStrigaOnboard } from '@/stores/striga-onboard.store'
import { storeToRefs } from 'pinia'
import { computed, ref } from 'vue'
import parsePhoneNumber from 'libphonenumber-js'

interface IState {
	firstName: string
	lastName: string
	email: string
	phone: string
}

const form$ = ref<{ validate: () => Promise<void>; invalid: boolean; data: IState } | null>(null)

const isLoading = ref<boolean>(false)

const strigaOnboardStore = useStrigaOnboard()
const { onboard } = storeToRefs(strigaOnboardStore)

const isValid = computed(() => {
	return form$.value?.node?.context?.state?.valid
})

const onValidate = async () => {
	isLoading.value = true
	try {
		const { phoneNumber } = onboard.value
		const response = parsePhoneNumber(phoneNumber)
		if (response) onboard.value.phoneNumber = phoneNumber

		await strigaOnboardStore.nextStep()
	} finally {
		isLoading.value = false
	}
}
</script>

<style scoped lang="sass">
.striga-onboard
	height: calc(100dvh - var(--tabs-height) - var(--header-height))
	padding: 0 24px 40px
	display: grid
	grid-template-rows: 1fr auto
	gap: 24px

.re-enter-basic-details
	display: flex
	flex-direction: column
	row-gap: 24px

	&__form
		height: 100%
		overflow: auto

		&--content
			display: flex
			flex-direction: column
			gap: 24px
</style>
