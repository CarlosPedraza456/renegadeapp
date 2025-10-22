<template>
	<div v-if="isOpen" class="modal-overlay" @click.self="close">
		<FullScreenLoader v-model="isLoading" />
		<div class="modal">
			<button class="modal__close" @click="close">×</button>
			<p class="modal__title">{{ $t('financialDashboard.reportModal.title') }}</p>
			<div class="parent_date-elements-container">
				<form-kit ref="form$" v-model="data" type="form" @submit="downloadReport">
					<p class="modal__date">{{ $t('financialDashboard.reportModal.content.dateRange') }}</p>
					<FormKit :maxDate="new Date()" :placeholder="placeholderDate" name="range" type="datePicker" validation="required" />

					<FormKit
						:label="$t('financialDashboard.reportModal.content.transactionType')"
						:options="options"
						name="transactionTypes"
						type="checkbox"
						validation="required" />

					<FormKit
						:label="$t('financialDashboard.reportModal.content.fileFormat')"
						:options="optionsFile"
						name="fileFormat"
						type="checkbox"
						validation="required" />
				</form-kit>
			</div>
			<primary-button :disabled="!isValid" class="button" @click="downloadReport"
				>{{ $t('financialDashboard.reportModal.button') }}
			</primary-button>
		</div>
	</div>
	<base-dialog :is-modal-opened="noTransactionModalOpened" @close-modal="closeNoTransactionModal">
		<article class="modalTransaction">
			<img class="modalTransaction__img" src="/src/assets/images/emptybox.svg" />

			<h6 class="modalTransaction__title">{{ $t('financialDashboard.reportModal.noTransactionModal.title') }}</h6>

			<span class="modalTransaction__text">
				<p>{{ $t('financialDashboard.reportModal.noTransactionModal.description') }}</p>
			</span>
			<primary-button @click="closeNoTransactionModal" class="extra-bold h7 modal__button">{{
				$t('financialDashboard.reportModal.noTransactionModal.buttonChoose')
			}}</primary-button>
			<p class="modalTransaction__close" @click="closeNoTransactionModal">
				{{ $t('financialDashboard.reportModal.noTransactionModal.buttonClose') }}
			</p>
		</article>
	</base-dialog>
</template>

<script lang="ts" setup>
import PrimaryButton from '@/components/buttons/PrimaryButton.vue'
import { computed, ref, watch } from 'vue'
import { TransactionTypeAccountStatement } from '@/models/financial-dashboard/transaction-type.account-statement.enum'
import { FileTypeAccountStatementEnum } from '@/models/financial-dashboard/file-type.account-statement.enum'
import { FinancialDashboardGateway } from '@/api/financial-dashboard.gateway'
import { useStriga } from '@/stores/striga.store'
import { storeToRefs } from 'pinia'
import FullScreenLoader from '@/components/general/FullScreenLoader.vue'
import { useI18n } from 'vue-i18n'

import { Toasts } from '@/composables/Toasts'
import { uuidv4 } from '@walletconnect/utils'
import BaseDialog from '@/components/modals/BaseDialog.vue'
import { useIsDesktop } from '@/composables/useIsDesktop'
import logger from '@/config/loggers'
import { FilesUtils } from '@/utils/files.utils'

defineProps({
	isOpen: {
		type: Boolean,
		required: true,
	},
})

const state = ref({
	from: [],
	transactionTypes: [''],
	fileFormat: FileTypeAccountStatementEnum.PDF,
	isLoadingAccountStatementCSV: false,
	isLoadingAccountStatementPDF: false,
	isLoadingAccountStatementJSON: false,
})

const { t } = useI18n()
const form$ = ref<any>()

const data = ref<any>({})
const isLoading = ref<boolean>(false)
const strigaStore = useStriga()
const { eurAccount } = storeToRefs(strigaStore)

const { isDesktop } = useIsDesktop()

const isValid = computed(() => form$.value?.node?.context?.state?.valid)

const placeholderDate = computed(() => {
	return t('financialDashboard.reportModal.placeholderTextForDate')
})

const noTransactionModalOpened = ref<boolean>(false)

const closeNoTransactionModal = () => {
	noTransactionModalOpened.value = false
}
const openNoTransactionModal = () => {
	noTransactionModalOpened.value = true
}

