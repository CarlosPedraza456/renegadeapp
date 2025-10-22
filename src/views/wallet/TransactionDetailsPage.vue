<script lang="ts" setup>
import BaseCard from '@/components/cards/BaseCard.vue'
import CopyButton from '@/components/general/CopyButton.vue'
import MobileAdapterLayout from '@/layouts/MobileAdapterLayout.vue'
import BackButton from '@/components/buttons/BackButton.vue'
import { useWalletStore } from '@/stores/wallet.store'
import { ref } from 'vue'
import { useRoute } from 'vue-router'
import { onIonViewWillEnter, useIonRouter } from '@ionic/vue'
import BaseTransactionDetailsPage from '@/views/base/wallet/BaseTransactionDetailsPage.vue'
import { Web3Transaction } from '@/models/web3/Web3Transaction'
import Web3TransactionAdaptor from '@/components/one-transaction/web3-transaction/web3-transaction-adaptor.vue'

const walletStore = useWalletStore()
const transaction = ref<Web3Transaction | null>(null)
const route = useRoute()
const router = useIonRouter()

const { network, hash } = route.params

onIonViewWillEnter(async () => {
	if (!walletStore.transactions.data) return router.push('/tabs/vault')

	const filteredTransaction = walletStore.transactions.data.filter((transaction: any) => {
		return transaction.blockchain === network && transaction.hash === hash
	})
	transaction.value = filteredTransaction[0]
})
</script>

<template>
	<mobile-adapter-layout>
		<web3-transaction-adaptor :transaction="transaction" />
	</mobile-adapter-layout>
</template>

<style lang="sass" scoped>
@use "/src/sass/abstracts/mixins" as mixins
@use "/src/sass/abstracts/variables" as variables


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
<<<<<<< HEAD
			@include mixins.flex-center
=======
>>>>>>> develop
			justify-content: space-between
			@include mixins.flex-center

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
			gap: 8px
			@include mixins.flex-center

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
