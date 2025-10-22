<template>
	<mobile-adapter-layout>
		<template #header>
			<rng-header :can-go-back="true">
				<template v-slot:left>
					<span class="p extra-bold">{{ headerText }}</span>
				</template>
			</rng-header>
		</template>

		<article class="transfer">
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

				<div class="recipient-info__form">
					<FormKit
						:key="formKey"
						type="form"
						:config="{ allowErrors: false }"
						v-model="state"
						size="md"
						ref="formRef"
						@submit="submit">
						<FormKit
							type="text"
							name="name"
							autocomplete="off"
							:label="`${$t('externalBeneficiary.form.labels.name')} *`"
							:placeholder="$t('externalBeneficiary.form.placeholders.name')"
							:validation-label="$t('externalBeneficiary.form.labels.name')"
							validation="required|isLatin|length:0,35" />

						<FormKit
							type="text"
							name="iban"
							autocomplete="off"
							:label="`${$t('externalBeneficiary.form.labels.iban')} *`"
							:placeholder="$t('externalBeneficiary.form.placeholders.iban')"
							:validation="ibanValidationRules"
							validation-label="IBAN"
							class="formkit-field" />

						<FormKit
							type="text"
							name="bic"
							autocomplete="off"
							:label="`${$t('externalBeneficiary.form.labels.bic')} *`"
							:placeholder="$t('externalBeneficiary.form.placeholders.bic')"
							validation="required|isBICValidator"
							validation-label="BIC"
							class="formkit-field" />

						<FormKit
							v-if="route?.query?.mode === 'edit' || route?.query?.mode === 'add'"
							type="text"
							name="label"
							autocomplete="off"
							:label="`${$t('externalBeneficiary.form.labels.label')} `"
							:placeholder="$t('externalBeneficiary.form.placeholders.label')"
							class="formkit-field" />
					</FormKit>
				</div>
			</div>
			<primary-button :loading="isLoadingGuard" :disabled="!formRef?.node?.context?.state?.valid" @click="submit">{{
				buttonText
			}}</primary-button>
		</article>
	</mobile-adapter-layout>
</template>
<script setup lang="ts">
import RngHeader from '@/components/RngHeader.vue'

import PrimaryButton from '@/components/buttons/PrimaryButton.vue'
import { useBeneficiary } from '@/stores/beneficiary.store'
import { storeToRefs } from 'pinia'
import { computed, onMounted, ref, nextTick, watch } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { Driver, driver } from 'driver.js'
import { useI18n } from 'vue-i18n'
import { BeneficiaryGateway } from '@/api/beneficiary/BeneficiaryGateway'

import { useStorage } from '@vueuse/core'
import { useCheckHome } from '@/composables/useCheckHome'
import MobileAdapterLayout from '@/layouts/MobileAdapterLayout.vue'
import { Toasts } from '@/composables/Toasts'
import { onIonViewWillEnter } from '@ionic/vue'

interface IForm {
	iban: string
	bic: string
	name: string
	label?: string
}
const isLoading = ref(false)
const beneficiaryStore = useBeneficiary()
const { isBeneficiary } = storeToRefs(beneficiaryStore)

const i18n = useI18n()

const switcherEl = ref<Element | null>(null)
const driverObj = ref<Driver | null>(null)

const SwitcherIcon = useStorage<boolean>('popOverIconExternalBeneficiary', false)

const { loadDataGuard, isLoading: isLoadingGuard } = useCheckHome()

const router = useRouter()
const route = useRoute()

const { t } = useI18n()

const formKey = ref<number>(Date.now())

const state = ref<IForm>({
	iban: '',
	bic: '',
	name: '',
	label: '',
})

const formRef = ref<{ validate: () => Promise<void>; reset: () => Promise<void>; invalid: boolean; data: IForm } | null>(null)

const isAddMode = computed(() => route?.query?.mode === 'add')
const isEditMode = computed(() => route?.query?.mode === 'edit')

const ibanValidationRules = computed(() => {
	let rules = 'required|isIBANValidator|isIBANCountry'

	if (route?.query?.mode === 'add') rules += '|isIBANVExistsValidator'
	if (route?.query?.mode === 'edit') rules += `|isIBANVExistsValidator:${route.query?.iban?.replace(/[^a-zA-Z0-9]/g, '') || ''}`

	return rules
})

const buttonText = computed(() => {
	if (isEditMode.value) return t('externalBeneficiary.button.edit')

	return isAddMode.value ? t('externalBeneficiary.button.add') : t('externalBeneficiary.button.next')
})

const titleText = computed(() => {
	if (isEditMode.value) return t('externalBeneficiary.title.add')

	return isAddMode.value ? t('externalBeneficiary.title.add') : t('externalBeneficiary.title.regular')
})
const headerText = computed(() => {
	if (isEditMode.value) return t('externalBeneficiary.header.editNewBeneficiary')

	return isAddMode.value ? t('externalBeneficiary.header.addNewBeneficiary') : t('externalBeneficiary.header.externalTransaction')
})

const setAddMode = () => {
	if (driverObj.value) driverObj.value.destroy()

	if (isBeneficiary.value) router.push('/tabs/choose-external-beneficiary')
	else router.replace({ query: { ...route.query, mode: 'add' } })
}

const resetForm = () => {
	setTimeout(() => {
		state.value = {
			iban: '',
			name: '',
			bic: '',
			label: '',
		}

		formKey.value = Date.now()
	}, 200)
}

