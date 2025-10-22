<template>
	<mobile-adapter-layout>
		<template #header>
			<rng-header can-go-back>
				<template v-slot:left>
					<p class="extra-bold">{{ $t('strigaTransferInner.header') }}</p>
				</template>
			</rng-header>
		</template>

		<article class="inner-transfer">
			<div class="inner-transfer__form">
				<div>
					<div class="container-beneficiary">
						<p class="container-beneficiary__text">{{ titleText }}</p>
						<template v-if="!isEditMode">
							<div
								v-if="!isAddMode"
								class="container-beneficiary__icon"
								:class="{ 'container-beneficiary__icon__no_items': isBeneficiary }"
								@click="setAddMode">
								<span v-if="!isBeneficiary" ref="switcherEl" class="icon-add-beneficiary"></span>
								<span ref="switcherEl" v-else class="icon-beneficiary"></span>
							</div>
						</template>
					</div>

					<FormKit ref="form$" :disabled="isLoadingGuard" v-model="state" type="form" @submit="submit">
						<FormKit
							:disabled="isLoadingGuard"
							:label="$t('strigaTransferInner.form.labels.accountId')"
							:placeholder="$t('strigaTransferInner.form.placeholders.accountId')"
							name="accountId"
							type="text"
							validation="required|isAccountIdStriga" />

						<FormKit
							v-if="isEditMode || isAddMode"
							type="text"
							name="firstName"
							autocomplete="off"
							:label="$t('strigaTransferInner.form.labels.firstName')"
							:placeholder="$t('strigaTransferInner.form.placeholders.firstName')"
							validation="required|isLatin|length:0,35" />

						<FormKit
							v-if="isEditMode || isAddMode"
							type="text"
							name="lastName"
							autocomplete="off"
							:label="$t('strigaTransferInner.form.labels.lastName')"
							:placeholder="$t('strigaTransferInner.form.placeholders.lastName')"
							validation="required|isLatin|length:0,35" />
					</FormKit>
				</div>
			</div>

			<FullScreenLoader v-model="isLoading" />

			<primary-button :disabled="!form$?.node?.context?.state?.valid || isLoadingGuard" :loading="isLoadingGuard" @click="submit">
				{{ buttonText }}
			</primary-button>
		</article>
	</mobile-adapter-layout>
</template>
<script setup lang="ts">
import RngHeader from '@/components/RngHeader.vue'
import { onIonViewDidEnter, useIonRouter } from '@ionic/vue'
import { computed, onMounted, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { useCheckHome } from '@/composables/useCheckHome'
import MobileAdapterLayout from '@/layouts/MobileAdapterLayout.vue'
import PrimaryButton from '@/components/buttons/PrimaryButton.vue'
import { useInnerBeneficiary } from '@/stores/inner-beneficiary.store'
import { storeToRefs } from 'pinia'
import { useI18n } from 'vue-i18n'
import { IAddInnerBeneficiaryReq } from '@/models/inner-beneficiary'
import { Toasts } from '@/composables/Toasts'
import { InnerBeneficiaryGateway } from '@/api/beneficiary/InnerBeneficiaryGateway'
import FullScreenLoader from '@/components/general/FullScreenLoader.vue'
import logger from '@/config/loggers'

const { t } = useI18n()

const { loadDataGuard, isLoading: isLoadingGuard } = useCheckHome()

const innerBeneficiaryStore = useInnerBeneficiary()
const { isBeneficiary } = storeToRefs(innerBeneficiaryStore)

const state = ref<IAddInnerBeneficiaryReq>({
	accountId: '',
	lastName: '',
	firstName: '',
})

const isLoading = ref<boolean>(false)

const isAddMode = computed(() => route?.query?.mode === 'add')
const isEditMode = computed(() => route?.query?.mode === 'edit')

const buttonText = computed(() => {
	if (isEditMode.value) return t('externalBeneficiary.button.edit')

	return isAddMode.value ? t('externalBeneficiary.button.add') : t('externalBeneficiary.button.next')
})

const titleText = computed(() => {
	if (isEditMode.value) return t('externalBeneficiary.title.add')

	return isAddMode.value ? t('externalBeneficiary.title.add') : t('externalBeneficiary.title.regular')
})

const route = useRoute()

const setAddMode = () => {
	if (isBeneficiary.value) router.push('/tabs/choose-inner-beneficiary')
	else router.replace({ query: { ...route.query, mode: 'add' } })
}

const router = useIonRouter()

const form$ = ref<{
	validate: () => Promise<void>
	invalid: boolean
	data: IAddInnerBeneficiaryReq
} | null>(null)

const submit = async () => {
	isLoading.value = true

	try {
		if (isAddMode.value || isEditMode.value) {
			const innerBeneficiary = await InnerBeneficiaryGateway.getOne({
				accountId: state.value.accountId,
			})

			if (innerBeneficiary)
				await InnerBeneficiaryGateway.edit({
					id: innerBeneficiary.id,
					accountId: state.value.accountId,
					lastName: state.value.lastName,
					firstName: state.value.firstName,
				}).then(async () => {
					await Toasts.invokeSuccessToast({ message: t('toasts.changesSuccessfullyBeneficiary') })
				})
			else
				await InnerBeneficiaryGateway.add({
					accountId: state.value.accountId,
					lastName: state.value.lastName,
					firstName: state.value.firstName,
				})
		}
	} catch (e) {
		logger.error(e)
	} finally {
		isLoading.value = false

		if (isAddMode.value || isEditMode.value)
			router.push({
				path: '/tabs/choose-inner-beneficiary',
			})
		else
			router.push({
				path: '/tabs/enter-amount-inner-transfer',
				query: {
					accountId: state.value.accountId,
					...(state.value.lastName && {
						lastName: state.value.lastName,
					}),
					...(state.value.firstName && {
						firstName: state.value.firstName,
					}),
				},
			})
	}
}

onMounted(async () => {
	await innerBeneficiaryStore.check()
})

onIonViewDidEnter(async () => {
	await loadDataGuard()
})

watch(
	() => route.path,
	() => {},
	{
		immediate: true,
	}
)

watch(
	() => route,
	async () => {
		if (route.query.accountId) {
			state.value.accountId = route.query.accountId
			state.value.firstName = route.query.firstName
			state.value.lastName = route.query.lastName
		}
	},
	{
		deep: true,
		immediate: true,
	}
)
</script>

<style lang="sass" scoped>
@use "/src/sass/abstracts/mixins" as mixins
@use "/src/sass/abstracts/variables" as variables

.container-beneficiary
	display: flex
	height: 45px
	justify-content: space-between
	align-items: center
	@include mixins.h6
	&__icon
		border-radius: 6px
		display: flex
		justify-content: center
		align-items: center
		width: 35px
		height: 40px
		background-color: #3F3166

		&__no_items
			padding-left: 1.1px


	&__text
		@include mixins.h5

.inner-transfer
	display: flex
	flex-direction: column
	justify-content: space-between
	padding: 0 24px 48px
	width: 100%
	min-height: calc(100dvh - var(--tabs-height) - var(--header-height))
	gap: 16px 17px

	&__form
		display: flex
		flex-direction: column
		row-gap: 16px
</style>
