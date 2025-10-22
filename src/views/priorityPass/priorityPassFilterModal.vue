<template>
	<div v-if="isOpen" class="modal-overlay" @click.self="close">
		<FullScreenLoader v-model="isLoading" />
		<div class="modal">
			<button class="modal__close" @click="close">×</button>
			<p class="modal__title">{{ $t('priorityPass.searchLounge.modalFilter.title') }}</p>

			<div class="parent_date-elements-container">
				<form-kit ref="form$" type="form" @submit="applayFilter">
					<FormKit
						v-model="searchCountry"
						type="dropdownMenu"
						name="country"
						:label="`${$t('priorityPass.searchLounge.modalFilter.form.country')}`"
						:placeholder="$t('priorityPass.searchLounge.modalFilter.form.countryPlaceholder')"
						:options="countriesStore.getCountryNamesWithCode()"
						:validation="'required'" />

					<!--					<FormKit-->
					<!--						v-model="searchType"-->
					<!--						type="dropdownMenu"-->
					<!--						name="type"-->
					<!--						:search="false"-->
					<!--						:options="typesOptions"-->
					<!--						:label="`${$t('priorityPass.searchLounge.modalFilter.form.type')}`"-->
					<!--						:validation-label="$t('priorityPass.searchLounge.modalFilter.form.type')"-->
					<!--						:placeholder="`${$t('priorityPass.searchLounge.modalFilter.form.typePlaceholder')}`" />-->
				</form-kit>
			</div>
			<primary-button :disabled="!isValid" class="button" @click="applayFilter"
				>{{ $t('priorityPass.searchLounge.modalFilter.form.applyFilter') }}
			</primary-button>
			<span @click="clearFilter" :class="['modal__clear', { modal__clear__disabled: !isFiltered }]">{{
				$t('priorityPass.searchLounge.modalFilter.form.clearFilter')
			}}</span>
		</div>
	</div>
</template>

<script lang="ts" setup>
import PrimaryButton from '@/components/buttons/PrimaryButton.vue'
import { computed, nextTick, onMounted, ref, watch } from 'vue'
import FullScreenLoader from '@/components/general/FullScreenLoader.vue'
import { useI18n } from 'vue-i18n'
import { Toasts } from '@/composables/Toasts'
import { useCountriesStore } from '@/stores/countries.store'
import { useUserStore } from '@/stores/user.store'
import { storeToRefs } from 'pinia'
import { LocationTypeTravelExperienceApi } from '@/api/priority-pass.gateway'

defineProps({
	isOpen: {
		type: Boolean,
		required: true,
	},
})

const userStore = useUserStore()
const { user } = storeToRefs(userStore)

const countriesStore = useCountriesStore()
const { countries } = storeToRefs(countriesStore)

const searchCountry = ref('')

//const defaultType = ref('')

const searchType = ref('')

const state = ref({
	from: [],
})

const { t } = useI18n()
const form$ = ref<any>()

const data = ref<any>({
	countriesId: '',
})

const isLoading = ref<boolean>(false)

const isFiltered = ref<boolean>(false)

//const isValid = computed(() => form$.value?.node?.context?.state?.valid)

// const isValid = computed(() => {
// 	const countryChanged = searchCountry.value !== user.value?.countries?.codeAlpha3
//
// 	const typeChanged = searchType.value !== defaultType.value
//
// 	return countryChanged || typeChanged
// })

const lastAppliedFilter = ref<{ country: string | null; type: string | null }>({
	country: null,
	type: null,
})

const isValid = computed(() => {
	const countryChanged = searchCountry.value !== lastAppliedFilter.value.country
	const typeChanged = searchType.value !== lastAppliedFilter.value.type

	return countryChanged || typeChanged
})

const emits = defineEmits(['close', 'filterChanged'])

const close = () => {
	emits('close')
}

// function applayFilter() {
// 	isFiltered.value = true
//
// 	const selectedCountry = countries.value.find((country) => countriesStore.getCountryNameWithCode(country) === searchCountry.value)
//
// 	let type: null | LocationTypeTravelExperienceApi = null
//
// 	switch (searchType.value) {
// 		case t('priorityPass.searchLounge.modalFilter.form.typeOptions.airport'): {
// 			type = LocationTypeTravelExperienceApi.AIRPORT
// 			break
// 		}
// 		case t('priorityPass.searchLounge.modalFilter.form.typeOptions.railway'): {
// 			type = LocationTypeTravelExperienceApi.RAIL
// 			break
// 		}
// 		case t('priorityPass.searchLounge.modalFilter.form.typeOptions.ferry'): {
// 			type = LocationTypeTravelExperienceApi.FERRY
// 			break
// 		}
// 	}
//
// 	const filter = {
// 		country: selectedCountry?.codeAlpha3,
// 		type: type || '',
// 	}
//
// 	emits('filterChanged', filter)
// 	Toasts.invokeSuccessToast({ message: t('priorityPass.searchLounge.modalFilter.form.successMessage') })
// 	close()
// }

function applayFilter() {
	isFiltered.value = true

	const selectedCountry = countries.value.find((country) => countriesStore.getCountryNameWithCode(country) === searchCountry.value)

	let type: null | LocationTypeTravelExperienceApi = null

	switch (searchType.value) {
		case t('priorityPass.searchLounge.modalFilter.form.typeOptions.airport'):
			type = LocationTypeTravelExperienceApi.AIRPORT
			break
		case t('priorityPass.searchLounge.modalFilter.form.typeOptions.railway'):
			type = LocationTypeTravelExperienceApi.RAIL
			break
		case t('priorityPass.searchLounge.modalFilter.form.typeOptions.ferry'):
			type = LocationTypeTravelExperienceApi.FERRY
			break
	}

	lastAppliedFilter.value = {
		country: searchCountry.value,
		type: searchType.value,
	}

	const filter = {
		country: selectedCountry?.codeAlpha3,
		type: type || '',
	}

	emits('filterChanged', filter)
	Toasts.invokeSuccessToast({ message: t('priorityPass.searchLounge.modalFilter.form.successMessage') })
	close()
}

