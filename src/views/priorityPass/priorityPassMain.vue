<template>
	<mobile-adapter-layout @click="removeHighlight">
		<template #header>
			<rng-header can-go-back>
				<template v-slot:left>
					<p class="extra-bold">{{ $t('priorityPass.mainPage.backButton') }}</p>
				</template>
				<template v-slot:right>
					<transition mode="out-in" name="fade">
						<span v-if="!isSearching" class="icon-card-settings" @click="goToSettings" style="font-size: 24px"></span>
					</transition>
				</template>
			</rng-header>
		</template>

		<article class="main-priority__container">
			<FullScreenLoader v-model="isLoading" />

			<div class="main-priority_search main-priority__container__side">
				<div class="main-priority_search--input" @click="goToSearchLounge">
					<div class="main-priority_search--input__container">
						<p class="main-priority_search--input__text">{{ $t('priorityPass.searchLounge.searchPlaceholder') }}</p>
						<section>
							<p class="main-priority_search__icon icon-search" style="font-size: 18px !important"></p>
						</section>
					</div>
				</div>
			</div>

			<section class="main-priority" key="notSearchingSection">
				<div class="main-priority__container__side" style="width: 100%">
					<div class="main-priority_user" ref="mainHelpRef">
						<img class="main-priority_user_img" :src="resolveImageUrl('LoungePass.webp')" alt="" />
						<div class="main-priority_user_info">
							<span class="main-priority_user_name">{{ user?.firstName }} {{ user?.lastName }}</span>
							<div class="main-priority_user_bottom">
								<span class="main-priority_user_id">{{ user?.travelExperience?.membershipNumber }}</span
								><span class="main-priority_user_tier">{{ user?.squadType }}</span>
							</div>
						</div>
					</div>
				</div>

				<div class="main-priority-tiles main-priority__container__side">
					<home-tile v-for="tile of homeTiles" :key="tile.id" :tile="tile" @click="tile.action" />
				</div>

				<div
					v-if="isLoadingPage || RNGtoClaim || unsuedSignature.length"
					class="main-priority-recent main-priority__container__side">
					<div class="main-priority-recent__text">
						<span>{{ $t('priorityPass.mainPage.claimRNG.title') }}</span>
					</div>
					<div
						v-if="isLoadingPage"
						class="main-priority_trips__container__loader-rng"
						:class="{ 'blue-placeholder': isLoadingPage }"></div>
					<template v-else>
						<BaseCard
							v-if="RNGtoClaim"
							class="main-priority_help"
							:class="{ 'highlight-border': highlightCard === 'all' }"
							@click="createSignature"
							><div class="main-priority_help_info">
								<div class="main-priority_help_info__button">
									<img style="width: 16px" class="limit__icon" :src="resolveImageUrl('logorng.svg')" />
								</div>
								<span class="main-priority_help_id main-priority_help_title">{{
									$t('priorityPass.mainPage.claimRNG.subtitle')
								}}</span>
								<div class="main-priority_help_bottom">
									<span class="main-priority_help_id main-priority_help_description">{{ RNGtoClaim }}</span
									><span class="main-priority_help_tier">{{ $t('priorityPass.mainPage.claimRNG.button') }}</span>
								</div>
							</div>
						</BaseCard>

						<BaseCard
							class="main-priority_help"
							v-for="(item, index) in unsuedSignature"
							:key="item.id || index"
							:class="{ 'highlight-border': highlightCard === item.id }"
							@click="openClaimRNGModal(item)"
							><div class="main-priority_help_info">
								<div class="main-priority_help_info__button">
									<img style="width: 16px" class="limit__icon" :src="resolveImageUrl('noun-pending-signature.svg')" />
								</div>
								<span class="main-priority_help_id main-priority_help_title">{{
									$t('priorityPass.mainPage.claimRNG.subtitleErr')
								}}</span>
								<div class="main-priority_help_bottom">
									<span class="main-priority_help_id main-priority_help_description">{{ item.amount }}</span
									><span class="main-priority_help_tier">{{ $t('priorityPass.mainPage.claimRNG.button') }}</span>
								</div>
							</div></BaseCard
						>
					</template>
				</div>

				<div class="main-priority-recent" v-if="isLoadingPage || lastTransactions.length">
					<div class="main-priority-recent__text main-priority__container__side">
						<span>{{ $t('priorityPass.mainPage.myRecentTrips') }}</span
						><span @click="gotoRecentTrips" v-if="lastTransactions.length > 1 && width" class="see_all">{{
							$t('priorityPass.mainPage.seeAll')
						}}</span>
					</div>
					<div v-if="!width" class="main-priority_trips__container__loader" :class="{ 'blue-placeholder': !width }"></div>
					<Swiper v-if="width" v-bind="swiperOptions" :width="width" class="main-priority_trips__container">
						<SwiperSlide
							class="main-priority_trips"
							v-for="(trip, index) in lastTransactions"
							:key="trip.VisitReference"
							@click="goToSpecificTrip(trip)"
							:style="{ minWidth: width + 'px' }"
							:class="{
								['main-priority__container__left']: index === 0,
								['main-priority__container__right']: index === lastTransactions.length - 1,
							}">
							<img class="main-priority_trips_img" :src="trip?.Media?.Url || resolveImageUrl('recentTrips.webp')" alt="" />
							<div class="main-priority_trips_info">
								<span class="main-priority_trips_name">{{ trip?.Location?.City }}, {{ trip?.Location?.Country }}</span>
								<span class="main-priority_trips_id">{{ trip?.Location?.LocationName }}</span>
								<span class="main-priority_trips_data"> {{ formatVisitDate(trip?.VisitDate) }}</span>
							</div>
						</SwiperSlide>
					</Swiper>
				</div>
				<div class="main-priority-recent" v-if="isLoadingPage || nearestLongesSortedByGeo.length">
					<div class="main-priority-recent__text main-priority__container__side">
						<span>{{ $t('priorityPass.mainPage.nearbyAirport') }}</span
						><span v-if="nearestLongesSortedByGeo.length > 1 && width" @click="gotoNearbyAirports" class="see_all">{{
							$t('priorityPass.mainPage.seeAll')
						}}</span>
					</div>
					<div v-if="!width" class="main-priority_trips__container__loader" :class="{ 'blue-placeholder': !width }"></div>
					<Swiper v-if="width" v-bind="swiperOptions" :width="width" class="main-priority_trips__container">
						<SwiperSlide
							v-for="(loungesByLocation, index) in nearestLongesSortedByGeo"
							:key="loungesByLocation.Location.LocationCode"
							@click="
								priorityPassStore.routeToTerminalOrLounges(LoungesSource.NEAREST, loungesByLocation.Location.LocationCode)
							"
							class="main-priority_trips"
							:class="{
								['main-priority__container__left']: index === 0,
								['main-priority__container__right']: index === nearestLongesSortedByGeo.length - 1,
							}">
							<img
								class="main-priority_trips_img"
								:src="priorityPassStore.getFirstMediaFromLounge(loungesByLocation?.lounges?.[0])"
								alt="" />
							<div class="main-priority_trips_info">
								<div class="main-priority_help_info__button">
									<span class="icon-fly" style="font-size: 13px"></span>
								</div>
								<span class="main-priority_trips_id main-priority_trips__lounge">{{
									loungesByLocation.Location.LocationName
								}}</span>
								<div class="main-priority_trips_bottom">
									<span class="main-priority_trips_data main-priority_trips__lounge">{{
										loungesByLocation.Location.LocationCode
									}}</span
									><span class="main-priority_trips_tier">{{ $t('priorityPass.mainPage.seeMore') }}</span>
								</div>
							</div>
						</SwiperSlide>
					</Swiper>
				</div>

				<div class="main-priority-recent main-priority__container__side">
					<div class="main-priority-recent__text">
						<span>{{ $t('priorityPass.mainPage.helpCentre') }}</span>
					</div>
					<BaseCard class="main-priority_help" @click="goToFAQ"
						><div class="main-priority_help_info">
							<div class="main-priority_help_info__button"><span class="icon-help" style="font-size: 13px"></span></div>
							<span class="main-priority_help_id main-priority_help_title">{{ $t('priorityPass.mainPage.getHelp') }}</span>
							<div class="main-priority_help_bottom">
								<span class="main-priority_help_id main-priority_help_description">{{
									$t('priorityPass.mainPage.fAndChatHere')
								}}</span
								><span class="main-priority_help_tier">{{ $t('priorityPass.mainPage.seeMore') }}</span>
							</div>
						</div></BaseCard
					>
				</div>
			</section>

			<BaseModal :is-modal-opened="isModalOpen" @close-modal="closeModal">
				<div class="container">
					<img class="container__logo" src="@/assets/images/priorityPassLogo.svg" />
					<div class="container__qr">
						<section v-html="qrCode"></section>
					</div>
					<hr class="hr" />

					<span class="container__name">{{ user?.firstName }} {{ user?.lastName }}</span>
					<div class="container__info">
						<span class="container__info__title">{{ $t('priorityPass.mainPage.qrModal.membershipNumber') }}</span>
						<span class="container__info__description">{{ user?.travelExperience?.membershipNumber }}</span>
					</div>
					<div class="container__info">
						<span class="container__info__title">{{ $t('priorityPass.mainPage.qrModal.cardValidFrom') }}</span>
						<span class="container__info__description">{{ DMC?.CreationDate }}</span>
					</div>
					<div class="container__info">
						<span class="container__info__title">{{ $t('priorityPass.mainPage.qrModal.expires') }}</span>
						<span class="container__info__description">{{ DMC?.ExpiryDate }}</span>
					</div>
				</div>
			</BaseModal>

			<!--			<BaseModal :is-modal-opened="isModalClaimRNGOpen" @close-modal="closeClaimRNGModal">-->
			<!--				<div class="claim&#45;&#45;rng__container">-->
			<!--					<hr class="hr" />-->
			<!--				</div>-->
			<!--			</BaseModal>-->

			<claim-dialog
				:step="step"
				@close-modal="loadModal = false"
				:is-modal-opened="loadModal"
				:title="$t('priorityPass.mainPage.claimRNG.claimDialog.title')"
				:steps="[
					$t('priorityPass.mainPage.claimRNG.claimDialog.step1'),
					$t('priorityPass.mainPage.claimRNG.claimDialog.step2'),
					$t('priorityPass.mainPage.claimRNG.claimDialog.step3'),
					$t('priorityPass.mainPage.claimRNG.claimDialog.step4'),
				]" />

			<success-dialog :is-modal-opened="succesModalOpened" @close-modal="() => (succesModalOpened = false)">
				<template #content>
					<h5 class="semi-bold">{{ $t('stake.reviewDetails.successModal.title') }}</h5>
					<span class="h8">
						<p>{{ $t('priorityPass.mainPage.claimRNG.modalSuccess.title') }}</p>
					</span>
					<span class="h7 semi-bold modal__text">
						<span>
							{{ $t('priorityPass.mainPage.claimRNG.modalSuccess.transactionHash') }}:
							{{ formatAdressString(transactionHash) }} <CopyButton :state="transactionHash"></CopyButton>
						</span>
					</span>
				</template>
				<template #cta>
					<primary-button @click="closeSuccessModal()">{{
						$t('priorityPass.mainPage.claimRNG.modalSuccess.buttonClose')
					}}</primary-button>
				</template>
			</success-dialog>
			<modal-with-header :is-modal-opened="isModalClaimRNGOpen" @close-modal="closeClaimRNGModal">
				<template #header>
					<div class="pop__header">
						<img class="blue-card-button__img-circle__logo" :src="resolveImageUrl('warningPPClaimRNG.svg')" alt="" />

						<p class="semi-bold">{{ $t('priorityPass.mainPage.claimRNG.modalGasFee.title') }}</p>
					</div>
				</template>
				<template #content>
					<div class="pop__content">
						<BaseCard class="pop__blue-card">
							<div class="pop__content">
								<span class="h8 semi-bold" style="padding-bottom: 10px"
									>{{ $t('priorityPass.mainPage.claimRNG.modalGasFee.warning') }} <br />
									{{ $t('priorityPass.mainPage.claimRNG.modalGasFee.warningEnd') }}</span
								>
								<div class="pop__content--description">
									<span class="h8 extra-bold">{{ $t('priorityPass.mainPage.claimRNG.modalGasFee.gasCost') }}</span>
									<span v-if="gasFee" class="h8 semi-bold">{{ gasFee }} ETH</span>
									<div v-if="!gasFee" class="spinner-dots"></div>
								</div>

								<div class="pop__content--description">
									<span class="h8 extra-bold">{{ $t('priorityPass.mainPage.claimRNG.modalGasFee.receiving') }}</span>
									<span v-if="selectedSignature" class="h8 semi-bold">{{ selectedSignature?.amount }} RNG</span>
									<div v-else class="spinner-dots"></div>
								</div>
							</div>
						</BaseCard>

						<BaseCard v-if="gasFeeWei && userBalance && gasFeeWei <= userBalance" class="pop__green-card">
							<div class="pop__content">
								<div class="pop__content--icon-container">
									<span class="icon-gas h6"></span>
									<span class="h9 extra-bold">{{ $t('priorityPass.mainPage.claimRNG.modalGasFee.warning2') }}</span>
								</div>
								<span class="h9 semi-bold"
									>{{ $t('priorityPass.mainPage.claimRNG.modalGasFee.deducted') }}: <br />
									{{ gasFee }} ETH on Ethereum</span
								>
							</div>
						</BaseCard>

						<BaseCard v-if="(!userBalance && gasFeeWei) || gasFeeWei > userBalance" class="pop__red-card">
							<div class="pop__content">
								<div class="pop__content--icon-container">
									<span class="icon-gas h6"></span>
									<span class="h9 extra-bold">{{ $t('priorityPass.mainPage.claimRNG.modalGasFee.insufficient') }}</span>
								</div>
								<span class="h9 semi-bold"
									>{{ $t('priorityPass.mainPage.claimRNG.modalGasFee.needEth') }}: <br />
									{{ missingGas }} ETH on Ethereum</span
								>
							</div>
						</BaseCard>

						<div class="pop__buttons-container">
							<secondary-button class="pop__buttons-container--button" @click="closeClaimRNGModal">{{
								$t('priorityPass.mainPage.claimRNG.modalGasFee.buttonCancel')
							}}</secondary-button>
							<primary-button
								:disabled="!gasFeeWei || !userBalance || gasFeeWei >= userBalance"
								class="pop__buttons-container--button"
								@click="sendTransaction()">
								{{ $t('priorityPass.mainPage.claimRNG.modalGasFee.buttonContinue') }}</primary-button
							>
						</div>
					</div>
				</template>
			</modal-with-header>
		</article>
	</mobile-adapter-layout>
