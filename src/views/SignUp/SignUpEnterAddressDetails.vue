<template>
	<form-page-layout>
		<LogInWrapper :logo="false">
			<template #form>
				<rng-header class="mobile-header" :can-go-back="true">
					<template v-slot:left>
						<span class="p extra-bold">{{ $t('singUp.header') }}</span>
					</template>

					<template #right>
						<BreadCrumbs :currentStep="0" :steps="3"></BreadCrumbs>
					</template>
				</rng-header>

				<div class="sign-up">
					<h2 class="sign-up__title">{{ $t('singUp.enterAddressDetails.title') }}</h2>

					<FormKit type="form" @submit="onNext" v-model="data" id="addressDetailsForm" ref="form$">
						<FormKit
							type="dropdownMenu"
							name="country"
							:value="userData.country ?? ''"
							:label="`${$t('singUp.enterAddressDetails.form.country')}*`"
							:placeholder="$t('singUp.enterAddressDetails.form.country')"
							:options="getCountryNamesWithFlag(countriesList)"
							:validation="'required'" />
						<FormKit
							type="text"
							name="city"
							:value="userData.city"
							:label="`${$t('singUp.enterAddressDetails.form.city')}*`"
							:validation="'required|length:2,64|isLatin'" />

						<FormKit
							type="text"
							name="region"
							:value="userData.region"
							:label="$t('singUp.enterAddressDetails.form.region')"
							:validation="'length:2,32|isLatin'" />

						<FormKit
							type="text"
							name="addressLine1"
							:value="userData.addressLine1"
							:label="`${$t('singUp.enterAddressDetails.form.addressLine1')}*`"
							:validation="'required|length:2,80|isLatin'" />

						<FormKit
							type="text"
							name="addressLine2"
							:value="userData.addressLine2"
							:label="$t('singUp.enterAddressDetails.form.addressLine2')"
							:validation="'length:2,80|isLatin'" />

						<FormKit
							type="text"
							name="postalCode"
							:value="userData.postalCode"
							:label="`${$t('singUp.enterAddressDetails.form.postalCode')}*`"
							:validation="'required|length:2,10|isLatin'" />
					</FormKit>
				</div>
			</template>

			<template #action>
				<div class="sign-up__next-wrapper">
					<secondary-button class="sign-up__back" @click="router.back()">
						{{ $t('singUp.actions.goBack') }}
					</secondary-button>

					<primary-button
						class="sign-up__next"
						:disabled="!form$?.node?.context?.state?.valid || loading"
						:loading="loading"
						@click="onNext">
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
import { computed, ref, unref, watch } from 'vue'
import FormPageLayout from '@/layouts/FormPageLayout.vue'
import { onIonViewDidEnter, useIonRouter } from '@ionic/vue'
import { useSignUpStore } from '@/stores/sign-up.store'
import { storeToRefs } from 'pinia'
import SecondaryButton from '@/components/buttons/SecondaryButton.vue'
import { normalizeCountries, getCountryNamesWithFlag, getCountryIDByName } from '@/utils/countries.util'
import { useApiQuery } from '@/composables/useApiQuery'

interface IData {
	countriesId: number
	country: string
	city: string
	addressLine1: string
	addressLine2: string
	region: string
	postalCode: string
}

const router = useIonRouter()
const signUpStore = useSignUpStore()
const { isConfirmedEmail, userData } = storeToRefs(signUpStore)

const form$ = ref(null)
const data = ref<IData>({})

const onNext = async () => {
	if (!form$.value) return
	const data = form$.value.node.value

	signUpStore.onAddressDetails(data)

	if (isConfirmedEmail.value)
		router.push({
			path: '/tabs/sign-up/enter-password',
		})
	else
		router.push({
			path: '/tabs/sign-up/check-inbox',
		})
}

const { data: countriesData, loading } = useApiQuery({ queryKey: 'countries', path: 'countries' })

const countriesList = computed(() => {
	const raw = unref(countriesData)?.items ?? []
	return normalizeCountries(raw)
})

watch(
	() => [data.value.country, countriesList.value],
	() => {
		const countryCode = getCountryIDByName(data.value.country, countriesList.value) as number
		if (countryCode) data.value.countriesId = countryCode
	}
)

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
	padding: 0 24px
	flex-direction: column

	&__title
<<<<<<< HEAD
		@include mixins.h5
=======
>>>>>>> develop
		color: #F3E7F8
		margin-bottom: 16px
		@include mixins.h5

	&__back
		display: none

	&__header
		display: flex
		align-items: center
		gap: 16px

	&__next-wrapper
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
