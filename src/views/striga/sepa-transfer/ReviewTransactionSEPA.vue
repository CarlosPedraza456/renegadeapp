<template>
	<mobile-adapter-layout>
		<template #header>
			<rng-header :can-go-back="true">
				<template v-slot:left>
					<span class="p extra-bold">{{ $t('payment.header') }}</span>
				</template>
			</rng-header>
		</template>

		<article class="transfer">
			<div class="enter-memo">
				<div class="enter-memo__top">
					<div class="transfer_details">
						<div class="transfer_details__block">
							<div class="transfer_details__icon_container">
								<img class="transfer_details__icon_container_icon" :src="resolveImageUrl('logorng.svg')" />
							</div>

							<div class="transfer_details__describe">
								<p
									v-if="isWalletLoading"
									class="transfer_details__describe__title placeholder"
									:style="{ width: '120px' }"></p>

								<TruncateText v-else class="transfer_details__describe__title" :max-width="120">
									{{ eurAccount?.bankingDetails?.iban }}
								</TruncateText>
								<p
									v-if="isWalletLoading"
									class="transfer_details__describe__subtitle placeholder"
									:style="{ width: '120px' }"></p>
								<TruncateText v-else class="transfer_details__describe__subtitle" :max-width="120">
									{{
										$t('strigaTransferSEPA.common.balance', {
											balance: eurBalance,
										})
									}}
								</TruncateText>
							</div>
						</div>

						<div class="transfer_details__amount">
							<p class="transfer_details__amount__title">{{ prettyAmountTransfer }}</p>
							<img class="transfer_details__amount__arrow" :src="resolveImageUrl('arrow-transfer.svg')" />
						</div>

						<div class="transfer_details__block">
							<div class="transfer_details__icon_container">
								<p class="transfer_details__icon_container_title">
									{{ firstLetterName }}
								</p>
							</div>

							<div class="transfer_details__describe">
								<TruncateText class="transfer_details__describe__title" :max-width="100">{{ name }} </TruncateText>
								<TruncateText class="transfer_details__describe__iban" :max-width="100">
									{{ IBAN }}
								</TruncateText>
							</div>
						</div>
					</div>

					<FormKit
						type="text"
						name="reference"
						v-model="reference"
						:field-name="$t('payment.reference.name')"
						:label="$t('payment.reference.name')"
						:description="`${$t('payment.reference.description')} *`"
						:description-class="'custom-description'"
						validation="required|isLatin|length:0,15">
						<template #addon-after>
							<span @click="resetForm" class="icon-close"></span>
						</template>
					</FormKit>
				</div>
				<primary-button :loading="isWalletLoading" @click="onClickSubmit">
					{{ $t('payment.button') }}
				</primary-button>
			</div>
		</article>
	</mobile-adapter-layout>
</template>
<script setup lang="ts">
import RngHeader from '@/components/RngHeader.vue'
// import DefaultPageLayout from '@/layouts/DefaultPageLayout.vue'
import { resolveImageUrl } from '@/composables/imageUtils'
import TruncateText from '@/components/general/TruncateText.vue'
import PrimaryButton from '@/components/buttons/PrimaryButton.vue'
import { computed, onMounted, ref } from 'vue'
import { storeToRefs } from 'pinia'
import { useRoute, useRouter } from 'vue-router'
import { useStriga } from '@/stores/striga.store'
import { useUserStore } from '@/stores/user.store'
import { useCheckHome } from '@/composables/useCheckHome'
import MobileAdapterLayout from '@/layouts/MobileAdapterLayout.vue'
import { onIonViewWillEnter } from '@ionic/vue'

const isWalletLoading = ref(false)

const reference = ref('Via Renegade')

const router = useRouter()
const route = useRoute()

const strigaStore = useStriga()
const { eurAccount, eurBalance } = storeToRefs(strigaStore)

const userStore = useUserStore()

const { loadDataGuard } = useCheckHome()

// const IBAN = computed(() => route.query.iban || '-')
// const name = computed(() => route.query.name || '-')
// const bic = computed(() => route.query.bic || '-')
// const amount = computed(() => route.query.amount || '-')

