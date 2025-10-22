<template>
	<mobile-adapter-layout>
		<template #header>
			<rng-header :can-go-back="true">
				<template v-slot:left>
					<span class="p extra-bold">{{ $t('chooseExternalBeneficiary.title') }}</span>
				</template>
			</rng-header>
		</template>

		<article>
			<div class="container">
				<div class="container-beneficiary">
					<div class="container-beneficiary__form">
						<FormKit type="form" v-model="stateForm" validation="sync" ref="form$">
							<FormKit
								type="text"
								name="reference"
								class="container-beneficiary__input"
								:label="$t('chooseExternalBeneficiary.form.title')"
								:placeholder="$t('chooseExternalBeneficiary.form.placeholder')"
								validation="length:0,15|isLatin" />
						</FormKit>
					</div>

					<div class="container-beneficiary__icon" @click="setAddMode">
						<span class="icon-add-beneficiary"></span>
					</div>
				</div>

				<FullScreenLoader v-model="state.isLoadingFullPage" />

				<p class="container__text">{{ $t('chooseExternalBeneficiary.subtitle') }}</p>

				<div class="transactions__items">
					<div v-for="beneficiary in state.beneficiaries" :key="beneficiary.id" class="beneficiary">
						<div class="beneficiary__line"></div>
						<div class="beneficiary_details">
							<div class="beneficiary_details__data" @click="goToEnterAmount(beneficiary)">
								<div class="beneficiary_details__icon_container">
									<p class="beneficiary_details__icon_container_title">{{ beneficiary.name[0].toUpperCase() }}</p>
								</div>
								<div class="beneficiary_details__data__text">
									<p v-if="beneficiary.label" class="beneficiary_details__data__text__label">{{ beneficiary.label }}</p>
									<p class="beneficiary_details__data__text__name">{{ beneficiary.name }}</p>
									<p class="beneficiary_details__data__text__iban">{{ beneficiary.iban }}</p>
								</div>
							</div>
							<div>
								<p class="beneficiary_details__edit" @click="edit(beneficiary)">
									{{ $t('chooseExternalBeneficiary.edit') }}
								</p>
							</div>
						</div>
					</div>

					<div v-if="state.isLoadingInfinityLoader" class="transactions__loader">
						<img class="transactions__loader__icon" :src="resolveImageUrl('loader.svg')" />
					</div>

					<InfiniteLoading @infinite="loadDataOnScroll">
						<template #complete><span></span></template>
					</InfiniteLoading>
				</div>
			</div>
		</article>
	</mobile-adapter-layout>
</template>

<script setup lang="ts">
import RngHeader from '@/components/RngHeader.vue'
import InfiniteLoading from 'v3-infinite-loading'
import { onMounted, reactive, ref, watch } from 'vue'
import { IBeneficiary } from '@/models/beneficiary'
import { BeneficiaryGateway } from '@/api/beneficiary/BeneficiaryGateway'
import { resolveImageUrl } from '@/composables/imageUtils'
import { useDebounce } from '@/composables/useDebounce'
import FullScreenLoader from '@/components/general/FullScreenLoader.vue'
import { useRoute, useRouter } from 'vue-router'
import { useCheckHome } from '@/composables/useCheckHome'
import MobileAdapterLayout from '@/layouts/MobileAdapterLayout.vue'
import { onIonViewWillEnter } from '@ionic/vue'

interface IState {
	endDate: number
	total: number
	limit: number
	currentPage: number
	beneficiaries: Array<IBeneficiary>
	isLoadingFullPage: boolean
	isLoadingInfinityLoader: boolean
}

const state = reactive<IState>({
	endDate: Date.now(),
	beneficiaries: [],
	limit: 20,
	total: 0,
	currentPage: 0,
	isLoadingFullPage: false,
	isLoadingInfinityLoader: false,
})

const stateForm = ref({
	reference: '',
})

const { loadDataGuard } = useCheckHome()

const router = useRouter()
const route = useRoute()

const loadDataOnScroll = async () => {
	if (state.isLoadingFullPage) return
	if (state.isLoadingInfinityLoader) return

	state.isLoadingInfinityLoader = true

	try {
		await handleBeneficiaries()
	} finally {
		state.isLoadingInfinityLoader = false
	}
}

const handleBeneficiaries = async (force: boolean = false) => {
	if (!force) if (state.beneficiaries.length >= state.total) return

	const { items, meta } = await BeneficiaryGateway.getMany({
		...(stateForm.value.reference && {
			param: stateForm.value.reference,
		}),

		limit: state.limit,
		page: state.currentPage + 1,
	})

	state.total = meta.totalItems
	state.currentPage = meta.currentPage
	state.beneficiaries.push(...items)
}