const setDefaultCountry = () => {
	const userCountry = countries.value.find(({ codeAlpha3 }) => codeAlpha3 === user.value?.countries?.codeAlpha3)

	searchCountry.value = countriesStore.getCountryNameWithCode(userCountry)
}

// function clearFilter() {
// 	if (isFiltered.value === false) return
//
// 	searchType.value = ''
// 	setDefaultCountry()
// 	isFiltered.value = false
//
// 	const selectedCountry = countries.value.find((country) => countriesStore.getCountryNameWithCode(country) === searchCountry.value)
//
// 	const filter = {
// 		country: selectedCountry?.codeAlpha3,
// 		type: searchType.value,
// 	}
//
// 	emits('filterChanged', filter)
// 	close()
// }

function clearFilter() {
	if (isFiltered.value === false) return

	searchType.value = ''
	setDefaultCountry()
	isFiltered.value = false

	lastAppliedFilter.value = {
		country: searchCountry.value,
		type: '',
	}

	const selectedCountry = countries.value.find((country) => countriesStore.getCountryNameWithCode(country) === searchCountry.value)

	const filter = {
		country: selectedCountry?.codeAlpha3,
		type: '',
	}

	emits('filterChanged', filter)
	close()
}

// const typesOptions = computed(() => [
// 	t('priorityPass.searchLounge.modalFilter.form.typeOptions.airport'),
// 	t('priorityPass.searchLounge.modalFilter.form.typeOptions.railway'),
// 	t('priorityPass.searchLounge.modalFilter.form.typeOptions.ferry'),
// ])

watch(
	() => data.value.country,
	(newValue, oldValue) => {
		if (newValue !== oldValue) return (data.value.countriesId = countriesStore.getCountryIDByName(newValue) || 0)
	}
)

onMounted(async () => {
	state.value.isLoading = true
	try {
		await userStore.getUser()
		await countriesStore.getCountries()

		await nextTick(async () => {
			setDefaultCountry()
			lastAppliedFilter.value = {
				country: searchCountry.value,
				type: '',
			}
		})
	} finally {
		state.value.isLoading = false
	}
})
</script>

<style lang="sass" scoped>
<<<<<<< HEAD
@use "../../sass/abstracts/variables" as variables
@use "../../sass/abstracts/mixins" as mixins
=======
@use "/src/sass/abstracts/mixins" as mixins
@use "/src/sass/abstracts/variables" as variables
>>>>>>> develop

.modalTransaction
  display: flex
  flex-direction: column
  align-items: center
  justify-content: center
  gap: 16px
  &__img
    fill: lightgray 50% / cover no-repeat
    mix-blend-mode: luminosity
  &__title
<<<<<<< HEAD
    @include mixins.h6
    @include mixins.semi-bold
=======
>>>>>>> develop
    line-height: 160%
    color: #F0ECEC
    @include mixins.h6
    @include mixins.semi-bold

  &__text
    color: #F0ECEC
    text-align: center
    font-size: 14px !important
<<<<<<< HEAD
    @include mixins.semi-bold
=======
>>>>>>> develop
    line-height: normal
    padding-bottom: 8px
    word-wrap: normal
    overflow-wrap: normal
    @include mixins.semi-bold
  &__close
    color: #F0ECEC
<<<<<<< HEAD
    @include mixins.h7
    @include mixins.extra-bold
=======
>>>>>>> develop
    line-height: normal
    padding-top: 20px
    cursor: pointer
    @include mixins.h7
    @include mixins.extra-bold

.button
  margin-top: 40px


.modal-overlay
  position: fixed
  top: 0
  left: 0
  width: 100vw
  height: 100vh
  background: rgba(0, 0, 0, 0.8)
  display: flex
  align-items: center
  justify-content: center
  z-index: 111000

.data__container
  width: 100%

.modal
  border-radius: 8px
  background: #1c103f
  padding: 24px
  width: 90%
  position: relative
  &__clear
    margin-top: 24px
    color: #0085FF
<<<<<<< HEAD
    @include mixins.h7
    @include mixins.extra-bold
    line-height: normal
    cursor: pointer
=======
    line-height: normal
    cursor: pointer
    @include mixins.h7
    @include mixins.extra-bold
>>>>>>> develop
    @include mixins.flex-center
    &__disabled
      color: rgba(255, 255, 255, 0.40)
  &__title
<<<<<<< HEAD
    @include mixins.h7
    @include mixins.extra-bold
=======
>>>>>>> develop
    font-size: 18px !important
    color: #FFF
    display: flex
    justify-content: center
    align-items: center
    line-height: normal
    margin-bottom: 24px
    @include mixins.h7
    @include mixins.extra-bold


.modal__close
<<<<<<< HEAD
  @include mixins.p
  @include mixins.extra-bold
=======
>>>>>>> develop
  position: absolute
  top: 16px
  left: 16px
  border: none
  font-size: 1.5rem
  cursor: pointer
  @include mixins.p
  @include mixins.extra-bold

:deep(.formkit-label)
<<<<<<< HEAD
  @include mixins.semi-bold
  @include mixins.h7
=======
>>>>>>> develop
  color: #F0ECEC
  @include mixins.semi-bold
  @include mixins.h7


@include mixins.medium-huge
  .modal
    max-width: 546px
    right: 100px


  ion-modal
    --max-width: 546px
</style>
