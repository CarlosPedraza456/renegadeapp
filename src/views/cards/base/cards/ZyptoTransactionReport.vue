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
						type="checkbox" />

					<FormKit
						:label="$t('financialDashboard.reportModal.statusZypto.label')"
						:options="optionsStatus"
						name="statusZypto"
						type="checkbox" />

					<FormKit
						:label="$t('financialDashboard.reportModal.content.fileFormat')"
						:options="optionsFile"
						name="fileFormat"
						type="checkbox"
						validation="required" />
				</form-kit>
			</div>
			<primary-button :disabled="!isValid" class="button" @click="downloadReport"
				>{{ $t('financialDashboard.reportModal.buttonZypto') }}
			</primary-button>
		</div>
	</div>
	<base-dialog :is-modal-opened="transactionProcessingModalOpened" @close-modal="closeTransactionProcessingModal">
		<article class="modalTransaction">
			<span class="icon-Inbox" style="font-size: 50px"></span>

			<h6 class="modalTransaction__title">
				{{ $t('financialDashboard.reportModal.transactionProcessingModal.title', { type: state.fileFormat }) }}
			</h6>

			<span class="modalTransaction__text">
				{{
					$t('financialDashboard.reportModal.transactionProcessingModal.description', {
						type: state.fileFormat,
						email: formattedEmail,
					})
				}}
			</span>
			<primary-button @click="closeTransactionProcessingModal" class="extra-bold h7 modal__button">{{
				$t('financialDashboard.reportModal.transactionProcessingModal.button')
			}}</primary-button>
		</article>
	</base-dialog>
</template>

<script lang="ts" setup>
import PrimaryButton from '@/components/buttons/PrimaryButton.vue'
import { computed, ref, watch } from 'vue'
import { FileTypeAccountStatementEnum } from '@/models/financial-dashboard/file-type.account-statement.enum'
import FullScreenLoader from '@/components/general/FullScreenLoader.vue'
import { useI18n } from 'vue-i18n'
import { useUserStore } from '@/stores/user.store'
import { storeToRefs } from 'pinia'
import { Toasts } from '@/composables/Toasts'

import { ZyptoPremiumVirtualGateway } from '@/api/zypto-premium-virtual/zypto-premium-virtual.gateway'
import moment from 'moment'
import BaseDialog from '@/components/modals/BaseDialog.vue'

const props = defineProps({
	isOpen: {
		type: Boolean,
		required: true,
	},
})

const { t } = useI18n()
const form$ = ref<any>()

const data = ref<any>({})
const isLoading = ref<boolean>(false)

const isValid = computed(() => form$.value?.node?.context?.state?.valid)

const placeholderDate = computed(() => {
	return t('financialDashboard.reportModal.placeholderTextForDate')
})

const transactionProcessingModalOpened = ref<boolean>(false)

const openTransactionProcessingModal = () => {
	transactionProcessingModalOpened.value = true
}
const closeTransactionProcessingModal = () => {
	transactionProcessingModalOpened.value = false
}

const state = ref({
	from: [],
	transactionTypes: [''],
	fileFormat: FileTypeAccountStatementEnum.PDF,
})

const userStore = useUserStore()
const { user } = storeToRefs(userStore)

const formattedEmail = computed(() => formatEmail(user.value.email))

const formatEmail = (email) => {
	const [localPart, domain] = email.split('@')
	const maskedLocalPart = localPart.slice(0, 4) + '****'
	return `${maskedLocalPart}@${domain}`
}

enum TransactionBaseType {
	TOP_UPS = 'refill',
	EXPENSES = 'spend',
}

enum TransactionStatus {
	completed = 'completed',
	pending = 'pending',
}

const options = computed(() => {
	return [
		{
			value: TransactionBaseType.TOP_UPS,
			label: t('financialDashboard.reportModal.content.transactionOptions.topUps'),
		},

		{
			value: TransactionBaseType.EXPENSES,
			label: t('financialDashboard.reportModal.content.transactionOptions.expenses'),
		},
	]
})

const optionsStatus = computed(() => {
	return [
		{
			value: TransactionStatus.completed,
			label: t('financialDashboard.reportModal.statusZypto.completed'),
		},
		{
			value: TransactionStatus.pending,
			label: t('financialDashboard.reportModal.statusZypto.pending'),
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

const emits = defineEmits(['close'])

const downloadReport = async () => {
	if (!isValid.value) return

	isLoading.value = true
	try {
		const params: any = {
			fileType: data.value.fileFormat[0],
			status: data.value.statusZypto,
			type: data.value.transactionTypes,
			fromDate: moment(data.value.range[0]).startOf('day').toISOString(),
			toDate: moment(data.value.range[1]).endOf('day').toISOString(),
		}

		await ZyptoPremiumVirtualGateway.getSendReportToEmail(params)

		openTransactionProcessingModal()
	} catch {
		await Toasts.invokeErrorToast({
			message: t('financialDashboard.reportModal.errorZypto'),
		})
	} finally {
		isLoading.value = false
		close()
		data.value = {
			range: null,
			transactionTypes: [],
			statusZypto: [],
			fileFormat: [],
		}
	}
}

watch(
	() => props.isOpen,
	(isOpen) => {
		if (isOpen) document.body.classList.add('no-scroll')
		else document.body.classList.remove('no-scroll')
	}
)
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

body.no-scroll
	overflow: hidden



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

:deep(.formkit-options)
	display: grid
	grid-template-columns: 65% 35%
	gap: 2px
:deep(.formkit-label)
	@include mixins.h8
:deep(.dp__input )
	@include mixins.h7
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


:deep(.date-element input)
	width: 100px
	@include mixins.h8

:deep(.inRange)
	background: rgba(0, 133, 255, 0.17) !important

:deep(.flatpickr-day)
	max-width: none
	--vf-primary: rgba(0, 133, 255, 0) !important

:deep(.startRange)
	background: rgba(0, 133, 255, 0.17) !important
	border-color: rgba(0, 133, 255, 0) !important

:deep(.endRange)
	background: rgba(0, 133, 255, 0.17) !important
	border-color: rgba(0, 133, 255, 0) !important


:deep(.formkit-outer)
	margin-bottom: 1px!important
	margin-top: 12px !important
:deep(.formkit-fieldset)
	padding-bottom: 0 !important

.modalTransaction
	display: flex
	flex-direction: column
	align-items: center
	justify-content: center
	gap: 16px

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
<<<<<<< HEAD
		color: #F0ECEC
		text-align: center
		font-size: 14px !important
		@include mixins.semi-bold
=======
>>>>>>> develop
		line-height: normal
		padding-bottom: 8px
		word-wrap: normal
		overflow-wrap: normal
		color: #F0ECEC
<<<<<<< HEAD
		@include mixins.h7
		@include mixins.extra-bold
=======
		text-align: center
		font-size: 14px !important
		@include mixins.semi-bold

	&__close
>>>>>>> develop
		line-height: normal
		padding-top: 20px
		color: #F0ECEC
		@include mixins.h7
		@include mixins.extra-bold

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

	:deep(.formkit-label)
		@include mixins.h7
	:deep(.formkit-legend)
		@include mixins.h7

	ion-modal
		--max-width: 546px
</style>
