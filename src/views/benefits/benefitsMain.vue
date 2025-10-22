<template>
	<mobile-adapter-layout>
		<template #header>
			<rng-header can-go-back>
				<template v-slot:left>
					<p class="extra-bold">{{ $t('benefits.header') }}</p>
				</template>
			</rng-header>
		</template>
		<article class="main-benefits" :class="{ 'main-benefits--with__button': isAnyQuantitySelected }">
			<BaseCard class="main-benefits__card">
				<img
					v-if="user.squadType"
					class="main-benefits__card-badge"
					alt="blackbadge"
					:src="resolveBadgeeUrl(`${user.squadType?.replace(' ', '')}.png`)" />
				<div class="main-benefits__card-header">
					<span class="h7 extra-bold"> {{ user.squadType }} </span>
					<span class="icon-check-filled"></span>
				</div>
				<div class="main-benefits__card-rng">
					<span class="h3 regular">{{ freeSlots?.freeSlots }} </span>
					<span class="regular p"> {{ $t('benefits.benefitsLeft') }}</span>
				</div>
				<div class="main-benefits__card-progress">
					<div class="progress-container">
						<progress ref="progressBar" :value="progressValue" :max="totalSlots" class="progress"></progress>
					</div>
				</div>
				<div class="main-benefits__card-progress-footer">
					<span ref="switcherEl" class="h8 extra-bold main-benefits__card-progress-eur"> {{ eurAvailible }} EUR </span>
				</div>
				<span class="h8 extra-bold main-benefits__card-progress-eur"> {{ $t('benefits.main.1benefitEurRng') }}</span>
			</BaseCard>
			<div class="main-benefits--cards-tiles">
				<section class="main-benefits--tiles">
					<span class="h7 semi-bold">{{ $t('benefits.benefitsHubActions') }}</span>
					<div class="main-benefits--tiles-grid">
						<home-tile v-for="tile of homeTiles" :key="tile.id" :tile="tile" @click="tile.action" />
					</div>
				</section>
				<section class="main-benefits--tiles">
					<span class="h7 semi-bold">{{ $t('benefits.benefitsHubHelp') }}</span>
					<div class="main-benefits--tiles-grid">
						<home-tile v-for="tile of homeTiles2" :key="tile.id" :tile="tile" @click="tile.action" />
					</div>
				</section>
			</div>
			<section v-if="totalRngClaimable > 0 || unUsed.length > 0" class="claim">
				<span class="h7 semi-bold">{{ $t('benefits.claimYourBenefits') }}</span>
				<BaseCard v-if="totalRngClaimable > 0" class="item-blueCard">
					<div class="item">
						<div class="item__left">
							<img class="item__left__icon" src="/src/assets/images/renegadeClaim.svg" />
							<div class="item__left__text">
								<span class="extra-bold h7">{{ $t('benefits.pendingClaims') }}</span>
								<span class="h8 semi-bold">{{ $t('benefits.readyToClaim') }} {{ totalRngClaimable }} RNG </span>
							</div>
						</div>
						<div v-if="connector" @click="claimBenefit()" class="item-funtions">{{ $t('benefits.claimRNG') }}</div>
						<div v-if="!connector" @click="loginToVault()" class="item-funtions">{{ $t('benefits.connectWallet') }}</div>
					</div>
				</BaseCard>
				<BaseCard v-if="unUsed.length > 0" class="item-blueCard">
					<div class="item">
						<div class="item__left">
							<img class="item__left__icon" src="/src/assets/images/renegadeClaim.svg" />
							<div class="item__left__text">
								<span class="extra-bold h7">{{ $t('benefits.main.errorSignature.title') }}</span>
								<span class="h8 semi-bold">
									{{ $t('benefits.main.errorSignature.subtitle', { totalUnUsedClaimable }) }}
								</span>
							</div>
						</div>
						<div v-if="!connector" @click="loginToVault()" class="item-funtions">{{ $t('benefits.connectWallet') }}</div>
						<div v-if="connector" @click="reClaimBenefit" class="item-funtions">{{ $t('benefits.reClaimRNG') }}</div>
					</div>
				</BaseCard>
			</section>
			<section class="providers">
				<span class="h7 semi-bold">{{ $t('benefits.ourMostChosenBenefits') }}</span>
				<div class="providers_items">
					<benefitsProviders @select="goToProvider" :providers="providersList" />
				</div>
				<PrimaryButton v-if="isAnyQuantitySelected" @click="saveProviders" class="providers__button">{{
					$t('benefits.actions.next')
				}}</PrimaryButton>
			</section>

			<modal-with-header :is-modal-opened="signPopUp" @close-modal="handleClosePopUp">
				<template #header>
					<div class="pop__header">
						<span class="pop__header--icon icon-modern-info h3"></span>

						<p class="semi-bold">{{ $t('benefits.gasFeeToClaimRNG') }}</p>
					</div>
				</template>
				<template #content>
					<div class="pop__content">
						<BaseCard class="pop__blue-card">
							<div class="pop__content">
								<span class="h8 semi-bold" style="padding-bottom: 10px">
									{{ $t('benefits.gasFeeDescription') }}
								</span>
								<div class="pop__content--description">
									<span class="h8 extra-bold"> {{ $t('benefits.gasCost') }}</span>
									<span v-if="gasFee" class="h8 semi-bold">{{ gasFee }} ETH</span>
									<div v-if="!gasFee" class="spinner-dots"></div>
								</div>

								<div class="pop__content--description">
									<span class="h8 extra-bold">Receiving</span>
									<span v-if="signature" class="h8 semi-bold">{{ signature.amount }} RNG</span>
									<div v-if="!signature" class="spinner-dots"></div>
								</div>
							</div>
						</BaseCard>

						<BaseCard v-if="gasFeeWei && userBalance && gasFeeWei <= userBalance" class="pop__green-card">
							<div class="pop__content">
								<div class="pop__content--icon-container">
									<span class="icon-gas h6"></span>
									<span class="h9 extra-bold">{{ $t('benefits.gasSufficientETH') }}</span>
								</div>
								<span class="h9 semi-bold">
									{{ $t('benefits.gasWillBeDeducted', { gasFee }) }}
								</span>
							</div>
						</BaseCard>

						<BaseCard v-if="(!userBalance && gasFeeWei) || gasFeeWei > userBalance" class="pop__red-card">
							<div class="pop__content">
								<div class="pop__content--icon-container">
									<span class="icon-gas h6"></span>
									<span class="h9 extra-bold">{{ $t('benefits.gasInsufficientFee') }}</span>
								</div>
								<span class="h9 semi-bold">
									{{ $t('benefits.gasYouNeedToAddAtLeast', { missingGas }) }}
								</span>
							</div>
						</BaseCard>

						<div class="pop__buttons-container">
							<secondary-button class="pop__buttons-container--button" @click="handleClosePopUp()">
								{{ $t('benefits.actions.cancel') }}
							</secondary-button>
							<primary-button
								:disabled="!gasFeeWei || !userBalance || gasFeeWei >= userBalance"
								class="pop__buttons-container--button"
								@click="sendTransaction(providerIdToClaim, amountToClaim)">
								{{ $t('benefits.actions.continue') }}
							</primary-button>
						</div>
					</div>
				</template>
			</modal-with-header>

			<claim-dialog :step="step" @close-modal="loadModal = false" :is-modal-opened="loadModal"> </claim-dialog>
			<error-dialog :is-modal-opened="isErrorModalOpened" @close-modal="() => (isErrorModalOpened = false)">
				<template #content>
					<h5 class="semi-bold">{{ $t('wallet.send.review.errorModal.title') }}</h5>
				</template>
				<template #cta>
					<primary-button>{{ $t('commons.close') }}</primary-button>
				</template>
			</error-dialog>
			<success-dialog :is-modal-opened="succesModalOpened" @close-modal="() => (succesModalOpened = false)">
				<template #content>
					<h5 class="semi-bold">{{ $t('stake.reviewDetails.successModal.title') }}</h5>
					<span class="h8">
						<p>{{ $t('benefits.successfullyClaimed') }}</p>
					</span>
					<span class="h7 semi-bold modal__text">
						<span>
							{{
								$t('benefits.transactionHash', {
									transactionHash: formatAdressString(transactionHash),
								})
							}}
							<CopyButton :state="transactionHash"></CopyButton>
						</span>
					</span>
				</template>
				<template #cta>
					<primary-button @click="closeSuccessModal()"> {{ $t('benefits.actions.understood') }}</primary-button>
				</template>
			</success-dialog>
		</article>
	</mobile-adapter-layout>
