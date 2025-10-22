<script lang="ts" setup>
import BaseCard from '@/components/cards/BaseCard.vue'
import CopyButton from '@/components/general/CopyButton.vue'
import MobileAdapterLayout from '@/layouts/MobileAdapterLayout.vue'
import BackButton from '@/components/buttons/BackButton.vue'
import { Web3Transaction } from '@/models/web3/Web3Transaction'
import { TX_RECEIVED } from '@/constants/transaction-types'
import TruncateText from '@/components/general/TruncateText.vue'

defineProps({
	date: { type: String },
	time: { type: String },
	transaction: { type: Object as () => Web3Transaction },
})

function formatHash(hash: string) {
	if (!hash) return
	return hash.substring(0, 3) + '...' + hash.substring(hash.length - 2)
}

function formatBigAddress(address: string) {
	if (!address) return
	return address.length > 28 ? address.slice(0, 27) + '...' : address
}
</script>

<template>
	<mobile-adapter-layout>
		<main class="my-transaction">
			<section class="my-transaction__header">
				<div class="my-transaction__header--back">
					<back-button></back-button>
				</div>
				<p class="my-transaction__header--history semi-bold">{{ $t('wallet.transactions.details.title') }}</p>
			</section>
			<section class="my-transaction__background">
				<section>
					<base-card class="my-transaction__resume">
						<div class="my-transaction__resume--img-container">
							<div v-if="transaction?.img === null">
								<span class="icon-default-token my-transaction__resume--asset-icon"></span>
							</div>
							<div v-else :class="{ placeholder: !transaction?.img }">
								<img :src="transaction?.img" class="my-transaction__resume--asset-icon" />
							</div>
							<span class="icon-arrow-large-rigth my-transaction__resume--arrow-icon"></span>
							<span class="icon-digital-wallet my-transaction__resume--wallet-icon"></span>
						</div>
						<div class="my-transaction__separator"></div>
						<div class="my-transaction__resume--details">
							<div class="my-transaction__resume--detail-left">
								<p v-if="transaction?.hash" :class="{ placeholder: !transaction?.hash }" class="h7 extra-bold">
									{{ formatHash(transaction?.hash) }}
								</p>
								<p :class="{ placeholder: !date }" class="h8 extra-bold">{{ date }}</p>
								<p :class="{ placeholder: !time }" class="h8 extra-bold">{{ time }}</p>
							</div>
							<div class="my-transaction__resume--detail-center">
								<span
									v-if="transaction?.type"
									:class="TX_RECEIVED.includes(transaction?.type) ? 'icon-receive' : 'icon-send'"
									class="my-transaction__resume--icon-default"></span>
								<p :class="{ placeholder: !transaction?.description }" class="h8 semi-bold">
									<template v-if="transaction?.description">
										{{ $t(transaction?.description) }}
									</template>
								</p>
							</div>
							<div class="my-transaction__resume--detail-rigth">
								<label :class="{ placeholder: !transaction?.amount }" class="h7 extra-bold">
									<p v-if="transaction?.amount">
										{{ TX_RECEIVED.includes(transaction?.type) ? '+' : '-' }}{{ transaction?.amount }}
										{{ transaction?.name }}
									</p>
								</label>
								<p v-if="transaction?.type" :class="{ placeholder: !transaction?.type }" class="h7 semi-bold">
									{{ $t('wallet.transactions.details.status') }}
								</p>
							</div>
						</div>
					</base-card>
				</section>

				<section>
					<base-card class="my-transaction__transaction">
						<p class="h7 extra-bold">{{ $t('wallet.transactions.details.title') }}</p>
						<div v-if="transaction?.hash" class="my-transaction__transaction--section">
							<p class="h8 regular">{{ $t('wallet.transactions.details.hash') }}</p>
							<div class="my-transaction__transaction--copy-address">
								<p :class="{ placeholder: !transaction?.hash }" class="h8 regular">
									{{ transaction?.hash }}
								</p>
								<CopyButton v-if="transaction?.hash" :state="transaction?.hash" />
							</div>
						</div>
						<div v-else class="my-transaction__transaction--section">
							<p class="h8 regular">{{ $t('wallet.transactions.details.hash') }}</p>
							<div class="my-transaction__transaction--copy-address">
								<TruncateText :class="{ placeholder: !transaction?.originalData?.id }" class="h8 regular" :max-width="100">
									{{ formatBigAddress(transaction?.originalData?.id) }}
								</TruncateText>
								<CopyButton v-if="transaction?.hash" :state="transaction?.originalData?.id" />
							</div>
						</div>
						<div class="my-transaction__transaction--section">
							<p class="h8 regular">{{ $t('wallet.transactions.details.currency') }}</p>
							<p :class="{ placeholder: !transaction?.name }" class="h8 regular">
								{{ transaction?.name }}
							</p>
						</div>
						<div class="my-transaction__transaction--section">
							<p class="h8 regular">{{ $t('wallet.transactions.details.amountReceived') }}</p>
							<p :class="{ placeholder: !transaction?.amount }" class="h8 regular">
								{{ transaction?.amount }} {{ transaction?.name }}
							</p>
						</div>
						<div v-if="transaction?.from" class="my-transaction__transaction--section">
							<p class="h8 regular">{{ $t('wallet.transactions.details.Senderaddress') }}</p>
							<div class="my-transaction__transaction--copy-address">
								<TruncateText :class="{ placeholder: !transaction?.from }" class="h8 regular" :max-width="100">
									{{ formatBigAddress(transaction?.from) }}
								</TruncateText>
								<CopyButton v-if="transaction?.from" :state="transaction?.from" />
							</div>
						</div>
						<div v-if="transaction?.to" class="my-transaction__transaction--section">
							<p class="h8 regular">{{ $t('wallet.transactions.details.Recipientaddress') }}</p>
							<div class="my-transaction__transaction--copy-address">
								<TruncateText :class="{ placeholder: !transaction?.to }" class="h8 regular" :max-width="100">
									{{ formatBigAddress(transaction?.to) }}
								</TruncateText>
								<CopyButton v-if="transaction?.to" :state="transaction?.to" />
							</div>
						</div>
						<div
							v-if="transaction?.gas"
							:class="{ placeholder: !transaction?.gas }"
							class="my-transaction__transaction--section">
							<p class="h8 regular">{{ $t('wallet.transactions.details.Transactionfee') }}</p>
							<p class="h8 regular">{{ transaction?.gas }} {{ transaction?.name }}</p>
						</div>
					</base-card>
				</section>
			</section>
			<!-- <primary-button><p class="h7 extra-bold">Share as a picture</p></primary-button> -->
		</main>
	</mobile-adapter-layout>