</template>

<script setup lang="ts">
import BaseCard from '@/components/cards/BaseCard.vue'
import RngHeader from '@/components/RngHeader.vue'
import { resolveImageUrl } from '@/composables/imageUtils'
import MobileAdapterLayout from '@/layouts/MobileAdapterLayout.vue'
import HomeTile from '@/views/HomeTile.vue'
import { onIonViewWillEnter } from '@ionic/vue'
import { useRouter } from 'vue-router'
import BaseModal from '@/components/modals/BaseModal.vue'
import { onMounted, Ref, ref, watch } from 'vue'
import { SwiperOptions } from 'swiper/types'
import * as QRCode from 'qrcode'
import { useI18n } from 'vue-i18n'
import { storeToRefs } from 'pinia'
import { useUserStore } from '@/stores/user.store'
import { IDmcApi, ITransactionsApi, ITravelExperienceSignature, PriorityPassGateway } from '@/api/priority-pass.gateway'
import moment from 'moment'
import FullScreenLoader from '@/components/general/FullScreenLoader.vue'
import { LoungesSource, usePriorityPass } from '@/stores/priority-pass.store'
import { useRoute } from 'vue-router'
import { Swiper, SwiperSlide } from 'swiper/vue'
import 'swiper/css'
import PrimaryButton from '@/components/buttons/PrimaryButton.vue'
import SecondaryButton from '@/components/buttons/SecondaryButton.vue'
import ModalWithHeader from '@/components/modals/ModalWithHeader.vue'
import { ethers, parseEther } from 'ethers'
import { estimateFeesPerGas, estimateGas, getGasPrice, getTransactionCount, waitForTransactionReceipt } from '@wagmi/core'
import { config } from '../../../wagmi.config'
import { encodeFunctionData } from 'viem'
import { benefitAbi } from '@/assets/ABIs/benefits.abi'
import { Toasts } from '@/composables/Toasts'
import { useAccount, useBalance } from '@wagmi/vue'
import { useBlockchainsStore } from '@/stores/blockchains.store'
import { writeContract } from '@wagmi/vue/actions'
import ClaimDialog from '@/components/modals/ClaimDialog.vue'
import CopyButton from '@/components/general/CopyButton.vue'
import SuccessDialog from '@/components/modals/SuccessDialog.vue'

