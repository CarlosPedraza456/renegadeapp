<script lang="ts" setup>
import { computed, onMounted } from 'vue'
import { useCssVar, useWindowSize } from '@vueuse/core'
import { useSettingOptions } from '@/composables/useSettingOptions'
import SecondaryButton from '@/components/buttons/SecondaryButton.vue'
import ModalWithHeader from '@/components/modals/ModalWithHeader.vue'
import PrimaryButton from '@/components/buttons/PrimaryButton.vue'
import DeleteAccountDialog from '@/components/settings/DeleteAccountDialog.vue'
import CustomerSupportDialog from '@/components/settings/CustomerSupportDialog.vue'
import BackButton from '@/components/buttons/BackButton.vue'

interface IProps {
	title?: string
}

defineProps<IProps>()

const desktopBreakpoint = useCssVar('--breakpoints-medium-number')
const { width } = useWindowSize()

const isDesktop = computed(() => {
	return width.value >= Number(desktopBreakpoint.value)
})

const {
	isOpenCustomerSupport,
	isOpenDeleteAccount,
	settingsMenu,
	isModalOpened,
	isModalOpenedFees,
	out,
	openFeesModal,
	closeDeleteAccount,
	closeCustomerSupport,
	openmodal,
	init,
} = useSettingOptions()

onMounted(async () => {
	await init()
})
</script>

<template>
	<div class="container">
		<div class="container__settings" v-if="isDesktop">
			<div v-for="item in settingsMenu" :key="item.title">
				<div v-if="item.display === true" @click="item.fn()" class="container__settings__item">
					<span
						v-if="item.icon"
						class="container__settings__item__icon"
						:class="[{ ['container__settings__item__icon__active']: item?.active }, item.icon]"></span>

					<p class="container__settings__item__text" :class="[{ ['container__settings__item__text__active']: item?.active }]">
						{{ $t(item.title) }}
					</p>
				</div>
			</div>
		</div>
		<div>
			<section class="back_button">
				<div class="container__title" v-if="isDesktop"><back-button /> {{ title }}</div>
			</section>
			<div>
				<CustomerSupportDialog :is-modal-opened="isOpenCustomerSupport" @close-modal="closeCustomerSupport" />
				<DeleteAccountDialog :is-modal-opened="isOpenDeleteAccount" @close-modal="closeDeleteAccount" />
				<modal-with-header :is-modal-opened="isModalOpened">
					<template #header>
						<h6>{{ $t('logOut.header') }}</h6>
					</template>
					<template #content>
						<article class="update-lenguage">
							<span class="h7 regular">{{ $t('logOut.modalheader') }}</span>
							<div class="buttons">
								<secondary-button @click="openmodal">{{ $t('commons.cancel') }}</secondary-button>
								<primary-button @click="out()">{{ $t('logOut.header') }}</primary-button>
							</div>
						</article>
					</template>
				</modal-with-header>
				<modal-with-header :is-modal-opened="isModalOpenedFees">
					<template #header>
						<h6>{{ $t('web3CardFees.title') }}</h6>
					</template>
					<template #content>
						<article class="fees">
							<div class="fees-lines">
								<span class="h7 regular">{{ $t('web3CardFees.accountOpening') }}: </span>
								<span class="h7 regular">$9.90</span>
							</div>
							<hr />
							<div class="fees-lines">
								<span class="h7 regular">{{ $t('web3CardFees.topUp') }}: </span>
								<span class="h7 regular"> 2.4%</span>
							</div>
							<hr />
							<div class="fees-lines">
								<span class="h7 regular">{{ $t('web3CardFees.atm') }}: </span>
								<span class="h7 regular">$2 + 2%</span>
							</div>
							<hr />
							<primary-button class="fees-button" @click="openFeesModal()">{{ $t('web3CardFees.button') }} </primary-button>
						</article>
					</template>
				</modal-with-header>

				<slot />
			</div>
		</div>
	</div>
</template>

<style lang="sass" scoped>
@use "/src/sass/abstracts/mixins" as mixins
@use "/src/sass/abstracts/variables" as variables

.container
	display: grid
	grid-template-columns: 1fr
	gap: 40px


	&__settings
		border-radius: 8px
		border: 1px solid rgba(183, 159, 250, 0.28)
		background: rgba(0, 133, 255, 0.17)
		padding: 40px 24px
		display: flex
		flex-direction: column
		gap: 40px
		height: fit-content

		&__item
			display: flex
			gap: 8px
			align-items: center
			cursor: pointer

			&__icon
				color: #66526E
				font-size: 28px



				&__active
					color: #F0ECEC !important

			&__text
				color: #66526E
				@include mixins.h6()
				@include mixins.semi-bold()
				&__active
					color: #F0ECEC !important

	&__title
		display: flex
		align-items: center
		gap: 16px
<<<<<<< HEAD



		@include mixins.h5
		@include mixins.extra-bold
=======
>>>>>>> develop
		margin-bottom: 20px
		@include mixins.h5
		@include mixins.extra-bold


@include mixins.medium-huge
	.container
		padding-top: 76px
		padding-left: 40px

		grid-template-columns: 313px 1fr


.buttons
	display: grid
	grid-template-columns: 1fr 1fr
	width: 100%
	gap: 40px

.update-lenguage
	display: grid
	grid-template-rows: 1fr auto
	justify-items: center
	gap: 24px
	padding: 24px
	width: 100%

.back_button
	display: flex
	padding: 0 22px
</style>
