<template>
	<default-page-layout>
		<template #header>
			<rng-header can-go-back>
				<template v-slot:left>
					<p class="extra-bold">{{ $t('topUp.header') }}</p>
				</template>
				<!--				todo: add a selected token button -->
			</rng-header>
		</template>

		<article class="transfer">
			<section class="transfer__amount">
				<div class="transfer__amount--input">
					<invisible-input
						:decimals="2"
						:max="Number.parseFloat(tokenPrice?.toFixed(2) || '0')"
						:placeholder="0"
						:value="transferAmount"
						type="number"
						:disabled="!tokenBalance"
						@update:value="(value: number) => updateValue(value)" />
					<h2 class="transfer__amount--symbol regular">
						$
						<!--						{{ zyptoPaymentStore?.selectedTokenToPay?.symbol }}-->
					</h2>
				</div>
				<span :class="{ placeholder: !tokenBalance }" class="transfer__amount--max h7 semi-bold">
					<template v-if="tokenPrice">/ {{ $n(tokenPrice, 'currency') }}</template>
				</span>
			</section>

			<base-card v-if="tokenBalance" class="transfer__warning">
				<span class="icon-info transfer__warning--icon"></span>
				<div class="transfer__warning--text">
					<span v-if="zyptoPaymentStore?.selectedTokenToPay?.chain.name === 'Ethereum'" class="h7">
						{{ $t('topUp.ethSurcharge', { chain: zyptoPaymentStore?.selectedTokenToPay?.chain.name }) }}
					</span>
					<span class="h7">
						{{
							$t('topUp.genericMinimum', {
								amount: zyptoPaymentStore?.selectedTokenToPay?.chain.minimumTopUp,
							})
						}}
					</span>
				</div>
			</base-card>

			<base-card class="transfer__info">
				<section class="h7">
					<span class="transfer__info--from">{{ $t('topUp.from') }}</span>
					<template v-if="address">
						{{ formatCollapsedWalletAddress(address) }}
					</template>
				</section>
				<section :class="{ placeholder: !tokenBalance }" class="transfer__info--balance h7">
					<template v-if="tokenBalance">
						{{ `${tokenBalance} ${zyptoPaymentStore?.selectedTokenToPay?.symbol}` }}
					</template>
				</section>
			</base-card>

			<primary-button
				:disabled="
					isLoading ||
					!tokenBalance ||
					!transferAmount ||
					Number.parseFloat(transferAmount) < zyptoPaymentStore?.selectedTokenToPay?.chain.minimumTopUp
				"
				:loading="isLoading"
				class="transfer__button"
				@click="transfer()">
				<template v-if="!isLoading"> Next </template>

				<template v-if="isLoading" #loading>
					{{ $t('commons.signTransaction') }}
				</template>
			</primary-button>
		</article>
		<!-- 
		<error-dialog :is-modal-opened="isErrorModalOpened" @close-modal="() => (isErrorModalOpened = false)">
			<template #content>
				<h5 class="semi-bold">{{ $t(`${errorCode}.title`) }}</h5>
				<span class="h8">{{
					$t(`${errorCode}.content`, {
						amount: `${lastOrder?.data.crypto_currency_amount} ${zyptoPaymentStore?.selectedTokenToPay?.symbol}`,
					})
				}}</span>
			</template>
			<template #cta>
				<primary-button @click="() => (isErrorModalOpened = false)">{{ $t('commons.close') }}</primary-button>
			</template>
		</error-dialog> -->

		<!-- <success-dialog :is-modal-opened="isModalOpened" @close-modal="() => (isModalOpened = false)">
			<template #content>
				<h5 class="semi-bold">{{ $t('successMessages.content.title') }}</h5>
				<span class="h8">{{ $t('successMessages.content.message') }}</span>
			</template>
			<template #cta>
				<primary-button @click="closeSuccessModal()">{{ $t('commons.close') }}</primary-button>
			</template>
		</success-dialog> -->
	</default-page-layout>
</template>