const swiperOptions: SwiperOptions = {
	slidesPerView: 1,
	spaceBetween: 8,
	resistanceRatio: 0,
	threshold: 20,
	speed: 400,
	allowTouchMove: true,
	longSwipes: false,
	shortSwipes: true,
	touchRatio: 1,
	slideToClickedSlide: false,
	cssMode: false,
	simulateTouch: true,
	watchOverflow: true,
	centeredSlides: false,
	loop: false,
	effect: 'slide',
	virtualTranslate: false,
	on: {
		slideChangeTransitionStart(swiper) {
			swiper.allowSlideNext = false
			swiper.allowSlidePrev = false
		},
		slideChangeTransitionEnd(swiper) {
			swiper.allowSlideNext = true
			swiper.allowSlidePrev = true
		},
		touchEnd(swiper) {
			const current = swiper.activeIndex
			const diff = current - swiper.previousIndex
			if (Math.abs(diff) > 1) swiper.slideTo(swiper.previousIndex + Math.sign(diff))
		},
	},
}

const gasEstimate = ref()
const blockchainStore = useBlockchainsStore()
const { connector, chainId, address } = useAccount()
const { data: userBalance } = useBalance({
	address,
})
const selectedSignature = ref<ITravelExperienceSignature | null>(null)
const UserWallet = ref('')
const estimateFees = ref()
const gasFee = ref<string | null>(null)
const amountToClaim = ref<bigint>(0n)
const providerIdToClaim = ref()
const gasFeeWei = ref<bigint>(0n)
const missingGas = ref('0')
const step = ref(1)
const loadModal = ref(false)
const transactionInProcess = ref()
const transactionHash = ref('')
const succesModalOpened = ref(false)

