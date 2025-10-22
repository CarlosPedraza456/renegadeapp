<template>
	<default-page-layout>
		<template #header>
			<rng-header>
				<template v-slot:left>
					<div>
						<span class="p extra-bold">{{ $t('home.header') }}</span>
						<span class="p home__name extra-bold">{{ user?.firstName }}</span>
					</div>
				</template>
			</rng-header>
		</template>
		<article class="edit-user">
			<FormKit id="editUserForm" ref="form$" type="form" @submit="saveChanges">
				<!-- First Name -->
				<FormKit
					:label="$t('strigaEditUser.firstName')"
					name="firstName"
					type="text"
					:value="user?.firstName"
					validation="required|length:0,40" />

				<!-- Last Name -->
				<FormKit
					:label="$t('strigaEditUser.lastName')"
					name="lastName"
					type="text"
					:value="user?.lastName"
					validation="required|length:0,40" />

				<!-- Date of Birth -->
				<FormKit
					:label="$t('strigaEditUser.dob')"
					name="dateOfBirth"
					type="text"
					:value="user?.dateOfBirth"
					validation="required|date|date_format:YYYY-MM-DD|isAdultValidator" />

				<!-- Country Selector -->
				<FormKit
					:is-loading="loading"
					:label="$t('strigaEditUser.country')"
					:options="getCountryNamesWithFlag(countriesList)"
					:placeholder="$t('singUp.enterAddressDetails.form.country')"
					:validation="'required'"
					name="countriesName"
					type="dropdownMenu"
					@input="($el) => console.log($el)" />

				<!-- Phone Input -->
				<FormKit
					:label="$t('strigaEditUser.phone')"
					name="phone"
					type="tel"
					:value="user?.phone"
					validation="required|phoneNumber|completed" />
			</FormKit>

			<primary-button :loading="isLoading || loading" @click="saveChanges">
				{{ $t('strigaEditUser.saveChanges') }}
			</primary-button>
		</article>
	</default-page-layout>
</template>
<script setup lang="ts">
import DefaultPageLayout from '@/layouts/DefaultPageLayout.vue'
import RngHeader from '@/components/RngHeader.vue'
import { useUserStore } from '@/stores/user.store'
import { storeToRefs } from 'pinia'
import PrimaryButton from '@/components/buttons/PrimaryButton.vue'
import { ref, computed, unref } from 'vue'
import { onIonViewDidEnter, useIonRouter } from '@ionic/vue'
import { UpdateUser } from '@/api/users/user'
import { useApiQuery } from '@/composables/useApiQuery'
import { normalizeCountries, getCountryNamesWithFlag } from '@/utils/countries.util'

const { data, loading } = useApiQuery({ queryKey: 'countries', path: 'countries' })

const countriesList = computed(() => {
	const raw = unref(data)?.items ?? []
	return normalizeCountries(raw)
})

const isLoading = ref<boolean>(false)

const userStore = useUserStore()
const { user } = storeToRefs(userStore)

const router = useIonRouter()

const form$ = ref<{
	validate: () => Promise<void>
	invalid: boolean
	data: { firstName: string; lastName: string; dateOfBirth: string; phone: string; countriesId: string }
} | null>(null)

const saveChanges = async () => {
	isLoading.value = true
	try {
		const country = countriesList.value?.find(
			(country) => form$.value?.node?.value?.countriesName === `${country.flag} ${country.name}`
		)

		const { dateOfBirth, firstName, lastName } = form$.value?.node?.value || {}
		await UpdateUser({
			...(dateOfBirth && {
				dateOfBirth,
			}),
			...(firstName && {
				firstName,
			}),
			...(lastName && {
				lastName,
			}),
			...(country && {
				countriesId: country.id,
			}),
		})
		await userStore.fetchUser()

		router.push('/tabs/home')
	} finally {
		isLoading.value = false
	}
}

onIonViewDidEnter(async () => {
	await userStore.fetchUser()

	if (user.value?.cryptoStriga) router.push('/tabs/home')
})
</script>

<style lang="sass" scoped>
@use "/src/sass/abstracts/mixins" as mixins
@use "/src/sass/abstracts/variables" as variables


.edit-user
	display: flex
	flex-direction: column
	justify-content: space-between
	padding: 0 24px 48px
	width: 100%
	height: calc(100dvh - var(--tabs-height) - var(--header-height))
	gap: 16px 17px

	&__change-locations
		display: flex
		flex-direction: column
		align-items: center
		border-radius: 8px
		border: 0.5px solid var(--Card-strokes, rgba(183, 159, 250, 0.28))
		background: var(--card-background, rgba(0, 133, 255, 0.17))
		backdrop-filter: blur(5px)
		padding: 26.5px 26px

		&__icon
			width: 48px
			height: 48px
			margin-bottom: 21.5px

		&__title
			color: var(--White-less-white, var(--new-white-less-white, #F0ECEC)) !important
			text-align: center !important
			font-family: Inter, sans-serif !important
			font-size: 14px !important
			font-style: normal !important
			font-weight: 500 !important
			line-height: 140% !important
			margin-bottom: 8px

		&__subtitle
			color: var(--Grey-4, #C9C9C9) !important
			text-align: center !important
			font-family: Satoshi, sans-serif !important
			font-size: 12px !important
			font-style: normal !important
			font-weight: 400 !important
			line-height: normal !important
			margin-bottom: 37px

	&__card__tools
		display: flex
		justify-content: flex-end

	&__tabs
		display: grid
		grid-template-columns: 1fr 1fr
		row-gap: 17px
		column-gap: 16px


.tools
	&__balance
		display: flex
		gap: 8px
		align-items: center

		&_text
			color: #FFF
			text-align: center !important
			font-family: Satoshi, sans-serif !important
			font-size: 14px !important
			font-style: normal !important
			font-weight: 500 !important
			line-height: normal !important
</style>