</template>

<script setup lang="ts">
import RngHeader from '@/components/RngHeader.vue'
import ModalWithHeader from '@/components/modals/ModalWithHeader.vue'
import PrimaryButton from '@/components/buttons/PrimaryButton.vue'
import SecondaryButton from '@/components/buttons/SecondaryButton.vue'
import BaseCard from '@/components/cards/BaseCard.vue'
import { computed, ref } from 'vue'
import { resolveBadgeeUrl } from '@/composables/imageUtils'
import MobileAdapterLayout from '@/layouts/MobileAdapterLayout.vue'
import { useUserStore } from '@/stores/user.store'
import HomeTile from '@/views/HomeTile.vue'
import CopyButton from '@/components/general/CopyButton.vue'
import benefitsProviders from '@/components/benefits-providers/benefitsProviders.vue'
import router from '@/router'
import ClaimDialog from '@/components/modals/ClaimDialog.vue'
import { fetchProviders, getAmountReadyToClaim, getUnusedSignature, getUserWallet, getSignature } from '@/api/benefits/benefitsApis'
import { storeToRefs } from 'pinia'
import { useBenefits } from '@/stores/benefits.store'
import { onIonViewDidEnter } from '@ionic/vue'
import { formatUnits } from 'viem'
import { useAccount } from '@wagmi/vue'
import { benefitAbi } from '@/assets/ABIs/benefits.abi'
import { estimateFeesPerGas, estimateGas, getGasPrice, getTransactionCount, waitForTransactionReceipt } from '@wagmi/core'
import { config } from '../../../wagmi.config'
import { writeContract } from '@wagmi/vue/actions'
import { ethers, parseEther } from 'ethers'
import SuccessDialog from '@/components/modals/SuccessDialog.vue'
import ErrorDialog from '@/components/modals/ErrorDialog.vue'
import { Toasts } from '@/composables/Toasts'
import { encodeFunctionData } from 'viem'
import { useWalletStore } from '@/stores/wallet.store'
import { useBlockchainsStore } from '@/stores/blockchains.store'
import { useThrottle } from '@/composables/useThrottle'
import moment from 'moment'
import { useI18n } from 'vue-i18n'
const benefitsStore = useBenefits()
const progressBar = ref(null)
const readyToClaim = ref({})
const userStore = useUserStore()
const { freeSlots, benefitsAllocated } = storeToRefs(benefitsStore)
const totalRngClaimable = ref(0)
const totalUnUsedClaimable = ref(0)
const unUsed = ref([])
const page = ref(1)
const limit = ref(10)
const user = ref('')
const step = ref(1)
const signPopUp = ref<boolean>(false)