const userStore = useUserStore()
const { user } = storeToRefs(userStore)
const priorityPassStore = usePriorityPass()
const { nearestLongesSortedByGeo, lastTransactions } = storeToRefs(priorityPassStore)

const isLoading = ref(false)

const isLoadingPage = ref(true)

const isModalOpen = ref(false)

const closeModal = () => {
	isModalOpen.value = false
}

const isModalClaimRNGOpen = ref(false)

const loginToVault = () => {
	localStorage.setItem('vaultLoginRedirectRoute', 'prioritypass')
	router.push({ name: 'vault' })
}

async function selectAvailableChain() {
	const ethId = 1
	const sepoliaId = 11155111
	const availableChainId = import.meta.env.VITE_NODE_ENV === 'development' ? sepoliaId : ethId

	if (chainId.value !== availableChainId) await blockchainStore.changeChain(availableChainId)
}

function formatAdressString(address: string) {
	if (address.length <= 8) return address

	const firts4 = address.slice(0, 4)

	const last4 = address.slice(-4)

	return `${firts4}....${last4}`
}

function closeSuccessModal() {
	succesModalOpened.value = false
}

const closeClaimRNGModal = async () => {
	isLoading.value = true
	isModalClaimRNGOpen.value = false

	try {
		await checkRngPayout()

		unsuedSignature.value = await PriorityPassGateway.getUnusedSignature()
	} finally {
		isLoading.value = false
	}
}