const IBAN = ref('-')
const name = ref('-')
const bic = ref('-')
const amount = ref('-')

const firstLetterName = computed(() => {
	if (!name.value) return ''

	return name.value?.[0].toUpperCase()
})

const prettyAmountTransfer = computed(() => {
	const transactionAmount = parseFloat(amount.value, 10)

	if (isNaN(transactionAmount)) return '-'

	return `${transactionAmount.toLocaleString('de-DE', {
		minimumFractionDigits: 2,
		maximumFractionDigits: 2,
		style: 'currency',
		currency: 'EUR',
	})}`
})

const resetForm = () => {
	reference.value = 'Via Renegade'
}

const onClickSubmit = async () => {
	if (!IBAN.value || !bic.value || !reference.value) return

	router.push({
		path: '/tabs/confirm-transfer-sepa',
		query: {
			reference: reference.value,
			bic: bic.value,
			iban: IBAN.value,
			amount: amount.value,
			name: name.value,
		},
	})
}

onIonViewWillEnter(() => {
	IBAN.value = route.query.iban || '-'
	name.value = route.query.name || '-'
	bic.value = route.query.bic || '-'
	amount.value = route.query.amount || '-'
})

onMounted(async () => {
	isWalletLoading.value = true

	try {
		await loadDataGuard()

		await userStore.getUser()

		await strigaStore.loadWallet(true)
		await strigaStore.loadAccountEur(true)
	} catch (e) {
		console.warn(e)
	} finally {
		isWalletLoading.value = false
	}
})
</script>

<style lang="sass" scoped>
@use "/src/sass/abstracts/mixins" as mixins
@use "/src/sass/abstracts/variables" as variables

.transfer
	display: flex
	flex-direction: column
	justify-content: flex-start
	width: 100%
	height: calc(100dvh - var(--header-height))
	gap: 16px 17px
	padding: var(--screen-padding)

.enter-memo
	display: flex
	flex-direction: column
	justify-content: space-between
	padding-top: 40px
	height: 100%

	&__top
		display: flex
		flex-direction: column
		gap: 32px

.transfer_details
	display: flex
	flex-direction: row
	flex-wrap: nowrap
	justify-content: space-between
	align-items: flex-start

	&__amount
		display: flex
		align-items: center
		flex-direction: column
		gap: 2px
		margin-top: 20px

		&__title
			color: var(--new-white-less-white, #F0ECEC) !important
			text-align: center !important
			font-family: Satoshi, sans-serif !important
			font-size: 16px !important
			font-style: normal !important
			font-weight: 500 !important
			line-height: 160% !important

		&__arrow
			width: 29.5px
			height: 12px

	&__block
		display: flex
		flex-direction: column
		align-items: center
		gap: 27px

	&__describe
		display: flex
		flex-direction: column
		align-items: center
		gap: 5px

		&__title
			color: var(--new-white-less-white, #F0ECEC) !important
			font-family: Satoshi, sans-serif !important
			font-size: 14px !important
			font-style: normal !important
			font-weight: 700 !important
			line-height: normal !important

		&__subtitle
			color: var(--Purple-1, #AB8FE9) !important
			text-align: center !important
			font-family: Satoshi, sans-serif !important
			font-size: 12px !important
			font-style: normal !important
			font-weight: 500 !important
			line-height: 160% !important

		&__iban
			color: var(--Grey-4, #C9C9C9) !important
			text-align: center !important
			font-family: Satoshi, sans-serif !important
			font-size: 12px !important
			font-style: normal !important
			font-weight: 400 !important
			line-height: 15px !important


	&__icon_container
		width: 63px
		height: 63px
		background: #3F3166
		border-radius: 1000px
		display: flex
		justify-content: center
		align-items: center

		&_title
			color: #DACDFF !important
			font-family: Satoshi, sans-serif !important
			font-size: 25.594px !important
			font-style: normal !important
			font-weight: 700 !important
			line-height: 35.438px !important

		&_icon
			width: 27.5px
			height: 27.5px
</style>