const { t } = useI18n()

const homeTiles = [
	{
		title: t('benefits.tiles.selectBenefit.title'),
		description: t('benefits.tiles.selectBenefit.description'),
		icon: 'icon-transfer',
		action: navigateSelectBenefits,
	},
	{
		title: t('benefits.tiles.history.title'),
		description: t('benefits.tiles.history.description'),
		icon: 'icon-timer-slim2',
		action: navigateHistoryBenefits,
	},
]
const homeTiles2 = [
	{
		title: t('benefits.tiles.helpCentre.title'),
		description: t('benefits.tiles.helpCentre.description'),
		icon: 'icon-help',
		action: navigateToHelpCenter,
	},
	{
		title: t('benefits.tiles.FAQ.title'),
		description: 'common questions',
		icon: 'icon-faq',
		action: navigateSelectfaq,
	},
]

const isAnyQuantitySelected = computed(() => providersList.value.some((item) => item.quantity > 0))

const emit = defineEmits(['closeModal'])

const { connector, chainId } = useAccount()
const blockchainStore = useBlockchainsStore()

const UserWallet = ref('')
const signature = ref(null)
const transactionInProcess = ref()
const transactionHash = ref('')
const succesModalOpened = ref(false)
const loadModal = ref(false)
const isErrorModalOpened = ref(false)
const eurBase = 10
const userBalance = ref(null)
const walletStore = useWalletStore()
const providersList = ref([])
const gasEstimate = ref()
const estimateFees = ref()
const gasFee = ref<string | null>(null)
const missingGas = ref('0')
const amountToClaim = ref<bigint>(0n)
const providerIdToClaim = ref()
const gasFeeWei = ref<bigint>(0n)
const squadSlots = {
	EXPLORER: 1,
	PIONEER: 2,
	PIONEER_APP_LAUNCH_PACKAGE: 2,
	VOYAGER: 3,
	VOYAGER_APP_LAUNCH_PACKAGE: 3,
	VANGUARD: 5,
	VANGUARD_APP_LAUNCH_PACKAGE: 5,
	BLACK: 4,
	BLUE: 4,
	CARBON: 6,
	SAPPHIRE: 5,
	COBALT: 6,
	FOUNDERS_EDITION: 8,
}
const totalSlots = computed(() => {
	const type = user.value?.squadType?.toUpperCase().replace(/ /g, '_') || ''
	return squadSlots[type] || 1
})

