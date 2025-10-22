<template>
	<div v-if="isOpen" class="modal-overlay" @click.self="close">
		<FullScreenLoader v-model="isLoading" />

		<PdfWrapper ref="cryptoAssetAllocationReportPdfRef" filename="assetAllocation.pdf">
			<CryptoAssetAllocationReportPdf
				:accounts="cryptoAccounts"
				:user-name="`${user?.firstName} ${user?.lastName}`"
				:from-date="fromDate"
				:to-date="toDate" />
		</PdfWrapper>

		<PdfWrapper ref="cryptoPortfolioAnalysisReportPdfRef" filename="cryptoPortfolioAnalysisReport.pdf">
			<CryptoPortfolioAnalysisReportPdf
				v-if="dataCryptoPortfolioAnalysisReport"
				:data="dataCryptoPortfolioAnalysisReport"
				:from-date="fromDate"
				:to-date="toDate"
				:user-name="`${user?.firstName} ${user?.lastName}`" />
		</PdfWrapper>

		<PdfWrapper ref="assetGainsLossesReportPdfRef" filename="assetGainsLossesReport.pdf">
			<AssetGainsLossesReportPdf
				v-if="dataAssetGainsLossesReport"
				:data="dataAssetGainsLossesReport"
				:from-date="fromDate"
				:to-date="toDate"
				:user-name="`${user?.firstName} ${user?.lastName}`" />
		</PdfWrapper>
		<PdfWrapper ref="activityHighlightsReportPdfRef" filename="activityHighlightsReport.pdf">
			<ActivityHighlightsReportPdf
				v-if="dataActivityHighlightsReport"
				:data="dataActivityHighlightsReport"
				:from-date="fromDate"
				:to-date="toDate"
				:user-name="`${user?.firstName} ${user?.lastName}`" />
		</PdfWrapper>

		<div class="modal">
			<button class="modal__close" @click="close">×</button>
			<p class="modal__title">{{ $t('assetsReport.downloadReportModal.title') }}</p>
			<div class="parent_date-elements-container">
				<form-kit ref="form$" v-model="data" type="form" @submit="downloadReport">
					<FormKit
						:maxDate="new Date()"
						:placeholder="placeholderDate"
						:label="$t('assetsReport.downloadReportModal.content.dateRange')"
						name="range"
						type="datePicker"
						validation="required" />

					<FormKit
						:label="$t('assetsReport.downloadReportModal.content.transactionType')"
						:options="options"
						name="transactionTypes"
						type="checkbox"
						validation="required" />

					<FormKit
						:label="$t('assetsReport.downloadReportModal.content.fileFormat')"
						:options="optionsFile"
						name="fileFormat"
						type="checkbox"
						validation="required" />
				</form-kit>
			</div>

			<primary-button :disabled="!isValid" class="button" @click="downloadReport"
				>{{ $t('assetsReport.downloadReportModal.button') }}
			</primary-button>
		</div>
	</div>
</template>

<script lang="ts" setup>
import PrimaryButton from '@/components/buttons/PrimaryButton.vue'
import { computed, nextTick, ref, watch } from 'vue'
import { FileTypeAccountStatementEnum } from '@/models/financial-dashboard/file-type.account-statement.enum'

import { useStriga } from '@/stores/striga.store'
import { storeToRefs } from 'pinia'
import FullScreenLoader from '@/components/general/FullScreenLoader.vue'
import { useI18n } from 'vue-i18n'

import { Toasts } from '@/composables/Toasts'
import { uuidv4 } from '@walletconnect/utils'
import { TransactionTypeDownloadCryptoReport } from '@/models/assets-report/transaction-type-download-crypto-report.enum'
import PdfWrapper from '@/components/asset-report/PdfWrapper.vue'
import CryptoAssetAllocationReportPdf from '@/components/asset-report/CryptoAssetAllocationReportPdf/CryptoAssetAllocationReportPdf.vue'
import { useUserStore } from '@/stores/user.store'
import { IGetPortfolioAnalysisPdfRes } from '@/models/assets-report/get-portfolio-analysis-pdf.interface'
import CryptoPortfolioAnalysisReportPdf from '@/components/asset-report/CryptoPortfolioAnalysisReportPdf/CryptoPortfolioAnalysisReportPdf.vue'
import { AssetReportGateway } from '@/api/asset-report.gateway'
import AssetGainsLossesReportPdf from '@/components/asset-report/AssetGainsLossesReportPdf/AssetGainsLossesReportPdf.vue'
import { IGetAssetGainsLossesPdfRes } from '@/models/assets-report/get-asset-gains-losses-pdf.interface'
import ActivityHighlightsReportPdf from '@/components/asset-report/ActivityHighlightsReportPdf/ActivityHighlightsReportPdf.vue'
import Big from 'big.js'
import { Parser } from '@json2csv/plainjs'
import { FilesUtils } from '@/utils/files.utils'