const options = computed(() => {
	return [
		{
			value: '',
			label: t('financialDashboard.reportModal.content.transactionOptions.allTransactions'),
		},
		{
			value: TransactionTypeAccountStatement.INCOME_ONLY,
			label: t('financialDashboard.reportModal.content.transactionOptions.incomeOnly'),
		},
		{
			value: TransactionTypeAccountStatement.CARD_TRANSACTIONS,
			label: t('financialDashboard.reportModal.content.transactionOptions.cardTransactions'),
		},
		{
			value: TransactionTypeAccountStatement.REFUNDS,
			label: t('financialDashboard.reportModal.content.transactionOptions.refunds'),
		},

		{
			value: TransactionTypeAccountStatement.EXPENSES_ONLY,
			label: t('financialDashboard.reportModal.content.transactionOptions.expensesOnly'),
		},

		{
			value: TransactionTypeAccountStatement.TRANSFERS,
			label: t('financialDashboard.reportModal.content.transactionOptions.transfers'),
		},
		{
			value: TransactionTypeAccountStatement.REWARDS_TRANSACTIONS,
			label: t('financialDashboard.reportModal.content.transactionOptions.rewardsTransactions'),
		},
	]
})

const optionsFile = computed(() => {
	return [
		{
			value: FileTypeAccountStatementEnum.CSV,
			label: 'CSV (spreadsheets)',
		},
		{
			value: FileTypeAccountStatementEnum.JSON,
			label: 'JSON',
		},
		{
			value: FileTypeAccountStatementEnum.PDF,
			label: 'PDF',
		},
	]
})

const onChangeTypes = (newValue: string, values: string[]) => {
	if (values.length <= 1) return

	if (newValue === '') data.value.transactionTypes = ['']
	else if (data.value.transactionTypes.indexOf('') !== -1) data.value.transactionTypes.splice(data.value.transactionTypes.indexOf(''), 1)
}

const close = () => {
	emits('close')
}

const loadAccountStatementCSV = async () => {
	if (!eurAccount.value?.accountId) return

	state.value.isLoadingAccountStatementCSV = true

	try {
		isLoading.value = true

		const types = data.value.transactionTypes.filter((type) => type)

		const response = await FinancialDashboardGateway.getAccountStatementCSV({
			accountId: eurAccount.value?.accountId,
			fromDate: new Date(data.value.range[0]).toISOString().split('T')[0],
			toDate: new Date(data.value.range[1]).toISOString().split('T')[0],
			...(types.length && {
				types,
			}),
		})

		const fileName = `report_${uuidv4()}.csv`

		await FilesUtils.saveFile({
			blob: response,
			fileName,
			fileType: 'application/csv',
			isOpen: true,
		})

		await Toasts.invokeSuccessToast({ message: t('financialDashboard.report.successMessage') })

		close()
	} catch (e) {
		if (e.name === 'HTTPError') {
			const errorData = await e.response.json()
			if (isDesktop.value) openNoTransactionModal()
			else Toasts.invokeErrorToast({ message: t('financialDashboard.report.errorMessage') })

			if (errorData?.message === 'TRANSACTIONS_NOT_EXIST') console.warn('no transactions')
		}
	} finally {
		isLoading.value = false
		state.value.isLoadingAccountStatementCSV = false
	}
}

const loadAccountStatementPDF = async () => {
	if (!eurAccount.value?.accountId) return

	state.value.isLoadingAccountStatementPDF = true

	try {
		isLoading.value = true

		const types = data.value.transactionTypes.filter((type) => type)

		const response = await FinancialDashboardGateway.getAccountStatementPDF({
			accountId: eurAccount.value?.accountId,
			fromDate: new Date(data.value.range[0]).toISOString().split('T')[0],
			toDate: new Date(data.value.range[1]).toISOString().split('T')[0],
			...(types.length && {
				types,
			}),
		})

		const fileName = `report_${uuidv4()}.pdf`

		await FilesUtils.saveFile({
			blob: response,
			fileName,
			fileType: 'application/pdf',
			isOpen: true,
		})

		await Toasts.invokeSuccessToast({ message: t('financialDashboard.report.successMessage') })

		close()
	} catch (e) {
		if (e.name === 'HTTPError') {
			const errorData = await e.response.json()
			if (isDesktop.value) openNoTransactionModal()
			else Toasts.invokeErrorToast({ message: t('financialDashboard.report.errorMessage') })

			if (errorData?.message === 'TRANSACTIONS_NOT_EXIST') console.warn('no transactions')
		}
	} finally {
		isLoading.value = false
		state.value.isLoadingAccountStatementPDF = false
	}
}

