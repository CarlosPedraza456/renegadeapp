<template>
	<mobile-adapter-layout>
		<template #header>
			<rng-header :can-go-back="true">
				<template v-slot:left>
					<div>
						<span class="p extra-bold">
							{{ $t('transaction.title') }}
						</span>
					</div>
				</template>
			</rng-header>
		</template>

		<div class="one-transaction">
			<FullScreenLoader v-model="state.isLoading" />

			<div class="one-transaction__icon" :class="{ placeholder: !transaction?.icon }">
				<span style="font-size: 25px" :class="`icon-${transaction?.icon}`"></span>
			</div>

			<p class="one-transaction__status" :class="{ placeholder: !transaction?.icon }" v-html="transaction?.status" />
			<p
				class="one-transaction__amount"
				:class="{
					placeholder: !transaction?.icon,
					['one-transaction__amount__without__memo']: transaction?.icon && !transaction?.memo,
				}"
				v-html="transaction?.amount" />
			<div class="one-transaction__memo__wrapper">
				<p class="one-transaction__memo" :class="{ placeholder: !transaction?.icon }">{{ transaction?.memo }}</p>
			</div>

			<div v-if="transaction && transaction.benefit" class="one-transaction__benefit">
				<span class="icon-info-popup one-transaction__benefit__info"></span>
				<p class="one-transaction__benefit__text">
					<i18n-t keypath="transaction.benefit.title">
						<template #benefitAmount>
							{{ (Number(transaction?.benefit?.amountPayoutEur || 0) / 100).toFixed(2) }}
						</template>
						<template #rewardAmount>
							{{
								(
									Number(transaction?.benefit?.amountTransactionEur || 0) / 100 -
									Number(transaction?.benefit?.amountPayoutEur || 0) / 100
								).toFixed(2)
							}}
						</template>
					</i18n-t>

					<a class="one-transaction__benefit__link" @click="clickBenefitHub">{{ $t('transaction.benefit.link') }}</a>
				</p>
			</div>

			<div class="one-transaction__description__wrapper" :class="{ placeholder: !transaction }">
				<div v-if="transaction" class="one-transaction__description">
					<text-clamp
						:class="{ placeholder: !transaction?.descriptionTitle }"
						:autoResize="true"
						class="one-transaction__description__details"
						:text="transaction?.descriptionTitle || ''"
						:max-lines="1" />

					<template v-if="transaction?.descriptions">
						<div v-for="item of transaction.descriptions" :key="item.value" class="one-transaction__description__item">
							<text-clamp class="one-transaction__description__item__name" :text="item.name" :max-lines="1" />

							<div class="one-transaction__description__item__value">
								<text-clamp
									:autoResize="true"
									:class="{
										['one-transaction__description__item__value__link']:
											item.type === OneTransactionReportItemType.LINK,
										['one-transaction__description__item__value__text']: [
											OneTransactionReportItemType.TEXT,
											OneTransactionReportItemType.HASH,
										].includes(item.type),
										...(item.type === OneTransactionReportItemType.MCC && {
											['one-transaction__description__item__value__mcc__excluded']: state.isExcludedMcc,
											['one-transaction__description__item__value__mcc__included']: !state.isExcludedMcc,
										}),
									}"
									@click="clickOnItem(item)"
									:text="item.type === OneTransactionReportItemType.HASH ? formatHash(item.value) : item.value"
									:max-lines="1">
								</text-clamp>

								<div v-if="item?.copy" class="one-transaction__description__item__copy">
									<CopyButton :state="getValueToCopy(item)" />
								</div>
							</div>
						</div>
					</template>
				</div>
			</div>

			<div v-if="!state.isExcludedMcc && transaction?.rng" class="one-transaction__earned">
				<img :src="resolveImageUrl('rng-coin.png')" class="one-transaction__earned__coins" />

				<div class="one-transaction__earned__left">
					<p class="one-transaction__earned__left__title">{{ $t('transaction.rngEarned') }}</p>
					<p class="one-transaction__earned__left__rng">{{ transaction?.rng }}</p>
				</div>

				<img class="one-transaction__earned__right" :src="resolveImageUrl('rng-big-coin.svg')" />
			</div>
			<div v-if="isPriorityPassTransaction" @click="goToMainPriorityPassPage" class="one-transaction__earned">
				<img :src="resolveImageUrl('rng-coin.png')" class="one-transaction__earned__coins" />

				<div class="one-transaction__earned__left">
					<p class="one-transaction__earned__left__title">Transaction eligible for rewards</p>
					<p class="one-transaction__earned__left__text">Claim refund here</p>
				</div>

				<img class="one-transaction__earned__right" :src="resolveImageUrl('rng-big-coin.svg')" />
			</div>

			<div class="one-transaction__share">
				<div class="one-transaction__share__item" v-for="item of actions" :key="item.icon" @click="item.cb">
					<div :class="{ placeholder: !transaction }" class="one-transaction__share__item__img">
						<span v-if="transaction" :class="`icon-${item?.icon}`"></span>
					</div>

					<p :class="{ placeholder: !transaction }">
						<template v-if="transaction">
							{{ item.title }}
						</template>
					</p>
				</div>
			</div>
		</div>
	</mobile-adapter-layout>