const progressValue = computed(() => {
	const total = totalSlots.value
	const remaining = parseFloat(freeSlots.value?.freeSlots || 0)
	return total - remaining
})
function navigateSelectBenefits() {
	router.push('/tabs/benefits/select')
}

function navigateHistoryBenefits() {
	router.push('/tabs/benefits/history')
}
function navigateSelectfaq() {
	router.push('/tabs/benefits/faq')
}
function navigateToHelpCenter() {
	router.push('/tabs/benefits/helpcenter')
}
function formatAdressString(address: string) {
	if (address.length <= 8) return address

	const firts4 = address.slice(0, 4)

	const last4 = address.slice(-4)

	return `${firts4}....${last4}`
}

function loginToVault() {
	localStorage.setItem('vaultLoginRedirectRoute', 'benefits')
	router.push({ name: 'vault' })
}

onIonViewDidEnter(async () => {
	if (connector.value) selectAvailableChain()

	user.value = await userStore.fetchUser()
	await getProviders()
	freeSlots.value = await benefitsStore.fetchSlots()
	unUsed.value = await getUnusedSignature()
	totalUnUsedClaimable.value = unUsed.value.reduce((sum, item) => sum + Number(item.amount || 0), 0)
	getRngClaimables()
})

async function selectAvailableChain() {
	const ethId = 1
	const sepoliaId = 11155111
	const availableChainId = import.meta.env.VITE_NODE_ENV === 'development' ? sepoliaId : ethId
	if (chainId.value !== availableChainId) blockchainStore.changeChain(availableChainId)
}

async function claimBenefit() {
	if (!connector.value || connector.value === undefined) {
		loginToVault()
		return claim()
	}
	claim()
}
async function reClaimBenefit() {
	if (!connector.value || connector.value === undefined) {
		loginToVault()
		return reClaim()
	}
	reClaim()
}
function closeSuccessModal() {
	succesModalOpened.value = false
}

async function claim() {
	try {
		signPopUp.value = true

		const response1 = await getUserWallet()
		UserWallet.value = response1?.ethereumAddressPayout
		const newSignature = await getSignature()
		signature.value = newSignature
		const amountWei = parseEther(signature.value.amount)
		estimateGasCost(signature.value.externalBenefitId, amountWei)
	} catch (error) {
		Toasts.invokeErrorToast({ message: error })
		handleClosePopUp()
		return error
	}
}
async function reClaim() {
	try {
		signPopUp.value = true

		const response1 = await getUserWallet()
		UserWallet.value = response1?.ethereumAddressPayout
		const unusedSignature = await getUnusedSignature()
		signature.value = unusedSignature[0]
		const amountWei = parseEther(signature.value.amount)
		estimateGasCost(signature.value.externalBenefitId, amountWei)
	} catch (error) {
		Toasts.invokeErrorToast({ message: error })
		handleClosePopUp()
		return error
	}
}
const generateNonce = async () => {
	if (!UserWallet.value) return
	const nonce = await getTransactionCount(config, {
		address: UserWallet.value as `0x${string}`,
	})
	return Number(nonce)
}

const estimateGasCost = async (providerId: string, amount: bigint) => {
	const balanceOfUser = walletStore.assets[chainId.value]?.find((coin) => coin.tokenType === 'NATIVE')?.balance
	userBalance.value = balanceOfUser ? ethers.parseEther(balanceOfUser) : 0n
	try {
		const gasPrice = await getGasPrice(config)
		const estimateFeesResult = await estimateFeesPerGas(config)
		estimateFees.value = estimateFeesResult
		const gasEstimateResult = await estimateGas(config, {
			to: import.meta.env.VITE_REWARDS_SMART_CONTRACT as `0x${string}`,
			data: encodeFunctionData({
				abi: benefitAbi,
				functionName: 'withdraw',
				args: [providerId, amount, signature.value.signature],
			}),
		})
		gasEstimate.value = gasEstimateResult
		const gasCostInWei = gasPrice * gasEstimateResult
		const gasCostInETH = ethers.formatEther(gasCostInWei)

		gasFee.value = gasCostInETH
		amountToClaim.value = amount
		providerIdToClaim.value = providerId
		gasFeeWei.value = gasCostInWei
		if (!userBalance.value) {
			const missingGasInWei = gasCostInWei
			missingGas.value = ethers.formatEther(missingGasInWei)
		}
		if (gasCostInWei > userBalance.value) {
			const missingGasInWei = gasCostInWei - userBalance.value
			missingGas.value = ethers.formatEther(missingGasInWei)
		}
	} catch (error) {
		console.error(error)
		Toasts.invokeErrorToast({ message: t('benefits.errors.calculatingGasFee', { shortMessage: error.shortMessage }), duration: 3500 })
		handleClosePopUp()
		return error
	}
}