defineProps({
	isOpen: {
		type: Boolean,
		required: true,
	},
})

const cryptoAssetAllocationReportPdfRef = ref<InstanceType<typeof PdfWrapper> | null>(null)
const cryptoPortfolioAnalysisReportPdfRef = ref<InstanceType<typeof PdfWrapper> | null>(null)
const assetGainsLossesReportPdfRef = ref<InstanceType<typeof PdfWrapper> | null>(null)
const activityHighlightsReportPdfRef = ref<InstanceType<typeof PdfWrapper> | null>(null)

const dataCryptoPortfolioAnalysisReport = ref<IGetPortfolioAnalysisPdfRes | null>(null)
const dataAssetGainsLossesReport = ref<IGetAssetGainsLossesPdfRes | null>(null)
const dataActivityHighlightsReport = ref<IGetPortfolioAnalysisPdfRes | null>(null)

const strigaStore = useStriga()
const { cryptoAccounts } = storeToRefs(strigaStore)

const userStore = useUserStore()
const { user } = storeToRefs(userStore)
const { t } = useI18n()
const form$ = ref<any>()

const data = ref<any>({})
const isLoading = ref<boolean>(false)

const isValid = computed(() => form$.value?.node?.context?.state?.valid)

const placeholderDate = computed(() => {
	return t('assetsReport.downloadReportModal.placeholderTextForDate')
})