const submit = async () => {
	isLoading.value = true

	try {
		if (isAddMode.value || isEditMode.value) {
			const beneficiary = await BeneficiaryGateway.getOne({
				iban: formRef.value.node.value.iban.replace(/[^a-zA-Z0-9]/g, ''),
			})

			if (beneficiary)
				await BeneficiaryGateway.edit({
					bic: formRef.value.node.value.bic.replace(/[^a-zA-Z0-9]/g, ''),
					iban: formRef.value.node.value.iban.replace(/[^a-zA-Z0-9]/g, ''),
					id: beneficiary.id,
					name: formRef.value.node.value.name,
					label: formRef.value.node.value.label,
				}).then(async () => {
					await Toasts.invokeSuccessToast({ message: t('toasts.changesSuccessfullyBeneficiary') })
				})
			else
				await BeneficiaryGateway.add({
					bic: formRef.value.node.value.bic.replace(/[^a-zA-Z0-9]/g, ''),
					iban: formRef.value.node.value.iban.replace(/[^a-zA-Z0-9]/g, ''),
					name: formRef.value.node.value.name,
					label: formRef.value.node.value.label,
				}).then(async () => {
					const name = formRef.value.node.value.name
					await Toasts.invokeSuccessToast({ message: t('externalBeneficiary.successToastAdded', { name }) })
				})

			resetForm()
		}
	} catch (e) {
		console.warn(e)
	} finally {
		isLoading.value = false

		if (isAddMode.value || isEditMode.value)
			// router.replace({
			// 	path: '/tabs/choose-external-beneficiary',
			// })

			router.back()
		else
			await router
				.replace({
					query: {
						bic: formRef.value.node.value.bic.replace(/[^a-zA-Z0-9]/g, ''),
						iban: formRef.value.node.value.iban.replace(/[^a-zA-Z0-9]/g, ''),
						name: formRef.value.node.value.name,
						mode: 'draft',
					},
				})
				.then(async () => {
					await router.push({
						path: '/tabs/enter-amount-sepa',
						query: {
							bic: formRef.value.node.value.bic.replace(/[^a-zA-Z0-9]/g, ''),
							iban: formRef.value.node.value.iban.replace(/[^a-zA-Z0-9]/g, ''),
							name: formRef.value.node.value.name,
						},
					})
				})

		resetForm()
	}
}

function invokeTour() {
	if (isBeneficiary.value) return

	nextTick(() => {
		driverObj.value = driver({
			popoverOffset: 12,
		})
		driverObj.value.highlight({
			element: switcherEl.value,
			onDeselected: () => {
				SwitcherIcon.value = true
			},
			popover: {
				side: 'bottom',
				description: i18n.t('externalBeneficiary.popUp'),
				onPopoverRender: (popover) => {
					const infoIconDiv = document.createElement('div')
					infoIconDiv.className = 'icon-info-popup'
					infoIconDiv.setAttribute('style', 'color:#66526E ')

					popover.wrapper.prepend(infoIconDiv)
				},
			},
		})
	})
}

onIonViewWillEnter(async () => {
	await beneficiaryStore.check()
})

onMounted(async () => {
	await loadDataGuard()
	await beneficiaryStore.check().then(() => {
		if (!SwitcherIcon.value) invokeTour()
	})
})

watch(
	() => route,
	async () => {
		const isBeneficiary = await beneficiaryStore.check()

		if ((route.query.iban && route?.query?.mode === 'edit') || (route.query.iban && !isBeneficiary)) {
			state.value.iban = route.query.iban.replace(/[^a-zA-Z0-9]/g, '')
			state.value.name = route.query.name
			state.value.bic = route.query.bic.replace(/[^a-zA-Z0-9]/g, '')
			state.value.label = route.query?.label || ''
		}

		if ((route.query.iban && route?.query?.mode === 'draft') || (route.query.iban && !isBeneficiary)) {
			isLoading.value = true

			try {
				const alreadyExist = await BeneficiaryGateway.getOne({
					iban: route.query.iban,
				}).catch(() => null)

				if (!alreadyExist) {
					state.value.iban = route.query.iban.replace(/[^a-zA-Z0-9]/g, '')
					state.value.name = route.query.name
					state.value.bic = route.query.bic.replace(/[^a-zA-Z0-9]/g, '')
					state.value.label = route.query?.label || ''
				}
			} finally {
				isLoading.value = false
			}
		}
	},
	{
		deep: true,
		immediate: true,
	}
)

// watch(isBeneficiary, (newValue) => {
//   if (newValue) { isBeneficiary.value=true
//   }
// })
</script>

<style lang="sass" scoped>
@use "/src/sass/abstracts/mixins" as mixins
@use "/src/sass/abstracts/variables" as variables

.transfer
  display: flex
  flex-direction: column
  justify-content: space-between
  width: 100%
  height: calc(100dvh - var(--tabs-height) - var(--header-height))
  padding: 0 24px 33px

.container-beneficiary
  display: flex
  height: 45px
  justify-content: space-between
  align-items: center
  margin-bottom: 10px
  @include mixins.h6
  &__icon
    border-radius: 6px
    display: flex
    justify-content: center
    align-items: center
    width: 35px
    height: 40px
    background-color: #3F3166

    //&__no_items
    //  padding-left: 3.1px


  &__text
    @include mixins.h5
.recipient-info
  display: flex
  flex-direction: column
  justify-content: space-between
  height: 100%

  &__form
    display: flex
    flex-direction: column
    row-gap: 16px


:deep(.formkit-label)
<<<<<<< HEAD
  @include mixins.semi-bold
=======
>>>>>>> develop
  line-height: 160%
  @include mixins.semi-bold
</style>
