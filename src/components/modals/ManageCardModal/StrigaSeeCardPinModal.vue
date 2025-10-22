<template>
	<BaseModal :is-modal-opened="props.modelValue" @close-modal="closeModal">
		<div class="modal">
			<p class="modal__title">{{ $t('strigaSeeCardPinModal.title') }}</p>

			<div class="modal__items">
				<div class="item" v-for="item in items" :key="item.title" @click="item.action">
					<div class="item__left">
						<div class="item__left__icon">
							<span :class="item.icon" class="item__left__icon__img"></span>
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
import BaseModal from '@/components/modals/BaseModal.vue'
import { resolveImageUrl } from '@/composables/imageUtils'
import { useIonRouter } from '@ionic/vue'
import { useI18n } from 'vue-i18n'
import { computed } from 'vue'
import { useProxyModel } from '@/composables/useProxyModel'
import { useStriga } from '@/stores/striga.store'
import { StrigaUxPluginType } from '@/models/striga'

interface IProps {
	modelValue: boolean
}

interface IEmits {
	(e: 'update:model-value', value: boolean): void
}

const props = withDefaults(defineProps<IProps>(), {})

defineEmits<IEmits>()

const isModalOpen = useProxyModel(props, 'model-value')

const closeModal = () => {
	isModalOpen.value = false
}

interface Item {
	icon: string
	label: string
	description: string
	action: () => void
}

const { t } = useI18n()
const router = useIonRouter()

const strigaStore = useStriga()

const items: Item[] = computed(() => [
	{
		icon: 'icon-see-pin',
		label: t('strigaSeeCardPinModal.seePin'),
		description: t('strigaSeeCardPinModal.descriptionSeePin'),
		action: async () => {
			StrigaUXPlugin.create(import.meta.env.VITE_STRIGA_UI_SECRET, {
				applicationId: import.meta.env.VITE_STRIGA_APPLICATION_ID,
			})

			const { challengeId } = await StrigaUXPlugin.requestConsent({
				userId: strigaStore?.striga.externalUserId,
			})

			localStorage.challengeId = challengeId
			localStorage.isViewingCardPin = true

			closeModal()
			router.push({ name: 'seeStrigaCardPinOTP', query: { type: StrigaUxPluginType.PIN } })
		},
	},
	{
		icon: 'icon-change-pin',
		label: t('strigaSeeCardPinModal.see3DS'),
		description: t('strigaSeeCardPinModal.descriptionSee3DS'),
		action: async () => {
			StrigaUXPlugin.create(import.meta.env.VITE_STRIGA_UI_SECRET, {
				applicationId: import.meta.env.VITE_STRIGA_APPLICATION_ID,
			})

			const { challengeId } = await StrigaUXPlugin.requestConsent({
				userId: strigaStore?.striga.externalUserId,
			})

			localStorage.challengeId = challengeId

			closeModal()
			router.push({ name: 'seeStrigaCardPinOTP', query: { type: StrigaUxPluginType.THREE_DS } })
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

.modal
	display: flex
	flex-direction: column

	position: relative
	z-index: 1

	&__title
<<<<<<< HEAD
		@include mixins.h7
		@include mixins.regular
=======
>>>>>>> develop
		color: rgba(255, 255, 255, 1)
		font-size: 18px !important
		display: flex
		justify-content: center
		margin-top: 23px
		padding-bottom: 24px
		border-bottom: 1px solid rgba(35, 34, 79, 1)
		width: 100%
		@include mixins.h7
		@include mixins.regular

	&__items
		display: flex
		flex-direction: column

.item
	margin-right: 30px
	margin-left: 30px
	display: flex
	justify-content: space-between
	align-items: center
	//border-bottom: 0.5px solid rgba(240, 236, 236, 0.2)
	padding-top: 15px
	padding-bottom: 15px
	&:first-child
		padding-top: 30px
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
				line-height: 140%
				color: #F0ECEC
				@include mixins.h7
				@include mixins.extra-bold

			&__descriptions
<<<<<<< HEAD
				@include mixins.h7
=======
>>>>>>> develop
				font-size: 11px !important
				line-height: 140%
				color: #C9C9C9
				@include mixins.h7

		&__icon
			display: flex
			justify-content: center
			align-items: center
			width: 30px
			height: 30px
			border-radius: 50%
			background-color: #2D1054
</style>