const setAddMode = () => {
	router.push({
		path: '/tabs/external-beneficiary',
		query: {
			mode: 'add',
		},
	})
}

const goToEnterAmount = (item: IBeneficiary) => {
	router.push({
		path: '/tabs/enter-amount-sepa',
		query: {
			bic: item.bic,
			iban: item.iban,
			name: item.name,
		},
	})
}

const edit = (item: IBeneficiary) => {
	router.push({
		path: '/tabs/external-beneficiary',
		query: {
			iban: item.iban,
			name: item.name,
			bic: item.bic,
			label: item?.label || '',
			mode: 'edit',
		},
	})
}

const searchCb = useDebounce(async () => {
	state.isLoadingFullPage = true

	try {
		state.currentPage = 0
		state.total = 0
		state.beneficiaries = []

		await handleBeneficiaries(true)
	} catch (e) {
		console.warn(e)
	} finally {
		state.isLoadingFullPage = false
	}
}, 1500)

watch(
	() => stateForm.value.reference,
	() => {
		searchCb()
	}
)

watch(
	() => route,
	async () => {
		state.isLoadingFullPage = true

		try {
			state.currentPage = 0
			state.total = 0
			state.beneficiaries = []

			await handleBeneficiaries(true)
		} finally {
			state.isLoadingFullPage = false
		}
	},
	{
		immediate: true,
		deep: true,
	}
)

onIonViewWillEnter(() => {
	state.currentPage = 1
	state.beneficiaries = []
})

onMounted(async () => {
	state.isLoadingFullPage = true

	try {
		await loadDataGuard()
	} finally {
		state.isLoadingFullPage = false
	}
})
</script>

<style lang="sass" scoped>
@use "/src/sass/abstracts/mixins" as mixins
@use "/src/sass/abstracts/variables" as variables

.container
  display: flex
  flex-direction: column
  justify-content: flex-start
  padding: 0 24px 48px
  width: 100%
  height: calc(100dvh - var(--tabs-height) - var(--header-height))
  gap: 16px 17px

  &__text
    @include mixins.h7


.container-beneficiary
  display: flex
  justify-content: space-between
  align-items: start
  gap: 8px

  &__form
    flex: 1

  &__input
    min-width: 290px

  &__icon
    margin-top: 32.5px
    border-radius: 6px
    display: flex
    justify-content: center
    align-items: center
    width: 35px !important
    height: 40px
    background-color: #3F3166
    margin-bottom: 3px
    @include mixins.h6

.beneficiary
  &__line
    height: 0.5px
    opacity: 0.2
    background: #FFF
    margin-bottom: 20px
    margin-top: 20px

.transactions
  display: flex
  flex-direction: column
  justify-content: flex-start

  &__loader
    display: flex
    justify-content: center
    &__icon
      width: 68px
      height: 68px

  &__items
    padding-bottom: 60px

.beneficiary_details
  display: flex
  flex-direction: row
  flex-wrap: nowrap
  justify-content: space-between
  align-items: center

  &__data
    display: flex
    align-items: center
    &__text
      margin-left: 20px
      display: flex
      flex-direction: column
      gap: 2px
      line-height: 160%
      &__name
<<<<<<< HEAD
        @include mixins.h7
        @include mixins.extra-bold
=======
>>>>>>> develop
        line-height: 18px
        @include mixins.h7
        @include mixins.extra-bold
      &__iban
        line-height: 15px
        color: #C9C9C9
        @include mixins.h8
        @include mixins.regular
      &__label
        line-height: 18px
        color: #C9C9C9
        @include mixins.h7
        @include mixins.regular
  &__edit
<<<<<<< HEAD
    @include mixins.h7
    @include mixins.semi-bold
=======
>>>>>>> develop
    color: #0085FF
    @include mixins.h7
    @include mixins.semi-bold

  &__icon_container
    width: 35px
    height: 35px
    background: #3F3166
    border-radius: 50%
    display: flex
    justify-content: center
    align-items: center

    &_title
      color: #DACDFF !important
      @include mixins.h6

    &_icon
      width: 27.5px
      height: 27.5px

.beneficiary:nth-child(1) .beneficiary__line
  margin-top: 0

:deep(.formkit-label)
<<<<<<< HEAD
  @include mixins.semi-bold
=======
>>>>>>> develop
  line-height: 160%
  @include mixins.semi-bold
</style>