const sendTransaction = async (providerId: string, amount: bigint) => {
	handleClosePopUp()
	loadModal.value = true
	step.value = 1
	step.value = 2
	try {
		const nonceGenerated = await generateNonce()

		step.value = 3
		const response = await writeContract(config, {
			abi: benefitAbi,
			address: import.meta.env.VITE_REWARDS_SMART_CONTRACT as string,
			functionName: 'withdraw',
			gas: gasEstimate.value,
			maxFeePerGas: estimateFees.value.maxFeePerGas,
			maxPriorityFeePerGas: estimateFees.value.maxPriorityFeePerGas,
			args: [providerId, amount, signature.value.signature],
			nonce: nonceGenerated,
		})

		transactionInProcess.value = {
			abi: benefitAbi,
			address: import.meta.env.VITE_REWARDS_SMART_CONTRACT as string,
			functionName: 'withdraw',
			gas: gasEstimate.value,
			maxFeePerGas: estimateFees.value.maxFeePerGas,
			maxPriorityFeePerGas: estimateFees.value.maxPriorityFeePerGas,
			args: [providerId, amount, signature.value.signature],
			nonce: nonceGenerated,
		}

		const transactionReceipt = await waitForTransactionReceipt(config, {
			hash: response,
		})
		if (transactionReceipt.status === 'success') {
			step.value = 4
			transactionHash.value = response
			await new Promise((res) => setTimeout(res, 500))
			loadModal.value = false
			step.value = 1
			succesModalOpened.value = true
		}
	} catch (error) {
		loadModal.value = false
		Toasts.invokeErrorToast({ message: error.cause.shortMessage })
		return error
	}
}
const eurAvailible = computed(() => {
	return eurBase * parseFloat(freeSlots.value?.freeSlots || 0)
})

async function getRngClaimables() {
	const response = await getAmountReadyToClaim()
	readyToClaim.value = response
	const rngSum = response.claimable?.reduce((sum, item) => sum + (item.amountRNG || 0), 0)
	totalRngClaimable.value = rngSum
}

async function getProviders() {
	const response = await fetchProviders(page.value, limit.value)
	providersList.value = response.items.map((element) => ({
		title: element.title,
		icon: element.icon,
		amount: formatUnits(element.amountPayoutEur, 2),
		quantity: 0,
		providerId: element.id,
	}))
}

const handleClosePopUp = () => {
	signPopUp.value = false
	emit('closeModal')
}

const saveProviders = useThrottle(async () => {
	const totalQuantity = providersList.value.reduce((sum, provider) => sum + provider.quantity, 0)

	if (totalQuantity > freeSlots.value.freeSlots) {
		Toasts.invokeInfoToast({ message: t('benefits.errors.notHaveEnoughSlots') })
		return
	}
	if (freeSlots.value.freeSlots === 0) {
		Toasts.invokeErrorToast({ message: t('benefits.errors.notHaveEnoughSlots') })
		router.push('/tabs/benefits')
	} else {
		providersList.value.forEach((element) => {
			element.date = moment().format('MM-YYYY')
			if (element.quantity > 0) benefitsAllocated.value.push(element)
		})
		if (benefitsAllocated.value.length === 0) Toasts.invokeErrorToast({ message: t('benefits.errors.needToSelectBenefit') })
		else router.replace('/tabs/benefits/checkout')
	}
}, 3_100)

function goToProvider(item: any) {
	localStorage.setItem('providerselected', JSON.stringify(item))
	router.push({
		name: 'insidebenefits',
		query: {
			activeTab: 'This Month',
		},
	})
}
</script>

