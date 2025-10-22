<template>
	<mobile-adapter-layout>
		<template #header>
			<rng-header :can-go-back="true">
				<template v-slot:left>
					<span class="p extra-bold">{{ $t('enterAmountSepa.header') }}</span>
				</template>
			</rng-header>
		</template>

		<article class="transfer">
			<div class="enter-amount">
				<div class="amount">
					<money3
						ref="inputRef"
						class="amount__input"
						v-model.number="rawValue"
						v-bind="{
							masked: false,
							prefix: '€ ',
							suffix: '',
							thousands: ',',
							decimal: '.',
							precision: 2,
							disableNegative: true,
							disabled: false,
							min: null,
							max: null,
							allowBlank: false,
							minimumNumberOfCharacters: 0,
							shouldRound: true,
							focusOnRight: true,
						}"></money3>
					<div class="amount__beneficiary">
						<p class="amount__beneficiary__text">{{ $t('enterAmountSepa.to') }}</p>
						<p class="amount__beneficiary__name">{{ beneficiaryName }}</p>

						<img
							v-if="isLoading"
							class="order-confirmation__loader amount__beneficiary__loader"
							:src="resolveImageUrl('loader.svg')" />
						<template v-else>
							<template v-if="!isExistsBeneficiary">
								<span
									v-if="!isJustCreatedBeneficiary"
									@click="createBeneficiary"
									class="icon-add-beneficiary amount__beneficiary__icon"></span>
								<span v-else class="icon-simple-check"></span>
							</template>
						</template>
					</div>
				</div>

				<div class="enter-amount__bottom_part">
					<div class="bottom_part__from">
						<div class="bottom_part__from__block">
							<p class="bottom_part__from__text">{{ $t('enterAmountSepa.from') }}</p>
							<TruncateText class="bottom_part__from__account" :max-width="150">
								{{ ibanEUR }}
							</TruncateText>
						</div>

						<p class="bottom_part__amount">{{ eurBalance }}</p>
					</div>

					<primary-button
						:loading="isLoading || isWalletLoading"
						:disabled="!isEnoughMoney || isOverOutBoundLimit"
						@click="onClickSubmit">
						{{ $t('enterAmountSepa.button') }}
					</primary-button>
				</div>
			</div>
		</article>
	</mobile-adapter-layout>
