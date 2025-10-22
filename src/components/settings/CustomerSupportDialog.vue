<template>
	<base-modal :is-modal-opened="isModalOpened" @close-modal="closeModal">
		<div class="modal__header">
			<span class="modal__header__text">{{ $t('modalCustomerSupport.header') }}</span>
		</div>

		<article class="modal__content">
			<span class="modal__content__text" name="content"
				>{{ $t('modalCustomerSupport.text.content') }}
				<span @click="faq" class="modal__content__text__faq">{{ $t('modalCustomerSupport.text.faq') }}</span
				>{{ $t('modalCustomerSupport.text.inOur') }}
				<span @click="goToWebsite" class="modal__content__text__website">{{ $t('modalCustomerSupport.text.website') }}</span
				>.
			</span>
		</article>
		<div class="modal__button__wrapper">
			<div class="modal__button">
				<secondary-button @click="closeModal" class="modal__button__back">{{
					$t('modalCustomerSupport.buttons.buttonBack')
				}}</secondary-button>
				<primary-button @click="chatWithUs">{{ $t('modalCustomerSupport.buttons.buttonChat') }}</primary-button>
			</div>
		</div>
	</base-modal>
</template>
<script setup lang="ts">
import BaseModal from '@/components/modals/BaseModal.vue'
import PrimaryButton from '@/components/buttons/PrimaryButton.vue'
import SecondaryButton from '@/components/buttons/SecondaryButton.vue'

interface IProps {
	isModalOpened: boolean
}

withDefaults(defineProps<IProps>(), {})

const emit = defineEmits(['closeModal'])

function closeModal() {
	emit('closeModal')
}

const chatWithUs = () => {
	window.open(encodeURI('https://myrenegade.freshdesk.com/support/tickets/new'), '_system', 'location=yes')

	closeModal()
}

const faq = () => {
	window.open(encodeURI('https://myrenegade.net/home/faq'), '_system', 'location=yes')

	closeModal()
}

const goToWebsite = () => {
	window.open(encodeURI('https://myrenegade.net/home/landing'), '_system', 'location=yes')

	closeModal()
}
</script>

<style lang="sass" scoped>
@use "/src/sass/abstracts/mixins" as mixins
@use "/src/sass/abstracts/variables" as variables

.modal

	&__header
		position: relative
<<<<<<< HEAD
		@include mixins.flex-center
=======
>>>>>>> develop
		padding-top: 30px
		padding-bottom: 18px
		border-bottom: 1px solid #23224F
		z-index: 1
		@include mixins.flex-center
		&__text
<<<<<<< HEAD
			@include mixins.semi-bold
			@include mixins.medium-huge
=======
>>>>>>> develop
			font-size: 18px
			line-height: normal
			@include mixins.semi-bold
			@include mixins.medium-huge

	&__content
		position: relative
<<<<<<< HEAD
		@include mixins.flex-center
=======
>>>>>>> develop
		width: 100%
		height: 100%
		padding: 16px 24px
		text-align: center
		z-index: 1
		@include mixins.flex-center
		&__text
<<<<<<< HEAD
			@include mixins.h8
			@include mixins.regular
=======
>>>>>>> develop
			line-height: normal
			@include mixins.h8
			@include mixins.regular
			&__faq
				color: #0085FF
			&__website
				color: #0085FF

	&__button
		display: flex
		justify-content: space-between
		align-items: center
		gap: 40px
		padding: 24px
		position: absolute
		width: 100%
		z-index: 9999

		&__wrapper
			position: relative
			height: 94px

		&__back
			width: 100%
</style>