const loadAccountStatementJSON = async () => {
	if (!eurAccount.value?.accountId) return

	state.value.isLoadingAccountStatementJSON = true

	try {
		isLoading.value = true

		const types = data.value.transactionTypes.filter((type) => type)

		const response = await FinancialDashboardGateway.getAccountStatementJSON({
			accountId: eurAccount.value?.accountId,
			// fromDate: state.value.from[0],
			// toDate: state.value.from[1],
			fromDate: new Date(data.value.range[0]).toISOString().split('T')[0],
			toDate: new Date(data.value.range[1]).toISOString().split('T')[0],
			...(types.length && {
				types,
			}),
		})

		const blob = new Blob([JSON.stringify(response, null, 2)], { type: 'application/json' })
		const fileName = `report_${uuidv4()}}.json`

		await FilesUtils.saveFile({
			blob,
			fileName,
			fileType: 'application/json',
			isOpen: true,
		})

		await Toasts.invokeSuccessToast({ message: t('financialDashboard.report.successMessage') })

		close()
	} catch (e) {
		if (e.name === 'HTTPError') {
			const errorData = await e.response.json()
			if (isDesktop.value) openNoTransactionModal()
			else Toasts.invokeErrorToast({ message: t('financialDashboard.report.errorMessage') })

			if (errorData?.message === 'TRANSACTIONS_NOT_EXIST') console.warn('no transactions')
		}
	} finally {
		isLoading.value = false
		state.value.isLoadingAccountStatementJSON = false
	}
}

const emits = defineEmits(['close'])

const downloadReport = () => {
	switch (data.value.fileFormat[0]) {
		case FileTypeAccountStatementEnum.PDF:
			loadAccountStatementPDF()
			break
		case FileTypeAccountStatementEnum.CSV:
			loadAccountStatementCSV()
			break
		case FileTypeAccountStatementEnum.JSON:
			loadAccountStatementJSON()
			break
		default:
			logger.error('Invalid file format selected')
	}
}

watch(
	() => data.value.transactionTypes,
	(newVal) => {
		if (newVal) onChangeTypes(newVal.at(-1), newVal)
	}
)

watch(
	() => data.value.fileFormat,
	(newVal) => {
		if (Array.isArray(newVal) && newVal.length > 1) data.value.fileFormat = [newVal.at(-1)]
	}
)
</script>

<style lang="sass" scoped>
@use "/src/sass/abstracts/mixins" as mixins
@use "/src/sass/abstracts/variables" as variables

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
	//padding-bottom: 10px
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

.custom-label
	color: #FFF
	text-align: center
	font-family: Satoshi, sans-serif
	font-size: 12px
	font-style: normal
	font-weight: 500
	line-height: normal

.data__container
	width: 100%
//
//.parent_date-elements-container
//	width: 100%
//	max-width: 100%
//	padding: 0
//	margin: 0
//.date-elements-container
//	width: 100% !important
//	display: flex
//	gap: 16px
//
//
//.date-element
//	flex: 1
//	max-width: 100px !important
//
//.vf-input-field
//	max-width: 100px !important
//	@include h8
//
:deep(input.cur-year)
	font-weight: 700 !important

:deep(.flatpickr-calendar.rightMost)
	left: -21px !important
	right: unset !important

:deep(.flatpickr-calendar.static)
	left: -21px !important
	right: unset !important

:deep(.flatpickr-current-month)
	font-size: 105%

:deep(.flatpickr-monthDropdown-months)
	font-weight: 700 !important

:deep(.flatpickr-weekday)
	font-weight: 500
	font-size: 100%

:deep(.flatpickr-weekdays)
	height: 36px

:deep(.flatpickr-calendar)
	background-color: #1E1438
	border: 1px solid rgba(183, 159, 250, 0.28)

:deep(.vf-input-group:hover:not(.vf-input-group-success):not(.vf-input-group-danger):not(.vf-input-group-focused) .vf-input-field)
	border-color: rgba(183, 159, 250, 0.28) !important


:deep(.vf-input-group.vf-input-group-focused:not(.vf-input-group-success):not(.vf-input-group-danger))
	border-color: rgba(183, 159, 250, 1) !important


:deep(.vf-input-group)
	width: 70%
	border-color: rgba(183, 159, 250, 0.28) !important
	background-color: rgba(0, 133, 255, 0) !important