</template>
<script setup lang="ts">
import RngHeader from '@/components/RngHeader.vue'
import PrimaryButton from '@/components/buttons/PrimaryButton.vue'
import { computed, onMounted, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { Money3 } from 'v-money3'
import TruncateText from '@/components/general/TruncateText.vue'
import { useStriga } from '@/stores/striga.store'
import { storeToRefs } from 'pinia'
import { resolveImageUrl } from '@/composables/imageUtils'
import { Toasts } from '@/composables/Toasts'
import MobileAdapterLayout from '@/layouts/MobileAdapterLayout.vue'
import { InnerBeneficiaryGateway } from '@/api/beneficiary/InnerBeneficiaryGateway'
import { IStrigaNative } from '@/models/striga/striga.native.interface'
import { StrigaGateway } from '@/api/striga'
import { outboundLimitLeftStriga } from '@/composables/striga/outboundLimitLeft.striga'
import logger from '@/config/loggers'

const inputRef = ref<HTMLInputElement | null>(null)
const rawValue = ref<number>(0)

const isExistsBeneficiary = ref(true)
const isLoading = ref(false)
const isWalletLoading = ref(false)
const beneficiaryNameRemote = ref<string>('')
const isJustCreatedBeneficiary = ref(false)
const strigaStore = useStriga()
const { eurAccount, eurBalance, ibanEUR } = storeToRefs(strigaStore)

const router = useRouter()

const strigaNative = ref<IStrigaNative | null>(null)

const { outboundLimitLeft } = outboundLimitLeftStriga(strigaNative)

const isOverOutBoundLimit = computed(() => {
	return rawValue.value >= outboundLimitLeft.value
})

const beneficiaryName = computed(() => {
	if (beneficiaryNameRemote.value) return beneficiaryNameRemote.value

	return route.query.accountId || '-'
})

const MAX_AMOUNT = 999_999.99

const numberValue = computed(() => Math.min(rawValue.value, MAX_AMOUNT))

const isEnoughMoney = computed(() => {
	if (!eurAccount.value) return false

	const {
		availableBalance: { hFiatEquivalentBalance },
	} = eurAccount.value

	const amount = parseFloat(hFiatEquivalentBalance)

	return amount >= numberValue.value && numberValue.value > 0
})

const route = useRoute()

const createBeneficiary = async () => {
	if (!route.query?.accountId || !route.query?.firstName || !route.query?.lastName) return
	isLoading.value = true
	try {
		await InnerBeneficiaryGateway.add({
			accountId: route.query?.accountId,
			firstName: route.query?.firstName,
			lastName: route.query?.lastName,
		})

		isJustCreatedBeneficiary.value = true

		await Toasts.invokeSuccessToast({ message: `${route.query?.firstName} ${route.query?.lastName} has been added` })
	} catch (e) {
		logger.error(e)
	} finally {
		isLoading.value = false
	}
}

const onClickSubmit = () => {
	if (!route.query.accountId || !beneficiaryName.value) return

	router.push({
		path: '/tabs/review-within-transfer',
		query: {
			name: beneficiaryName.value,
			accountId: route.query?.accountId,
			amount: rawValue.value.toFixed(2),
		},
	})

	rawValue.value = 0
}

watch(
	() => route.query,
	async () => {
		isExistsBeneficiary.value = ''

		if (!route.query?.accountId) return

		isLoading.value = true
		try {
			const response = await InnerBeneficiaryGateway.getOne({
				accountId: route.query?.accountId,
			})

			isExistsBeneficiary.value = Boolean(response)

			if (response) beneficiaryNameRemote.value = `${response.firstName} ${response.lastName}`
		} catch (e) {
			logger.error(e)
		} finally {
			isLoading.value = false
		}
	},
	{
		immediate: true,
	}
)

onMounted(async () => {
	isWalletLoading.value = true

	try {
		await strigaStore.loadWallet(true)
		await strigaStore.loadAccountEur(true)
		strigaNative.value = await StrigaGateway.getNative()

		if (inputRef.value && inputRef.value?.$el) inputRef.value?.$el.focus()
	} catch (e) {
		logger.error(e)
	} finally {
		isWalletLoading.value = false
	}
})
</script>

<style lang="sass" scoped>
@use "/src/sass/abstracts/mixins" as mixins
@use "/src/sass/abstracts/variables" as variables
.enter-amount
	display: flex
	flex-direction: column
	justify-content: space-between


	&__bottom_part
		display: flex
		flex-direction: column
		gap: 18px

.bottom_part
	&__amount
		color: var(--Purple-1, #AB8FE9) !important
		text-align: center !important
		font-family: Satoshi, sans-serif !important
		font-size: 14px !important
		font-style: normal !important
		font-weight: 500 !important

	&__from
		display: flex
		flex-direction: row
		align-items: center
		border-radius: 8px
		justify-content: space-between
		border: 0.5px solid var(--Card-strokes, rgba(183, 159, 250, 0.28))
		background: var(--card-background, rgba(0, 133, 255, 0.17))
		backdrop-filter: blur(5px)
		padding: 13px 16px 13px 8px

		&__block
			display: flex
			gap: 6px
			align-items: center

		&__text
			color: var(--Purple-1, #AB8FE9) !important
			text-align: center !important
			font-family: Satoshi, sans-serif !important
			font-size: 14px !important
			font-style: normal !important
			font-weight: 400 !important
			line-height: normal !important

		&__account
			color: var(--new-white-less-white, #F0ECEC)
			font-family: Satoshi, sans-serif
			font-size: 14px
			font-style: normal
			font-weight: 700
			line-height: normal

.transfer
	display: flex
	flex-direction: column
	justify-content: flex-start
	width: 100%
	height: calc(100dvh - var(--header-height))
	gap: 16px 17px
	padding: var(--screen-padding)

.enter-amount
	display: flex
	flex-direction: column
	justify-content: space-between
	height: 100%

.amount
	display: flex
	align-items: center
	justify-content: center
	flex-direction: column
	margin-top: 50px

	&__input
		background: none
		border: none
		width: 100%
		box-sizing: border-box
		text-align: center
		min-width: 50px
		max-width: 300px
		color: var(--new-white-less-white, #F0ECEC) !important
		font-family: Satoshi, sans-serif !important
		font-size: 48px !important
		font-style: normal !important
		font-weight: 400 !important
		line-height: 160% !important

		&:focus
			outline: none

	&__beneficiary
		margin-top: 8px
		display: flex
		justify-content: center
		align-items: center
		gap: 6px

		&__text
<<<<<<< HEAD
			@include mixins.h7
			@include mixins.regular
=======
>>>>>>> develop
			color: #AB8FE9
			@include mixins.h7
			@include mixins.regular

		&__name
			@include mixins.h7
			@include mixins.extra-bold

		&__icon
			@include mixins.h6

		&__loader
			width: 35px
			height: 35px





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
	&__text
		@include mixins.h5
.recipient-info
	display: flex
	flex-direction: column
	justify-content: space-between
	height: calc(100vh - var(--tabs-height) - var(--header-height))

	&__form
		display: flex
		flex-direction: column
		row-gap: 16px
</style>