const createSignature = async () => {
	isLoading.value = true

	try {
		if (!connector.value || connector.value === undefined) {
			loginToVault()

			return
		}

		if (!address.value) return

		const newSignature = await PriorityPassGateway.createSignature({
			ethereumAddressPayout: address.value,
		})

		openClaimRNGModal(newSignature)
	} finally {
		isLoading.value = false
	}
}

const unsuedSignature = ref<ITravelExperienceSignature[]>([])

const estimateGasCost = async (signature: ITravelExperienceSignature) => {
	const amount = parseEther(signature.amount)

	try {
		const gasPrice = await getGasPrice(config)
		const estimateFeesResult = await estimateFeesPerGas(config)
		estimateFees.value = estimateFeesResult
		const gasEstimateResult = await estimateGas(config, {
			to: import.meta.env.VITE_REWARDS_SMART_CONTRACT as `0x${string}`,
			data: encodeFunctionData({
				abi: benefitAbi,
				functionName: 'withdraw',
				args: [signature.externalBenefitId, amount, signature.signature],
			}),
		})
		gasEstimate.value = gasEstimateResult
		const gasCostInWei = gasPrice * gasEstimateResult
		const gasCostInETH = ethers.formatEther(gasCostInWei)

		gasFee.value = gasCostInETH
		amountToClaim.value = amount
		selectedSignature.value = signature
		providerIdToClaim.value = signature.externalBenefitId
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
		Toasts.invokeErrorToast({ message: `Error calculating the gas fee. ${error.shortMessage}`, duration: 3500 })
		isModalClaimRNGOpen.value = false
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

const sendTransaction = async () => {
	closeClaimRNGModal()

	if (!selectedSignature.value) return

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
			args: [
				selectedSignature.value.externalBenefitId,
				parseEther(selectedSignature.value.amount),
				selectedSignature.value.signature,
			],
			nonce: nonceGenerated,
		})

		transactionInProcess.value = {
			abi: benefitAbi,
			address: import.meta.env.VITE_REWARDS_SMART_CONTRACT as string,
			functionName: 'withdraw',
			gas: gasEstimate.value,
			maxFeePerGas: estimateFees.value.maxFeePerGas,
			maxPriorityFeePerGas: estimateFees.value.maxPriorityFeePerGas,
			args: [
				selectedSignature.value.externalBenefitId,
				parseEther(selectedSignature.value.amount),
				selectedSignature.value.signature,
			],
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
		console.warn(error)

		loadModal.value = false
		Toasts.invokeErrorToast({ message: error })
		return error
	} finally {
		await checkRngPayout()

		unsuedSignature.value = await PriorityPassGateway.getUnusedSignature()
	}
}

const openClaimRNGModal = async (signature: ITravelExperienceSignature) => {
	if (!connector.value || connector.value === undefined) {
		loginToVault()

		return
	}

	if (connector.value) await selectAvailableChain()

	if (!address.value) return

	isModalClaimRNGOpen.value = true

	UserWallet.value = address.value

	await estimateGasCost(signature)
}

const isSearching = ref(false)
const DMC = ref<IDmcApi | null>(null)
const router = useRouter()

const { t } = useI18n()

const mainHelpRef = ref(null)
const width = ref(0)

const searchTerm = ref('')

const qrCode: Ref<string | null> = ref(null)

const RNGtoClaim = ref(null)

async function checkRngPayout() {
	try {
		RNGtoClaim.value = (await PriorityPassGateway.getAvailableRngPayout()).availablePayout
	} catch (error) {
		console.error('Error fetching RNG payout:', error)
	}
}

function formatVisitDate(dateString: string) {
	if (!dateString) return ''
	return moment.utc(dateString).format('DD/MM/YY').toLowerCase()
}

