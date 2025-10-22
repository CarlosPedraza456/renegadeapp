<template>
	<BaseModal :is-modal-opened="isOpenTransferMoneyModal" @closeModal="strigaStore.closeTransferMoneyModal()">
		<div class="transfer-money-modal">
			<p class="transfer-money-modal__title">{{ $t('transferMoneyModal.title') }}</p>

			<div class="transfer-money-modal__items">
				<div class="item" v-for="item in items" :key="item.title" @click="item.action">
					<div class="item__left">
						<div class="item__left__icon">
							<img class="item__left__icon__img" :src="resolveImageUrl(`${item.icon}.svg`)" />
						</div>
						<div class="item__left__text">
							<p class="item__left__text__label">{{ $t(item.label) }}</p>
							<p class="item__left__text__descriptions">{{ $t(item.description) }}</p>
						</div>
					</div>
					<img class="item__right-icon" :src="resolveImageUrl('arrow-settings.svg')" />
				</div>
			</div>
		</div>
	</BaseModal>
</template>
<script setup lang="ts">
import { useStriga } from '@/stores/striga.store'
import { storeToRefs } from 'pinia'
import BaseModal from '@/components/modals/BaseModal.vue'
import { resolveImageUrl } from '@/composables/imageUtils'
import { useIonRouter } from '@ionic/vue'
import { useI18n } from 'vue-i18n'
import { computed } from 'vue'

interface Item {
	icon: string
	label: string
	description: string
	action: () => void
}

const { t } = useI18n()
const router = useIonRouter()

const strigaStore = useStriga()
const { isOpenTransferMoneyModal } = storeToRefs(strigaStore)

const items: Item[] = computed(() => [
	{
		icon: 'logorng',
		label: t('transferMoneyModal.within.label'),
		description: t('transferMoneyModal.within.description'),
		action: () => {
			strigaStore.closeTransferMoneyModal()

			router.push('/tabs/striga/within-transfer')
		},
	},
	{
		icon: 'external-transfer',
		label: t('transferMoneyModal.external.label'),
		description: t('transferMoneyModal.external.description'),
		action: () => {
			strigaStore.closeTransferMoneyModal()

			router.push('/tabs/external-beneficiary')
		},
	},
])
</script>

<style lang="sass" scoped>
<<<<<<< HEAD
@use "src/sass/abstracts/mixins" as mixins
@use "src/sass/abstracts/variables" as variables
=======
@use "/src/sass/abstracts/mixins" as mixins
@use "/src/sass/abstracts/variables" as variables
>>>>>>> develop

:deep(.base-modal)
	min-height: 248px !important

.transfer-money-modal
	display: flex
	flex-direction: column
	gap: 9px
	margin-right: 22px
	margin-left: 22px

	&__title
<<<<<<< HEAD
		@include mixins.h7
		@include mixins.semi-bold
=======
>>>>>>> develop
		color: #F0ECEC
		line-height: 160%
		@include mixins.h7
		@include mixins.semi-bold

	&__items
		display: flex
		flex-direction: column

.item
	display: flex
	justify-content: space-between
	align-items: center
	border-bottom: 1px solid rgba(255, 255, 255, 0.2)
	padding-top: 15px
	padding-bottom: 15px
	cursor: pointer
	transition: background-color 0.2s ease

	&:hover
		background-color: rgba(34, 21, 41, 0.5)

	&:last-child
		border-bottom: none


	&__left
		display: flex
		align-items: center
		gap: 12px

		&__text
			display: flex
			flex-direction: column
			gap: 3px

			&__label
<<<<<<< HEAD
				@include mixins.h7
				@include mixins.extra-bold
=======
>>>>>>> develop
				color: #F0ECEC
				line-height: 140%
				@include mixins.h7
				@include mixins.extra-bold

			&__descriptions
<<<<<<< HEAD
				@include mixins.h8
=======
>>>>>>> develop
				color: #C9C9C9
				line-height: 140%
				@include mixins.h8

		&__icon
			display: flex
			justify-content: center
			align-items: center
			width: 30px
			height: 30px
			border-radius: 50%
			background-color: #2D1054
			flex: 0 0 30px

			&__img
				font-size: 14px
				height: 16px
				width: 16px
</style>