<script lang="ts" setup>
import RngHeader from '@/components/RngHeader.vue'
import DefaultPageLayout from '@/layouts/DefaultPageLayout.vue'
import { isUserFullyCreatedGuard } from '@/router/guards/cardHolder.guard'
import { onIonViewDidEnter, useIonRouter } from '@ionic/vue'
import { useZyptoPaymentStore } from '@/stores/zyptoPayment.store'
import { useWalletConnectStore } from '@/stores/walletconnect.store'
import PrimaryButton from '@/components/buttons/PrimaryButton.vue'
import BaseCard from '@/components/cards/BaseCard.vue'
import InvisibleInput from '@/components/inputs/InvisibleInput.vue'
import { ref } from 'vue'
import { formatCollapsedWalletAddress } from '../composables/stringUtils'
import { useDestinationRoutesStore } from '@/stores/destinationRoutes.store'
import { useTokensStore } from '@/stores/tokens.store'
import { useAccount } from '@wagmi/vue'
import { Capacitor } from '@capacitor/core'

const router = useIonRouter()
const zyptoPaymentStore = useZyptoPaymentStore()
const walletConnectStore = useWalletConnectStore()
const tokensStore = useTokensStore()
const destinationRoutesStore = useDestinationRoutesStore()

// const isModalOpened = ref(false)
const transferAmount = ref('')
const tokenBalance = ref<string | null>(null)
const tokenPrice = ref<number | null>(null)

const { address } = useAccount()

const isLoading = ref(false)

const isIOSPlatform = ref(!!(window as any)?.webkit?.messageHandlers)

onIonViewDidEnter(async () => {
	destinationRoutesStore.connect = '/tabs/transfer'
	destinationRoutesStore.selectToken = '/tabs/transfer'
	const redirectResponse = await isUserFullyCreatedGuard()
	if (redirectResponse) {
		if (isIOSPlatform.value && !Capacitor.isNativePlatform())
			return (window as any).webkit.messageHandlers.transferGuard.postMessage(null)

		return router.replace(redirectResponse)
	}

	transferGuard()

	if (zyptoPaymentStore.selectedTokenToPay) await getTokenBalance()
})

async function getTokenBalance() {
	tokenBalance.value = await walletConnectStore.getBalance(zyptoPaymentStore.selectedTokenToPay)
	const response = await tokensStore.getTokenPrice(Number.parseFloat(tokenBalance.value), {
		chain: zyptoPaymentStore.selectedTokenToPay.chain,
		contractAddress: zyptoPaymentStore.selectedTokenToPay.address,
		currency: 'usd',
	})

	tokenPrice.value = response.tokenPrice
}

// function closeSuccessModal() {
// 	isModalOpened.value = false
// 	if (isIOSPlatform.value) (window as any).webkit.messageHandlers.transferGuard.postMessage(null)
// 	router.replace('/tabs/home')
// }

function updateValue(value: number) {
	transferAmount.value = value
}

function transferGuard() {
	if (!address.value) {
		destinationRoutesStore.selectToken = '/tabs/transfer'
		destinationRoutesStore.connect = '/tabs/cards/order/currency'
		return router.replace('/tabs/cards/all')
	}

	if (!zyptoPaymentStore.selectedTokenToPay) {
		destinationRoutesStore.selectToken = '/tabs/transfer'
		return router.replace('/tabs/cards/order/currency')
	}
}

async function transfer() {
	zyptoPaymentStore.cardRechargeAmount = transferAmount.value
	router.push({ name: 'reviewTopUp' })
}
</script>

<style lang="sass" scoped>
@use "/src/sass/abstracts/mixins" as mixins
@use "/src/sass/abstracts/variables" as variables

.transfer
  display: flex
  flex-direction: column
  align-items: center
  justify-content: space-between
  gap: 16px
  padding: 0 24px 48px
  height: calc(100dvh - var(--tabs-height) - var(--header-height))

  &__amount
    display: flex
    flex-direction: column
    align-items: center
    gap: 8px
    height: 100%
    width: 100%
    padding: 50px 0

    &--max
      color: variables.$purple-1

    &--input
<<<<<<< HEAD
      @include mixins.flex-center
=======
>>>>>>> develop
      gap: 8px
      width: 100%
      @include mixins.flex-center

  &__warning
    display: flex
    align-items: center
    gap: 8px
    width: 100%
    color: variables.$orange-renegade

    &--icon
      font-size: 14px
      color: variables.$orange-renegade

    &--text
      display: flex
      flex-direction: column

      & span
        color: variables.$orange-renegade

    &--icon
      display: flex
      flex-direction: column
      gap: 8px

  &__info
    display: flex
    align-items: center
    justify-content: space-between
    gap: 8px
    width: 100%

    &--balance, &--from
      color: variables.$purple-1
</style>