const openModl = async () => {
	isLoading.value = true
	try {
		const { DMC: DMCResponse, IsDMCAvailable } = await PriorityPassGateway.getDMC()

		const { Barcode, CreationDate, ExpiryDate } = DMCResponse

		DMC.value = {
			...DMCResponse,
			CreationDate: moment(CreationDate).format('DD MMM YYYY').toUpperCase(),
			ExpiryDate: moment(ExpiryDate).format('DD MMM YYYY').toUpperCase(),
		}

		if (IsDMCAvailable) await generateQrCode(Barcode)

		if (!IsDMCAvailable && import.meta.env.VITE_NODE_ENV === 'development')
			await generateQrCode('test bar code test bar code test bar code')

		isModalOpen.value = true
	} finally {
		isLoading.value = false
	}
}

const homeTiles = [
	{
		title: t('priorityPass.mainPage.loungePass'),
		description: t('priorityPass.mainPage.yourPassDetails'),
		icon: 'icon-priorityPass',
		action: openModl,
	},
	{
		title: t('priorityPass.mainPage.guestEntries'),
		description: t('priorityPass.mainPage.manageGuestPasses'),
		icon: 'icon-priorityPass',
		action: goToGuestQr,
	},
]

function goToSettings() {
	router.push({ name: 'priorityPassSettings' })
}

function goToFAQ() {
	router.push({ name: 'priorityPassFaq' })
}

async function generateQrCode(value: string) {
	try {
		qrCode.value = await QRCode.toString(value, {
			margin: 0,
			color: { dark: '#ffffff', light: '#ffffff00' },
		})
	} catch (e) {
		console.error(e)
	}
}

function gotoRecentTrips() {
	router.push({ name: 'priorityPassRecentTrips' })
}

function gotoNearbyAirports() {
	router.push({ name: 'priorityPassNearbyAirports' })
}

function goToSearchLounge() {
	router.push({ name: 'priorityPassSearchList' })
}

function goToGuestQr() {
	router.push({
		name: 'priorityPassGuestQr',
	})
}

// const displayedTransactionsTrips = computed(() => {
// 	if (isDesktop.value) return lastTransactions.value.slice(0, 1)
// 	else return lastTransactions.value
// })

function goToSpecificTrip(trip: ITransactionsApi) {
	router.push({
		name: 'priorityPassRecentTrip',
		query: { visitReference: trip.VisitReference },
	})
}

const highlightCard = ref<string | null>(null)
const route = useRoute()

let highlightTimeout: ReturnType<typeof setTimeout> | null = null

function setHighlight(cardId: string) {
	highlightCard.value = cardId

	if (highlightTimeout) clearTimeout(highlightTimeout)

	highlightTimeout = setTimeout(() => {
		const el = document.querySelector('.highlight-border') as HTMLElement
		if (el) el.classList.add('fade-out')

		setTimeout(() => {
			highlightCard.value = null
			if (el) el.classList.remove('fade-out')
		}, 2000)
	}, 2000)
}

function removeHighlight() {
	if (highlightTimeout) clearTimeout(highlightTimeout)
	highlightCard.value = null
}

onMounted(async () => {
	isLoadingPage.value = true

	try {
		await priorityPassStore.getNearestLounges()
		await priorityPassStore.getLastTransactions()
		await checkRngPayout()

		unsuedSignature.value = await PriorityPassGateway.getUnusedSignature()

		setTimeout(() => {
			if (mainHelpRef.value) width.value = mainHelpRef.value.offsetWidth
		}, 1000)
	} finally {
		isLoadingPage.value = false
	}
})

watch(isSearching, (newVal) => {
	if (!newVal && searchTerm.value) searchTerm.value = ''
})

onIonViewWillEnter(() => {
	if (route.query.highlightCard) setHighlight(route.query.highlightCard as string)

	router.replace({
		query: { ...route.query, highlightCard: undefined },
	})
})
</script>

onIonViewDidLeave(async () => {})
<style scoped lang="sass">
<<<<<<< HEAD
@use "../../sass/abstracts/variables" as variables
@use "../../sass/abstracts/mixins" as mixins
=======
@use "/src/sass/abstracts/mixins" as mixins
@use "/src/sass/abstracts/variables" as variables
>>>>>>> develop

.hr
	width: 100%
	height: 1px
	background-color: rgba(217, 217, 217, 0.20)

.container
	margin: 16px 0 50px
	display: flex
	justify-content: center
	flex-direction: column
	align-items: center
	&__name
<<<<<<< HEAD
		@include mixins.h6
		@include mixins.extra-bold
=======
>>>>>>> develop
		color: #F0ECEC
		padding: 0 24px
		text-align: center
		line-height: 20px
		letter-spacing: 1.4px
		margin-top: 20px
		@include mixins.h6
		@include mixins.extra-bold
	&__info
		display: flex
		flex-direction: column
		gap: 4px
		margin-top: 20px
		align-items: center
		&__title
			color: #C9C9C9
