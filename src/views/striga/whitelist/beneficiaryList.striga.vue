<template>
	<mobile-adapter-layout>
		<template #header>
			<rng-header can-go-back>
				<template v-slot:left>
					<div>
						<span class="p extra-bold">{{ selectedAsset?.tokenName + ' ' }} {{ $t('commons.beneficiaries') }}</span>
					</div>
				</template>
			</rng-header>
		</template>
		<article class="beneficiaryList">
			<section class="beneficiaryList_search">
				<span class="beneficiaryList_search--title">{{ $t('striga.beneficiarylist.span') }}</span>
				<div class="beneficiaryList_search--searchfield">
					<FormKit id="searchForm" ref="form$" class="search-form" type="form" @submit.prevent>
						<!-- Search Field -->
						<FormKit
							:disabled="isFullLoading"
							:inputmode="'text'"
							:placeholder="$t('commons.searchLabel')"
							name="label"
							type="text"
							@input="getBeneficiariesDebounced" />
					</FormKit>

					<img :src="resolveImageUrl('addbeneficiary.svg')" alt="" @click="navigateToAddBeneficiary()" />
				</div>
			</section>
			<section class="beneficiaryList_list">
				<span class="beneficiaryList_list--title">{{ $t('striga.beneficiarylist.title') }}</span>
				<div class="beneficiaryList_list--list">
					<div
						v-for="item in beneficiariesListMock"
						v-bind:key="item"
						class="blue-card-button"
						@click="navigateToSendTransaction(item)">
						<div class="blue-card-button__wrapper">
							<img :src="resolveImageUrl('Beneficiaryadded.svg')" alt="" />
							<div class="blue-card-button__content">
								<span :class="{ placeholder: !item?.label }" class="blue-card-button__content--title h7">
									<template v-if="item?.label">
										{{ item?.label }}
									</template>
								</span>
								<span :class="{ placeholder: !item?.address }" class="blue-card-button__content--content h8">
									<template v-if="item?.address">
										{{ formatAdressString(item.address) }}
									</template>
								</span>
							</div>
						</div>
						<template v-if="item?.status">
							<span v-if="item?.status === 'ACTIVATED'" class="blue-card-button__wrapper--activate">
								{{ $t('striga.beneficiarylist.status.verified') }}</span
							>
							<span v-else-if="item?.status === 'PENDING_ACTIVATION'" class="blue-card-button__wrapper--pending">
								{{ $t('striga.beneficiarylist.status.pending') }}</span
							>
							<span v-else class="blue-card-button__wrapper--rejected">
								{{ $t('striga.beneficiarylist.status.rejected') }}</span
							>
						</template>
					</div>
				</div>
			</section>
			<section v-if="beneficiariesList?.length == 0 && !isLoading">
				<EmptyBoxCard :message="$t('noBeneficiarys')"></EmptyBoxCard>
			</section>
		</article>
	</mobile-adapter-layout>
</template>
<script lang="ts" setup>
import MobileAdapterLayout from '@/layouts/MobileAdapterLayout.vue'
import RngHeader from '@/components/RngHeader.vue'
import { computed, onMounted, ref } from 'vue'
import { useIonRouter } from '@ionic/vue'
import { resolveImageUrl } from '@/composables/imageUtils'
import { useStriga } from '@/stores/striga.store'
import { storeToRefs } from 'pinia'
import { getBeneficiariesList } from '@/api/striga/StrigaWalletGateway'
import EmptyBoxCard from '@/components/cards/EmptyBoxCard.vue'
import { useCheckHome } from '@/composables/useCheckHome'
import { useDebounceFn } from '@vueuse/core'

const form$ = ref<any | null>(null)

const strigaStore = useStriga()
const { selectedAsset, selectedBeneficiary } = storeToRefs(strigaStore)
const router = useIonRouter()
const currency =
	selectedAsset.value?.tokenName === 'USDC' && selectedAsset.value?.blockchain === 'polygon'
		? 'USDC_POLYGON'
		: selectedAsset.value?.tokenName
const beneficiariesList = ref([])
const page = ref(1)
const label = ref(null)
const isLoading = ref<boolean>(false)

const { loadDataGuard, isLoading: isLoadingGuard } = useCheckHome()

const isFullLoading = computed(() => {
	if (isLoadingGuard.value) return true
	if (isLoading.value) return true

	return false
})

const beneficiariesListMock = computed(() => {
	if (isFullLoading.value) return [null, null, null]

	return beneficiariesList.value
})

const getBeneficiariesDebounced = useDebounceFn(getBeneficiaries, 1000)

async function getBeneficiaries() {
	isLoading.value = true
	try {
		const response = await getBeneficiariesList(currency, page.value, (label.value = form$.value.node.value.label))
		beneficiariesList.value = response.addresses
	} finally {
		isLoading.value = false
	}
}

function navigateToAddBeneficiary() {
	router.push({ name: 'addBeneficiary' })
}

function navigateToSendTransaction(beneficiaryInfo: object | null) {
	if (!beneficiaryInfo) return

	selectedBeneficiary.value = beneficiaryInfo
	router.push({ name: 'externalTransactionForm' })
}

function formatAdressString(cadena) {
	if (cadena.length <= 8) return cadena

	const firts4 = cadena.slice(0, 4)

	const last4 = cadena.slice(-4)

	return `${firts4}****${last4}`
}

onMounted(async () => {
	await loadDataGuard()

	getBeneficiaries()
})
</script>

<style lang="sass" scoped>
@use "/src/sass/abstracts/mixins" as mixins
@use "/src/sass/abstracts/variables" as variables

.blue-card-button
	display: flex
	align-items: center

	background: transparent
	width: 100%
	height: 37px

	&__img
<<<<<<< HEAD
		@include mixins.flex-center
=======
>>>>>>> develop
		border-radius: 6px
		padding: 4px
		aspect-ratio: 1 / 1
		font-size: 65px
		@include mixins.flex-center

	& img
		width: 40px
		height: 40px
		box-sizing: border-box


	&__wrapper
		width: 100%
		display: flex

		gap: 16px

		&--activate
			font-weight: 500
			font-size: 14px
			color: rgba(35, 252, 108, 1)

		&--pending
			font-weight: 500
			font-size: 14px
			color: rgba(243, 201, 48, 1)

		&--rejected
			font-weight: 500
			font-size: 14px
			color: rgba(197, 50, 50, 1)

	&__content
		display: flex
		flex-direction: column
		gap: 8px

		&--title
			font-weight: 500

		&--content
			color: variables.$grey-4


:deep(#searchForm)
	.formkit-outer
		margin-bottom: 0

.beneficiaryList
	display: flex
	flex-direction: column
	padding: 0 24px 48px
	gap: 31px
	height: calc(100dvh - var(--tabs-height) - var(--header-height))

	&_search
		display: flex
		flex-direction: column
		width: 100%
		gap: 8px

		&--title
			@mixin regular
			@mixin h8
			color: rgba(240, 236, 236, 1)

		&--searchfield
			display: grid
			width: 100%
			gap: 8px
			align-items: center
			grid-template-columns: 1fr auto

	&_list
		display: flex
		flex-direction: column
		width: 100%
		gap: 32px

		&--title
			@mixin semi-bold
			@mixin h8
			color: rgba(240, 236, 236, 1)

		&--list
			display: flex
			width: 100%
			gap: 32px
			flex-direction: column
</style>