</template>
<script setup lang="ts">
import MobileAdapterLayout from '@/layouts/MobileAdapterLayout.vue'
import RngHeader from '@/components/RngHeader.vue'
import { IOneTransaction, IOneTransactionDescriptionItem } from '@/components/one-transaction/one-transaction.interface'
import { resolveImageUrl } from '@/composables/imageUtils'
import CopyButton from '@/components/general/CopyButton.vue'
import { OneTransactionReportItemType } from '@/models/one-transaction-report'
import { computed, reactive, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import FullScreenLoader from '@/components/general/FullScreenLoader.vue'
import { OneTransactionReportGateway } from '@/api/one-transaction-report'
import { uuidv4 } from '@walletconnect/utils'
import { Toasts } from '@/composables/Toasts'
import { isAxiosError } from 'axios'
import { MccExcludeGateway } from '@/api/mcc-exclude/mcc-exclude.gateway'
import logger from '@/config/loggers'
import { useIonRouter } from '@ionic/vue'
import { FilesUtils } from '@/utils/files.utils'

interface IProps {
	transaction?: IOneTransaction | null
}

interface IState {
	isLoading: boolean
	isExcludedMcc: boolean
}

const router = useIonRouter()
const props = withDefaults(defineProps<IProps>(), {
	transaction: null,
})
const state = reactive<IState>({
	isLoading: false,
	isExcludedMcc: false,
})

const isPriorityPassTransaction = computed<boolean>(() => {
	if (!props.transaction) return false
	if (!props.transaction?.memo) return false

	return props.transaction.memo.toLowerCase().includes('priority pass')
})
const { t } = useI18n()

function goToMainPriorityPassPage() {
	router.push({ name: 'prioritypass' })
}

const clickOnItem = (item: IOneTransactionDescriptionItem) => {
	if (item.type === OneTransactionReportItemType.LINK)
		if (item.cl) item.cl()
		else if (item.href) window.open(item.href, '_blank')
}

const getValueToCopy = (item: IOneTransactionDescriptionItem): string => {
	switch (item.type) {
		case OneTransactionReportItemType.LINK:
			return item.href as string
		case OneTransactionReportItemType.TEXT:
		case OneTransactionReportItemType.HASH:
		case OneTransactionReportItemType.MCC:
			return item.value
		default:
			return ''
	}
}

const formatHash = (hash: string): string => {
	if (!hash) return ''
	return hash.substring(0, 3) + '...' + hash.substring(hash.length - 2)
}

const actions = computed<{ icon: string; title: string; cb: () => Promise<void> | void }[]>(() => [
	{
		icon: 'share',
		title: t('transaction.action.shareDetails'),
		cb: async () => {
			if (!props.transaction) return

			state.isLoading = true

			try {
				const blobResponse = await OneTransactionReportGateway.createReport({
					title: props.transaction.descriptionTitle,
					memo: props.transaction.amount,
					items: props.transaction.descriptions.map(({ type, name, value, href }) => {
						return {
							type: type === OneTransactionReportItemType.MCC ? OneTransactionReportItemType.TEXT : type,
							name,
							value,
							href,
						}
					}),
				})

				const fileName = `transaction_report_${uuidv4()}.pdf`

				await FilesUtils.saveFile({
					blob: blobResponse,
					fileType: 'application/pdf',
					fileName,
					isOpen: false,
					shared: {
						description: 'Transaction Report',
						title: 'Details of transaction! Download the PDF for full information!',
					},
				})
			} catch (e) {
				if (isAxiosError(e)) Toasts.invokeErrorToast({ message: t('transaction.report.errorMessage') })
			} finally {
				state.isLoading = false
			}
		},
	},
	{
		icon: 'save-receipt',
		title: t('transaction.action.saveReceipt'),
		cb: async () => {
			if (!props.transaction) return

			state.isLoading = true

			try {
				const blobResponse = await OneTransactionReportGateway.createReport({
					title: props.transaction.descriptionTitle,
					memo: props.transaction.amount,
					items: props.transaction.descriptions.map(({ type, name, value, href }) => {
						return {
							type: type === OneTransactionReportItemType.MCC ? OneTransactionReportItemType.TEXT : type,
							name,
							value,
							href,
						}
					}),
				})

				const fileName = `transaction_report_${uuidv4()}.pdf`

				await FilesUtils.saveFile({
					blob: blobResponse,
					fileName,
					fileType: 'application/pdf',
					isOpen: true,
				})

				await Toasts.invokeSuccessToast({ message: t('transaction.report.successMessage') })
			} catch (e) {
				if (isAxiosError(e)) Toasts.invokeErrorToast({ message: t('transaction.report.errorMessage') })
			} finally {
				state.isLoading = false
			}
		},
	},
])

const clickBenefitHub = () => {
	router.push('/tabs/benefits')
}

watch(
	() => props.transaction,
	async () => {
		if (!props.transaction?.mcc || !props.transaction.date) return

		state.isLoading = true

		try {
			const { excluded } = await MccExcludeGateway.checkIsMccExcluded(props.transaction.mcc, props.transaction.date)

			state.isExcludedMcc = excluded
		} catch (e) {
			logger.error(e)
		} finally {
			state.isLoading = false
		}
	},
	{
		immediate: true,
		deep: true,
	}
)
</script>

<style lang="sass" scoped>
@use "/src/sass/abstracts/mixins" as mixins
@use "/src/sass/abstracts/variables" as variables

:deep(.text-clamp.one-transaction__description__item__value__link span span)
	color: #0085FF !important

:deep(.text-clamp.one-transaction__description__item__value__text span span)
	color: #F0ECEC !important

:deep(.text-clamp.one-transaction__description__item__value__mcc__excluded span span)
	color: #C53232 !important

:deep(.text-clamp.one-transaction__description__item__value__mcc__included span span)
	color: #23FC6C !important

.one-transaction
	padding: 24px 9px
	display: flex
	flex-direction: column
	align-items: center

	&__benefit
		border-radius: 8px
		border: 0.5px solid var(--Card-strokes, rgba(183, 159, 250, 0.28))
		background: rgba(0, 133, 255, 0.17)
		backdrop-filter: blur(5px)
		margin-bottom: 16px
		padding: 8px 10px
		display: flex
		gap: 8px
		align-items: center

		&__info
			color: #FC9F33

		&__text
			color: #F3C930
<<<<<<< HEAD
			@include mixins.h8
=======
>>>>>>> develop
			line-height: normal
			@include mixins.h8

		&__link
			color: #0085FF
<<<<<<< HEAD
			@include mixins.h8
=======
>>>>>>> develop
			cursor: pointer
			@include mixins.h8

	&__earned
		width: calc(100% - 30px)
		margin-top: 8px
		position: relative
		border-radius: 8px
		border: 0.5px solid rgba(183, 159, 250, 0.28)
		background: rgba(0, 133, 255, 0.17)
		box-shadow: 0 5px 25px 2px rgba(252, 159, 51, 0.25)
		padding: 10px 16px
		display: flex
		align-items: center
		gap: 8px


		&__coins
			width: 41px
			height: 41px


		&__left
			display: flex
			flex-direction: column
			gap: 2px

			&__title
				@include mixins.h7
				@include mixins.semi-bold

			&__rng
				@include mixins.h7
				@include mixins.extra-bold

			&__text
				color: #FC9F33
				line-height: normal
				@include mixins.h7
				@include mixins.semi-bold

		&__right
			position: absolute
			top: 0
			right: 0
			height: 100%

	&__icon
		flex: none
		width: 50px
		height: 50px
		border-radius: 23px
		background: #3F3166
		display: flex
		align-items: center
		justify-content: center
		margin-bottom: 16px

	&__status
		color: #F0ECEC
		text-align: center
<<<<<<< HEAD
		@include mixins.p
		@include mixins.semi-bold
=======
>>>>>>> develop
		margin-bottom: 16px
		padding: 0 48px
		@include mixins.p
		@include mixins.semi-bold

	&__amount
		color: #F0ECEC
		text-align: center
<<<<<<< HEAD
		@include mixins.h5
		@include mixins.extra-bold
=======
>>>>>>> develop
		margin-bottom: 16px
		padding: 0 48px
		@include mixins.h5
		@include mixins.extra-bold

		&__without__memo
			margin-bottom: 0 !important

	&__memo
		color: #F0ECEC
		text-align: center
<<<<<<< HEAD
		@include mixins.p
		@include mixins.semi-bold
=======
>>>>>>> develop
		line-height: 21.6px
		@include mixins.p
		@include mixins.semi-bold

		&__wrapper
			padding: 0 48px
			margin-bottom: 24px
			max-width: 100%


	&__share
		display: flex
		flex-wrap: nowrap
		gap: 32px
		margin-top: 24px

		&__item
			display: flex
			flex-direction: column
			gap: 8px
			align-items: center


			&__img
				width: 42px
				border-radius: 55555px
				display: flex
				justify-content: center
				align-items: center
				height: 42px
				background-color: #3F3166

	&__description
		border-radius: 8px
		border: 0.5px solid rgba(183, 159, 250, 0.28)
		background: rgba(0, 133, 255, 0.17)
		backdrop-filter: blur(5px)
		padding: 16px
		display: flex
		flex-direction: column


		&__item
			border-top: 1px solid rgba(255, 255, 255, 0.2)
			width: 100%
			padding: 8px 0
			display: grid
			grid-template-columns: minmax(60px, auto) 1fr
			align-items: center
			column-gap: 6px

			&:last-of-type
				padding-bottom: 0

			&__copy
				width: 16px

			&__name
<<<<<<< HEAD
				@include mixins.h8
				@include mixins.regular
=======
>>>>>>> develop
				color: #C9C9C9
				flex: none
				max-width: 180px
				height: 13px
				@include mixins.h8
				@include mixins.regular

			&__value
				width: 100%
				min-width: 0
				justify-content: flex-end
				display: flex
				align-items: center
				flex-wrap: nowrap
				justify-self: end
				gap: 6px
				flex: none

				&__text
<<<<<<< HEAD
					@include mixins.h8
					@include mixins.regular
=======
>>>>>>> develop
					color: #F0ECEC !important
					min-width: 0
					overflow: hidden
					text-overflow: ellipsis
					white-space: nowrap
					@include mixins.h8
					@include mixins.regular

				&__mcc__excluded
<<<<<<< HEAD
					@include mixins.h8
					@include mixins.regular
=======
>>>>>>> develop
					color: #C53232 !important
					min-width: 0
					overflow: hidden
					text-overflow: ellipsis
					white-space: nowrap
					@include mixins.h8
					@include mixins.regular

				&__mcc__included
<<<<<<< HEAD
					@include mixins.h8
					@include mixins.regular
=======
>>>>>>> develop
					color: #23FC6C !important
					min-width: 0
					overflow: hidden
					text-overflow: ellipsis
					white-space: nowrap
					@include mixins.h8
					@include mixins.regular

				&__link
<<<<<<< HEAD
					@include mixins.h8
					@include mixins.regular
=======
>>>>>>> develop
					color: #0085FF
					cursor: pointer
					@include mixins.h8
					@include mixins.regular

		&__wrapper
			width: 100%
			padding: 16px 15px
			border-radius: 8px
			background: #1C103F

			&.placeholder
				min-height: 150px

		&__details
<<<<<<< HEAD
			@include mixins.h7
			@include mixins.extra-bold
=======
>>>>>>> develop
			margin-bottom: 8px
			@include mixins.h7
			@include mixins.extra-bold
</style>