<<<<<<< HEAD
			@include mixins.h7
			@include mixins.regular
=======
>>>>>>> develop
			line-height: 20px
			letter-spacing: 1.4px
			@include mixins.h7
			@include mixins.regular
		&__description
			color: #F0ECEC
<<<<<<< HEAD
			@include mixins.h7
			@include mixins.semi-bold
=======
>>>>>>> develop
			line-height: normal
			letter-spacing: 1.4px
			@include mixins.h7
			@include mixins.semi-bold

	&__qr
		margin-bottom: 24px
		width: 156px
		height: 160px

	&__logo
		margin-bottom: 16px
		max-width: 155px
		max-height: 67px

.main-priority_help
	position: relative
	min-height: 88px
	width: 100%
	border-radius: 12px
	overflow: hidden
	padding: 11px 16px
	&_title
		color: #F0ECEC
<<<<<<< HEAD
		@include mixins.h7
		@include mixns.semi-bold
=======
>>>>>>> develop
		line-height: normal
		@include mixins.h7
		@include mixins.semi-bold
	&_description
		color: #F0ECEC
<<<<<<< HEAD
		@include mixins.h8
		@include mixins.semi-bold
=======
>>>>>>> develop
		line-height: normal
		@include mixins.h8
		@include mixins.semi-bold
	&_bottom
		display: flex
		flex-direction: row
		justify-content: space-between


	&_tier
<<<<<<< HEAD
		@include mixins.h8
		@include mixins.semi-bold
=======
>>>>>>> develop
		line-height: normal
		@include mixins.h8
		@include mixins.semi-bold

	&_info

		bottom: 10px
		width: 100%
		z-index: 3
		gap: 2px
		display: flex

		flex-direction: column
		&__button
			border-radius: 24px
			background-color:  rgba(0, 133, 255, 0.50)
			width: 24px
			height: 24px
<<<<<<< HEAD
			@include mixins.flex-center
=======
>>>>>>> develop
			margin-bottom: 2px
			@include mixins.flex-center

	&_name
		font-size: 14px
<<<<<<< HEAD
		@include mixins.extra-bold
=======
>>>>>>> develop
		margin-bottom: 2px
		@include mixins.extra-bold

	&_id
		font-size: 14px
<<<<<<< HEAD
		@include mixins.semi-bold
=======
>>>>>>> develop
		margin-bottom: 2px
		color: rgba(240, 236, 236, 1)
		@include mixins.semi-bold
.main-priority_trips
	position: relative
	height: 88px
	scroll-snap-align: center
	width: 100%
	border-radius: 12px
	border: 0.5px solid var(--Card-strokes, rgba(183, 159, 250, 0.28))
	overflow: hidden
	gap: 2px
	&__container
		width: 100dvw
		display: flex
		flex-shrink: 0
		gap: 8px
		overflow-y: scroll
		-webkit-overflow-scrolling: touch
		scroll-snap-type: x mandatory
		scroll-behavior: smooth
		&__loader
			height: 88px
			margin-right: 24px
			margin-left: 24px
		&__loader-rng
			height: 88px
		&::-webkit-scrollbar
			display: none


	&_bottom
		display: flex
		flex-direction: row
		justify-content: space-between


	&_tier
<<<<<<< HEAD
		@include mixins.h8
		@include mixins.semi-bold
=======
>>>>>>> develop
		margin-right: 32px
		@include mixins.h8
		@include mixins.semi-bold

	&_img
		width: 100%
		height: 88px
		object-fit: cover
		opacity: 0.55
		left: 10px

	&_info
		position: absolute
		bottom: 12px
		margin: 0 16px
		width: 100%
		//opacity: 1 !important
		z-index: 3
		gap: 4px
		display: flex
		flex-direction: column

	&_name
<<<<<<< HEAD
		@include mixins.h7
		@include mixins.semi-bold
=======
>>>>>>> develop
		line-height: normal
		color: #F0ECEC
		margin-bottom: 2px
		@include mixins.h7
		@include mixins.semi-bold

	&_id
<<<<<<< HEAD
		@include mixins.h7
		@include mixins.semi-bold
=======
>>>>>>> develop
		margin-bottom: 4px
		color: #C9C9C9
		@include mixins.h7
		@include mixins.semi-bold

	&_data
<<<<<<< HEAD
		@include mixins.h8
		@include mixins.semi-bold

=======
>>>>>>> develop
		color: #C9C9C9
		@include mixins.h8
		@include mixins.semi-bold

	&__lounge
		color: #F0ECEC

.see_all
	color: rgba(0, 133, 255, 1)
	@include mixins.semi-bold