</template>

<style lang="sass" scoped>
<<<<<<< HEAD
@use "src/sass/abstracts/mixins" as mixins
@use "src/sass/abstracts/variables" as variables
=======
@use "/src/sass/abstracts/mixins" as mixins
@use "/src/sass/abstracts/variables" as variables
>>>>>>> develop


.my-transaction
	display: flex
	flex-direction: column
	gap: 16px
	padding: 32px 24px
	width: 100%

	&__background
		display: flex
		flex-direction: column
		gap: 16px
		padding: 24px 16px
		background-color: #1C103F
		border-radius: 15px

	&__header
		display: flex
		align-items: center
		width: 100%
		gap: 8px

		&--back
			display: flex
			justify-content: space-between

	&__resume
		display: flex
		flex-direction: column
		justify-content: center
		gap: 24px

		&--icon-default
<<<<<<< HEAD
			@include mixins.flex-center
=======
>>>>>>> develop
			background-color: #3f3166
			border-radius: 50%
			width: 32px
			height: 32px
			@include mixins.flex-center

		&--wallet-icon
			font-size: 30px
			color: #FC9F33

		&--arrow-icon
			font-size: 20px
			color: #FC9F33

		&--asset-icon
			font-size: 36px
			height: 36px
			width: 36px

		&--img-container
<<<<<<< HEAD
			@include mixins.flex-center
=======
>>>>>>> develop
			flex-direction: row
			gap: 8px
			@include mixins.flex-center

		&--details
			display: grid
			grid-template-columns: 1fr auto 1fr
			gap: 16px
			align-items: center
			justify-content: space-between

		&--detail-left
			display: flex
			flex-direction: column
			gap: 2px
			justify-content: flex-start
			align-content: flex-start

		&--detail-center
			display: flex
			flex-direction: column
			gap: 2px
			align-items: center
			justify-content: center

		&--detail-rigth
			display: flex
			flex-direction: column
			gap: 2px
			align-items: flex-end
			justify-content: flex-end

			& p
				text-align: end

	&__transaction
		display: flex
		flex-direction: column
		gap: 24px

		&--section
			display: flex
			justify-content: space-between

		&--copy-address
<<<<<<< HEAD
			@include mixins.flex-center
=======
>>>>>>> develop
			justify-content: flex-end
			max-width: 50%
			gap: 8px
			@include mixins.flex-center

			& .h8
				white-space: nowrap
				overflow: hidden
				text-overflow: ellipsis

	&__separator
		position: relative
		z-index: 1
		height: 1px
		width: auto
		background: #B79FFA29

	&__cards
		display: flex
		flex-direction: column
		gap: 16px
</style>