<style scoped lang="sass">
@use "/src/sass/abstracts/mixins" as mixins
@use "/src/sass/abstracts/variables" as variables
$crown-offset: 18px


.color
    color: black

.providers
    display: grid
    grid-template-columns: 1fr
    width: 100%
    gap: 16px
    &__button
      width: calc(100% - 32px)
      position: fixed
      bottom: 40px
      z-index: 10

    &_items
        gap: 8px
        display: grid


.main-benefits
  display: flex
  width: 100%
  align-items: center
  flex-direction: column
  gap: 24px
  padding: 6px 16px 32px
  position: relative
  &--with__button
    padding-bottom: 90px

  &--cards-tiles
    display: flex
    width: 100%
    flex-direction: column
    gap: 16px
  &--tiles
    width: 100%
    span.h7
        display: block
        margin-bottom: 8px
    &-grid
        display: grid
        grid-template-columns: repeat(2, 1fr)
        gap: 16px
        align-items: stretch
        justify-content: center

  &__footer
    display: flex
    flex-direction: column
    align-items: center
    gap: 8px
    &-text
        color: rgba(252, 159, 51, 1)
  &__card
    width: 100%
    height: auto
    margin-top: $crown-offset
    display: flex
    flex-direction: column
    gap: 8px
    position: relative
    &-header
        display: flex
        gap: 8px
    &-rng
        display: row
        align-items: baseline
        gap: 12px
    &-progress
        display: flex
        flex-direction: column
        &-footer
            display: flex
            justify-content: space-between
            padding-top: 8px
        &-icon
            color: rgba(252, 159, 51, 1)
            transform: rotate(90deg)
            display: inline-block

        &-eur
            color: rgba(252, 159, 51, 1)
            cursor: pointer
        &-cap
            color: rgba(201, 201, 201, 1)
    &-badge
        position: absolute
        z-index: 1
        top: - $crown-offset
        right: -25px
        width: 110px
        height: 160px




.progress-container
  position: relative
  width: 100%
  height: 8px
  overflow: clip
  border-radius: 6px
.progress
  position: absolute
  appearance: none
  width: 100%
  height: 100%
  border-radius: 6px
  overflow: hidden
  border: 1px solid rgba(252, 159, 51, 1)

  // Background track
  &::-webkit-progress-bar
    background-color: transparent

  // Progress value
  &::-webkit-progress-value
    background-color: rgba(252, 159, 51, 1)

.info-text
 @include mixins.extra-bold


.claim
    display: grid
    grid-template-columns: 1fr
    width: 100%
    gap: 16px
.item
    display: flex
    justify-content: space-between
    align-items: center
    height: 32px
    &-blueCard
        width: 100%
        display: grid
        grid-template-columns: 1fr
    &-funtions
        display: flex
        gap: 8px
        cursor: pointer
        color: rgba(252, 159, 51, 1)


    &__right__icon
        width: 18px
        height: 18px

    &__left
        display: flex
        flex-direction: row
        align-items: center
        gap: 10px
        &__text
            display: flex
            flex-direction: column
            justify-content: center
            gap: 6px

        &__icon
            width: 50px
            height: 48px

.pop
    &__header
        display: flex
        flex-direction: column
        width: 100%
        align-items: center
        justify-content: center
        gap: 8px

        &--icon
            color: variables.$warning

    &__content
        display: flex
        flex-direction: column
        width: 100%
        gap: 8px
        line-height: 16px

        &--icon-container
            display: flex
            flex-direction: row
            gap: 4px

        &--description
            display: flex
            align-items: center
            justify-content: space-between

    &__buttons-container
<<<<<<< HEAD
        @include mixins.flex-center
=======
>>>>>>> develop
        flex-direction: row
        gap: 16px
        padding: 0px 24px
        @include mixins.flex-center

        &--button
            width: 50%
    &__blue-card
        background: rgba(0, 133, 255, 0.17)
        padding: 16px
        margin: 8px 24px
    &__green-card
        background: rgba(35, 252, 108, 0.25)
        padding: 16px
        margin: 8px 24px


    &__red-card
        background: rgba(197, 50, 50, 0.25)
        padding: 16px
        margin: 8px 24px

.spinner-dots
    min-width: 23px
    min-height: 23px
    border: 1px dashed rgba(183, 159, 250, 0.9)
    border-radius: 100%
    animation: spinDots 1s linear infinite

@keyframes spinDots
    0%
        transform: rotate(0deg)
    100%
        transform: rotate(75deg)
</style>