.main-priority
	display: flex
	width: 100%
	align-items: center
	flex-direction: column

	padding-top: 16px
	position: relative


	&__container

		padding: 5px 0 48px

		&__left
			margin-left: 24px

		&__right
			margin-right: 24px

		&__side
			padding-left: 24px
			padding-right: 24px
	&_airports
		display: flex
		flex-direction: column
		gap: 34px
		width: 100%
		&__empty
			display: flex
			flex-direction: column
			justify-content: center
			align-items: center
			gap: 8px
			&__icon
				filter: grayscale(75%)
				width: 100px
				height: 100px


			&__text
				color: #F0ECEC
<<<<<<< HEAD
				@include mixins.h7
				@include mixins.semi-bold
=======
>>>>>>> develop
				line-height: 160%
				text-align: center
				@include mixins.h7
				@include mixins.semi-bold
			&__description
				color: #C9C9C9
				text-align: center
<<<<<<< HEAD
				@include mixins.h7
				@include mixins.semi-bold
=======
>>>>>>> develop
				line-height: 160%
				@include mixins.h7
				@include mixins.semi-bold

	&-recent
		display: flex
		flex-direction: column
		gap: 8px
		margin-top: 24px
		width: 100%
		&__text
			color:  #F0ECEC
<<<<<<< HEAD
			@include mixins.semi-bold
			@include mixins.h7
=======
>>>>>>> develop
			display: flex
			flex-direction: row
			justify-content: space-between
			@include mixins.semi-bold
			@include mixins.h7

	&-tiles
		display: grid
		grid-template-columns: repeat(2, 1fr)
		gap: 16px
		width: 100%
		margin-top: 8px
		justify-content: center
	&_search
		position: relative
		width: 100%
		&__icon
			color: rgba(201, 201, 201, 0.25)
			padding-right: 8px

		&--input
			border-radius: 8px
			border: 1px solid  #66526E
			//background: rgba(8, 5, 12, 0.17)
			padding: 10px
			&__text
				color: rgba(201, 201, 201, 0.25)
<<<<<<< HEAD
				@include mixins.h7
				@include mixins.semi-bold
=======
>>>>>>> develop
				line-height: 160%
				@include mixins.h7
				@include mixins.semi-bold
			&__container
				display: flex
				flex-direction: row
				justify-content: space-between
				align-items: center


		&__filter
			width: 35px
			height: 43px
			background-color: rgba(63, 49, 102, 1)
			border-radius: 6px
<<<<<<< HEAD
			@include mixins.flex-center
=======
>>>>>>> develop
			cursor: pointer
			transition: scale ease-out 0.1s, opacity ease-out 0.1s
			@include mixins.flex-center
		&__close
			position: absolute
			bottom: 50%
			right: 40px
			color: #C9C9C9
			width: 16px
			height: 16px
			cursor: pointer


.main-priority_user

	position: relative
	height: 131px
	width: 100%
	border-radius: 12px
	border: 0.5px solid var(--Card-strokes, rgba(183, 159, 250, 0.28))
	overflow: hidden
	gap: 2px
	&_bottom
		display: flex
		flex-direction: row
		justify-content: space-between
		gap: 5px

	&_tier
<<<<<<< HEAD
		@include mixins.h7
		@include mixins.semi-bold
=======
>>>>>>> develop
		color: rgba(252, 159, 51, 1)
		margin-right: 32px
		@include mixins.h7
		@include mixins.semi-bold


	&_img
		width: 100%
		height: 100%
		object-fit: cover
		opacity: 0.55
		left: 10px

	&_info
		position: absolute
		bottom: 12px
		margin: 0 16px
		width: 100%
		z-index: 3
		display: flex
		flex-direction: column

	&_name
<<<<<<< HEAD
		@include mixins.h7
		@include mixins.extra-bold
=======
>>>>>>> develop
		line-height: normal
		margin-bottom: 2px
		@include mixins.h7
		@include mixins.extra-bold

	&_id
<<<<<<< HEAD
		@include mixins.h8
		@include mixins.regular
=======
>>>>>>> develop
		margin-bottom: 4px
		line-height: normal
		color: #F0ECEC
		@include mixins.h8
		@include mixins.regular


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
		padding: 0 24px 24px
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



.highlight-border
	box-shadow: 0 0 9px 3px rgba(255, 255, 255, 0.20)
	transition: box-shadow 2s ease-out, border 2s ease-out


.highlight-border.fade-out
	box-shadow: 0 0 0 0 rgba(255, 255, 255, 0)



:deep(.home-tile__description--text)
	line-height: normal

:deep(.formkit-input)
<<<<<<< HEAD
	@include mixins.semi-bold
	@include mixins.h7
=======
>>>>>>> develop
	line-height: 160%
	width: 95%
	@include mixins.semi-bold
	@include mixins.h7

:deep(.formkit-input::placeholder)
	color: rgba(201, 201, 201, 0.25)
<<<<<<< HEAD
	@include mixins.h7
=======
>>>>>>> develop
	line-height: 160%
	@include mixins.h7
:deep(.home-tile__title--text)
	word-break: break-word
</style>