:deep(.date-element input)
	width: 100px
<<<<<<< HEAD

=======
>>>>>>> develop
	@include mixins.h8
//column-gap: 16px
//max-width: 100%
:deep(.vf-input-field)
<<<<<<< HEAD
	@include mixins.h8
	color: #FFF
=======
	color: #FFF
	@include mixins.h8
>>>>>>> develop
	@include mixins.semi-bold

:deep(.inRange)
	background: rgba(0, 133, 255, 0.17) !important
//max-width: none
:deep(.flatpickr-day)
	max-width: none
	--vf-primary: rgba(0, 133, 255, 0) !important

:deep(.startRange)
	background: rgba(0, 133, 255, 0.17) !important
	border-color: rgba(0, 133, 255, 0) !important

:deep(.endRange)
	background: rgba(0, 133, 255, 0.17) !important
	border-color: rgba(0, 133, 255, 0) !important

:deep(.vf-checkboxgroup-wrapper)
	display: grid
	grid-template-columns: 1fr 1fr
	text-wrap: nowrap
	gap: 10px

:deep(.vf-checkboxgroup-wrapper label)
<<<<<<< HEAD
	@include mixins.h8
	@include mixins.semi-bold
=======
>>>>>>> develop
	text-align: center
	color: #FFF
	@include mixins.h8
	@include mixins.semi-bold

:deep(.vf-radiogroup-wrapper)
	display: grid
	grid-template-columns: 1fr 1fr
	text-wrap: nowrap

	gap: 10px 10px

:deep(.vf-radiogroup-wrapper label)
<<<<<<< HEAD
	@include mixins.h8
	@include mixins.semi-bold
=======
>>>>>>> develop
	text-align: center
	color: #FFF
	@include mixins.h8
	@include mixins.semi-bold

:deep(.vf-radio-container)
	align-items: end !important

:deep(.vf-radio)
	border-radius: 5px
	border-color: rgba(183, 159, 250, 0.28)
	--vf-primary: #B030FF
	width: 24px
	height: 24px

:deep(.vf-radio-text)
	padding-bottom: 3px
	padding-left: 2px


:deep(.vf-checkbox-container)
	align-items: end !important

:deep(.vf-checkbox)
	border-radius: 5px !important
	border-color: rgba(183, 159, 250, 0.28) !important
	--vf-primary: #B030FF
	background-color: rgba(0, 133, 255, 0) !important
	width: 24px
	height: 24px


:deep(.vf-checkbox:checked)
	background: linear-gradient(180deg, #8A22D1 0%, #591198 100%) padding-box, linear-gradient(0deg, #610582 0%, rgba(243, 172, 255, 0.9) 90%) border-box
	border-radius: 5px
	border: 1px solid transparent
	opacity: 1

:deep(.vf-checkbox-text)
	padding-bottom: 3px
	padding-left: 2px

:deep(.formkit-label)
	@include mixins.h8

.modal
	border-radius: 8px
	background: #1c103f
	padding: 24px

	width: 90%
	position: relative

	&__date
<<<<<<< HEAD
		@include mixins.h7
		@include mixins.extra-bold
=======
>>>>>>> develop
		line-height: normal
		padding-bottom: 12px
		@include mixins.h7
		@include mixins.extra-bold

	&__dates
		display: flex
		gap: 16px


	&__transactions__title
		width: 100px !important
		text-wrap: nowrap
		margin-top: 24px
		margin-bottom: 8px
		@include mixins.h7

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

	&__subtitle
<<<<<<< HEAD
		@include mixins.h7
		@include mixins.semi-bold
=======
>>>>>>> develop
		color: #F0ECEC
		margin-bottom: 12px
		@include mixins.h7
		@include mixins.semi-bold

		&__from
<<<<<<< HEAD
			@include mixins.h8
			font-size: 10px !important
			@include mixins.semi-bold
=======
			font-size: 10px !important
>>>>>>> develop
			color: #F0ECEC
			line-height: normal
			margin-bottom: 2px
			@include mixins.h8
			@include mixins.semi-bold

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
<<<<<<< HEAD
=======
	@include mixins.p
	@include mixins.extra-bold
>>>>>>> develop
@include mixins.medium-huge
	.modal
		max-width: 546px
		right: 100px


	ion-modal
		--max-width: 546px
//@include small
//	:deep(.vf-input-group)
//		width: 100%
</style>
