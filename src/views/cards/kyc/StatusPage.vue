<script lang="ts" setup>
import { Ref, ref } from 'vue'
import DefaultPageLayout from '@/layouts/DefaultPageLayout.vue'
import { fetchKycStatus } from '@/api/zypto/ZyptoCardHolder'
import { useCardHolderStore } from '@/stores/cardHolder.store'
import { onIonViewDidEnter, useIonRouter } from '@ionic/vue'
import PrimaryButton from '@/components/buttons/PrimaryButton.vue'
import { isUserFullyCreatedGuard } from '@/router/guards/cardHolder.guard'
import { useDestinationRoutesStore } from '@/stores/destinationRoutes.store'
import { resolveImageUrl } from '@/composables/imageUtils'

const destinationRoutesStore = useDestinationRoutesStore()

// todo: create function to idnentify status
const currentStatus: Ref<'verified' | 'pending' | 'rejected'> = ref('pending')
const rejectedReason: Ref<string | null> = ref(null)
const isLoading = ref(true)
const router = useIonRouter()

const cardHolderStore = useCardHolderStore()
const zyptoPendingMessages = [
	'Your documents have been received and are currently under review. Please check back in the next 48 hours to apply.',
	'Your request has been successfully sent. This area will update automatically once results are available.',
	'',
]

onIonViewDidEnter(async () => {
	isLoading.value = true
	destinationRoutesStore.connect = '/tabs/cards/order/network'
	destinationRoutesStore.selectToken = '/tabs/cards/order/confirm'
	const redirectResponse = await isUserFullyCreatedGuard()
	if (redirectResponse) router.replace(redirectResponse)
	currentStatus.value = await getKycStatus()
	isLoading.value = false
})

async function continueAction() {
	if (currentStatus.value === 'rejected') return router.push('/tabs/cards/order/signup/kyc')
	if (currentStatus.value === 'verified') {
		destinationRoutesStore.connect = '/tabs/cards/order/network'
		destinationRoutesStore.selectToken = '/tabs/cards/order/confirm'
		return router.push('/tabs/cards/order/physical')
	}
}

async function getKycStatus() {
	const [cardHolder, zyptoKyc] = await Promise.all([cardHolderStore.getCardHolder, fetchKycStatus()])
	const { innerKycStatus, innerKycRejectReason } = cardHolder
	const { success, data } = zyptoKyc
	rejectedReason.value = innerKycRejectReason
	if (success || (innerKycStatus === 'send_to_zypto' && success)) return 'verified'
	else if (innerKycStatus === 'awaiting' || (innerKycStatus === 'send_to_zypto' && !success && zyptoPendingMessages.includes(data)))
		return 'pending'
	else if (
		innerKycStatus === 'rejected' ||
		(innerKycStatus === 'send_to_zypto' && !success && data !== zyptoPendingMessages.includes(data))
	)
		return 'rejected'
	else return 'pending'
}
</script>

<template>
	<default-page-layout>
		<article class="kyc-status">
			<div class="username">
				<span class="p">Hello,</span>
				<span class="p extra-bold">{{ cardHolderStore.holder?.firstName }}</span>
			</div>
			<div class="switcher">
				<!--				<ibanSwitcher></ibanSwitcher>-->
			</div>
			<section class="kyc-status-container">
				<div :class="{ 'purple-placeholder': isLoading }" class="kyc-status__img">
					<img v-if="!isLoading" :src="resolveImageUrl(`kyc-status-${currentStatus}.svg`)" alt="kyc-status" />
				</div>
				<div class="kyc-status__status">
					<span :class="{ placeholder: isLoading }" class="kyc-status__status--title h7">
						<template v-if="!isLoading">{{ $t('kyc.status.title') }}</template>
					</span>
					<h6 :class="{ [currentStatus]: true, placeholder: isLoading }" class="kyc-status__status--status">
						<template v-if="!isLoading">{{ $t(`kyc.status.${currentStatus}.title`) }}</template>
					</h6>
				</div>
				<div class="kyc-status__description h7">
					<template v-if="isLoading">
						<div class="h7 placeholder" style="width: 90%"></div>
						<div class="h7 placeholder" style="width: 80%"></div>
						<div class="h7 placeholder" style="width: 40%"></div>
					</template>

					<template v-if="!isLoading">
						{{ $t(`kyc.status.${currentStatus}.description${rejectedReason ? '.' + rejectedReason : ''}`) }}
					</template>
				</div>
			</section>

			<primary-button v-if="currentStatus !== 'pending'" @click="continueAction">{{ $t('commons.continue') }} </primary-button>
		</article>
	</default-page-layout>
</template>

<style lang="sass" scoped>
@use "/src/sass/abstracts/mixins" as mixins
@use "/src/sass/abstracts/variables" as variables
.username
	display: flex
	padding: 15px 8px 12px 0
	gap: 5px
.switcher
	display: flex
	padding: 8px 8px 12px 0
.kyc-status
	display: grid
	grid-template-rows: auto auto 1fr auto

	height: calc(100dvh - var(--tabs-height) - var(--header-height))
	padding: 24px 24px 48px
	width: 100%

	&-container
		display: flex
		width: 100%
		height: 100%
		flex-direction: column
		align-items: center
		justify-content: center
		gap: 24px
		padding: 24px

	&__img
<<<<<<< HEAD
		@include mixins.flex-center
=======
>>>>>>> develop
		width: 150px
		height: 100px
		@include mixins.flex-center

		& img
			padding: 4px

	&__status
<<<<<<< HEAD
		@include mixins.flex-center
=======
>>>>>>> develop
		flex-direction: column
		gap: 2px
		@include mixins.flex-center

		&--title
			&.placeholder
				width: 100px

		&--status
			&.placeholder
				width: 80px

			&.rejected
				color: variables.$error

			&.verified
				color: variables.$success

			&.pending
				color: variables.$warning

	&__description
<<<<<<< HEAD
		@include mixins.flex-center
=======
>>>>>>> develop
		flex-direction: column
		gap: 4px
		text-align: center
		text-wrap: balance
		color: variables.$grey-4
		line-height: 22.4px
		width: 100%
		@include mixins.flex-center
</style>