const options = computed(() => {
	return [
		{
			value: TransactionTypeDownloadCryptoReport.PORTFOLIO_ANALYSIS,
			label: t('assetsReport.downloadReportModal.content.transactionOptions.portfolioAnalysis'),
		},
		{
			value: TransactionTypeDownloadCryptoReport.GAINS_LOSSES,
			label: t('assetsReport.downloadReportModal.content.transactionOptions.gainsLosses'),
		},
		{
			value: TransactionTypeDownloadCryptoReport.ASSET_ALLOCATION,
			label: t('assetsReport.downloadReportModal.content.transactionOptions.assetAllocation'),
		},
		{
			value: TransactionTypeDownloadCryptoReport.ACTIVITY_HIGHLIGHTS,
			label: t('assetsReport.downloadReportModal.content.transactionOptions.activityHighlights'),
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
	if (form$.value)
		data.value = {
			range: null,
			transactionTypes: [],
			fileFormat: [],
		}
	emits('close')
}

const fromDate = computed(() => {
	if (!data.value.range?.length) return ''

	return new Date(data.value.range[0]).toISOString().split('T')[0]
})
const toDate = computed(() => {
	if (!data.value.range?.length) return ''

	return new Date(data.value.range[1]).toISOString().split('T')[0]
})

const saveBlobCsv = async (response: any) => {
	const fileName = `report_${uuidv4()}.csv`

	const blob = new Blob([response], { type: 'application/csv' })

	await FilesUtils.saveFile({
		blob,
		fileType: 'application/csv',
		fileName,
		isOpen: true,
	})

	await Toasts.invokeSuccessToast({ message: t('assetsReport.downloadReportModal.successMessage') })

	close()
}

const loadAccountStatementCSV = async () => {
	isLoading.value = true

	try {
		switch (data.value.transactionTypes[0]) {
			case TransactionTypeDownloadCryptoReport.ASSET_ALLOCATION: {
				const data = cryptoAccounts.value.map(({ currency, availableBalance: { hFiatEquivalentBalance } }) => {
					return {
						currency,
						hFiatEquivalentBalance: new Big(hFiatEquivalentBalance).toNumber(),
					}
				})
				if (!data.length) await Toasts.invokeErrorToast({ message: t('assetsReport.downloadReportModal.errorMessage') })
				else await saveBlobCsv(new Parser().parse(data))

				break
			}
			case TransactionTypeDownloadCryptoReport.ACTIVITY_HIGHLIGHTS: {
				const { items, largestTransactions } = await AssetReportGateway.getActivityHighlightsPdf({
					startDate: new Date(data.value.range[0]).toISOString().split('T')[0],
					endDate: new Date(data.value.range[1]).toISOString().split('T')[0],
				})
				if (!items.length) await Toasts.invokeErrorToast({ message: t('assetsReport.downloadReportModal.errorMessage') })
				else {
					await saveBlobCsv(new Parser().parse(items))
					await saveBlobCsv(new Parser().parse(largestTransactions))
				}
				break
			}
			case TransactionTypeDownloadCryptoReport.PORTFOLIO_ANALYSIS: {
				const { items } = await AssetReportGateway.getPortfolioAnalysisPdf({
					startDate: new Date(data.value.range[0]).toISOString().split('T')[0],
					endDate: new Date(data.value.range[1]).toISOString().split('T')[0],
				})

				if (!items.length) await Toasts.invokeErrorToast({ message: t('assetsReport.downloadReportModal.errorMessage') })
				else await saveBlobCsv(new Parser().parse(items))

				break
			}
			case TransactionTypeDownloadCryptoReport.GAINS_LOSSES: {
				const { gains, loses } = await AssetReportGateway.getAssetGainsLossesPdf({
					startDate: new Date(data.value.range[0]).toISOString().split('T')[0],
					endDate: new Date(data.value.range[1]).toISOString().split('T')[0],
				})

				if (!gains.length && !loses.length)
					await Toasts.invokeErrorToast({ message: t('assetsReport.downloadReportModal.errorMessage') })
				else await saveBlobCsv(new Parser().parse([...gains, ...loses]))

				break
			}
		}
	} finally {
		isLoading.value = false
	}
}

const saveBlobPdf = async (blob: Blob) => {
	const fileName = `report_${uuidv4()}.pdf`

	await FilesUtils.saveFile({
		blob,
		fileType: 'application/pdf',
		fileName,
		isOpen: true,
	})

	await Toasts.invokeSuccessToast({ message: t('assetsReport.downloadReportModal.successMessage') })

	close()
}

const loadAccountStatementPDF = async () => {
	isLoading.value = true

	dataActivityHighlightsReport.value = null
	dataCryptoPortfolioAnalysisReport.value = null
	dataAssetGainsLossesReport.value = null

	await nextTick(async () => {
		try {
			switch (data.value.transactionTypes[0]) {
				case TransactionTypeDownloadCryptoReport.ASSET_ALLOCATION:
					await new Promise((resolve) => {
						setTimeout(async () => {
							if (!cryptoAssetAllocationReportPdfRef.value) return

							const blob = await cryptoAssetAllocationReportPdfRef.value.exportToPDF()

							await saveBlobPdf(blob)
							resolve()
						}, 3_000)
					})

					break
				case TransactionTypeDownloadCryptoReport.ACTIVITY_HIGHLIGHTS:
					dataActivityHighlightsReport.value = await AssetReportGateway.getActivityHighlightsPdf({
						startDate: new Date(data.value.range[0]).toISOString().split('T')[0],
						endDate: new Date(data.value.range[1]).toISOString().split('T')[0],
					})
					if (dataActivityHighlightsReport.value.items.length > 0)
						await new Promise((resolve) => {
							setTimeout(async () => {
								if (!activityHighlightsReportPdfRef.value) return

								const blob = await activityHighlightsReportPdfRef.value.exportToPDF()
								await saveBlobPdf(blob)
								resolve()
							}, 2_000)
						})
					else await Toasts.invokeErrorToast({ message: t('assetsReport.downloadReportModal.errorMessage') })
					break
				case TransactionTypeDownloadCryptoReport.PORTFOLIO_ANALYSIS:
					dataCryptoPortfolioAnalysisReport.value = await AssetReportGateway.getPortfolioAnalysisPdf({
						startDate: new Date(data.value.range[0]).toISOString().split('T')[0],
						endDate: new Date(data.value.range[1]).toISOString().split('T')[0],
					})

					if (dataCryptoPortfolioAnalysisReport.value.items.length > 0)
						await new Promise((resolve) => {
							setTimeout(async () => {
								if (!cryptoPortfolioAnalysisReportPdfRef.value) return
								const blob = await cryptoPortfolioAnalysisReportPdfRef.value.exportToPDF()
								await saveBlobPdf(blob)
								resolve()
							}, 2_000)
						})
					else await Toasts.invokeErrorToast({ message: t('assetsReport.downloadReportModal.errorMessage') })
					break
				case TransactionTypeDownloadCryptoReport.GAINS_LOSSES:
					dataAssetGainsLossesReport.value = await AssetReportGateway.getAssetGainsLossesPdf({
						startDate: new Date(data.value.range[0]).toISOString().split('T')[0],
						endDate: new Date(data.value.range[1]).toISOString().split('T')[0],
					})

					if (dataAssetGainsLossesReport.value.gains.length > 0 || dataAssetGainsLossesReport.value.loses.length > 0)
						await new Promise((resolve) => {
							setTimeout(async () => {
								if (!assetGainsLossesReportPdfRef.value) return

								const blob = await assetGainsLossesReportPdfRef.value.exportToPDF()
								await saveBlobPdf(blob)
								resolve()
							}, 2_000)
						})
					else await Toasts.invokeErrorToast({ message: t('assetsReport.downloadReportModal.errorMessage') })
					break
			}
		} finally {
			isLoading.value = false
		}
	})
}

const saveBlobJson = async (response: any) => {
	const blob = new Blob([JSON.stringify(response, null, 2)], { type: 'application/json' })
	const fileName = `report_${uuidv4()}}.json`

	await FilesUtils.saveFile({
		blob,
		fileType: 'application/json',
		fileName,
		isOpen: true,
	})

	await Toasts.invokeSuccessToast({ message: t('assetsReport.downloadReportModal.successMessage') })

	close()
}

const loadAccountStatementJSON = async () => {
	isLoading.value = true

	try {
		switch (data.value.transactionTypes[0]) {
			case TransactionTypeDownloadCryptoReport.ASSET_ALLOCATION: {
				await saveBlobJson(
					cryptoAccounts.value.map(({ currency, availableBalance: { hFiatEquivalentBalance } }) => {
						return {
							currency,
							hFiatEquivalentBalance: new Big(hFiatEquivalentBalance).toNumber(),
						}
					})
				)

				break
			}
			case TransactionTypeDownloadCryptoReport.ACTIVITY_HIGHLIGHTS: {
				const response = await AssetReportGateway.getActivityHighlightsPdf({
					startDate: new Date(data.value.range[0]).toISOString().split('T')[0],
					endDate: new Date(data.value.range[1]).toISOString().split('T')[0],
				})

				if (!response.items.length) {
					await Toasts.invokeErrorToast({ message: t('assetsReport.downloadReportModal.errorMessage') })
					break
				} else await saveBlobJson(response)

				break
			}
			case TransactionTypeDownloadCryptoReport.PORTFOLIO_ANALYSIS: {
				const response = await AssetReportGateway.getPortfolioAnalysisPdf({
					startDate: new Date(data.value.range[0]).toISOString().split('T')[0],
					endDate: new Date(data.value.range[1]).toISOString().split('T')[0],
				})
				if (response.countTransactions === 0) {
					await Toasts.invokeErrorToast({ message: t('assetsReport.downloadReportModal.errorMessage') })
					break
				} else await saveBlobJson(response)
				break
			}
			case TransactionTypeDownloadCryptoReport.GAINS_LOSSES: {
				const response = await AssetReportGateway.getAssetGainsLossesPdf({
					startDate: new Date(data.value.range[0]).toISOString().split('T')[0],
					endDate: new Date(data.value.range[1]).toISOString().split('T')[0],
				})

				if (!response.gains.length || !response.loses.length) {
					await Toasts.invokeErrorToast({ message: t('assetsReport.downloadReportModal.errorMessage') })
					break
				} else await saveBlobJson(response)

				break
			}
		}
	} finally {
		isLoading.value = false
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
			console.error('Invalid file format selected')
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
watch(
	() => data.value.transactionTypes,
	(newVal) => {
		if (Array.isArray(newVal) && newVal.length > 1) data.value.transactionTypes = [newVal.at(-1)]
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
    line-height: 160%
    color: #F0ECEC
=======
   line-height: 160%
   color: #F0ECEC
   @include mixins.h6
   @include mixins.semi-bold
>>>>>>> develop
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


:deep(.formkit-options)
  gap: 4px
<<<<<<< HEAD
  @include mixins.h7
  @include mixins.semi-bold
=======
>>>>>>> develop
  line-height: normal
  @include mixins.h7
  @include mixins.semi-bold

:deep(.dp__input)
  @include mixins.h7
.modal
  border-radius: 8px
  background: #1c103f
  padding: 24px
  width: 90%
  position: relative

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
    color: #F0ECEC
    line-height: normal
    margin-bottom: 2px
    font-size: 10px !important
    @include mixins.h8
    @include mixins.semi-bold

<<<<<<< HEAD
    &__from
      @include mixins.h8
      font-size: 10px !important
      @include mixins.semi-bold
      color: #F0ECEC
      line-height: normal
      margin-bottom: 2px

.modal__close
  @include mixins.p
  @include mixins.extra-bold
=======

.modal__close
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
</style>
