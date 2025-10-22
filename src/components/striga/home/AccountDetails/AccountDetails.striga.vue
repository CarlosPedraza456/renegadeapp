<template>
	<div>
		<BaseDialog :isModalOpened="state.seconds > 0" @closeModal="closeModal">
			<div class="account-details">
				<div class="account-details__top">
					<img class="account-details__top__icon" :src="resolveImageUrl('bank.svg')" />
					<p class="account-details__top__title">{{ $t('strigaAccountDetails.title') }}</p>
				</div>

				<div class="account-details__info">
					<div class="account-details__info__item">
						<p class="account-details__info__item_left">{{ $t('strigaTransferSEPA.recipientInfo.fields.names.iban') }}</p>

						<div class="account-details__info__item_right">
							<span class="account-details__info__item_right_value iban">
								{{ ibanEUR }}
							</span>
							<copy-button :state="cleanIBANEur?.replaceAll(' ', '')"></copy-button>
						</div>
					</div>

					<div class="account-details__info__item">
						<p class="account-details__info__item_left">{{ $t('strigaAccountDetails.accountId') }}</p>

						<div class="account-details__info__item_right">
							<TruncateText :max-width="150" class="account-details__info__item_right_value">
								{{ eurAccount?.accountId }}
							</TruncateText>
							<copy-button :state="eurAccount?.accountId"></copy-button>
						</div>
					</div>

					<div class="account-details__info__item">
						<p class="account-details__info__item_left">{{ $t('strigaAccountDetails.BIC') }}</p>

						<div class="account-details__info__item_right">
							<TruncateText :max-width="150" class="account-details__info__item_right_value">
								{{ eurBic }}
							</TruncateText>
							<copy-button :state="eurBic"></copy-button>
						</div>
					</div>

					<div class="account-details__info__item">
						<p class="account-details__info__item_left">{{ $t('strigaAccountDetails.type') }}</p>

						<p class="account-details__info__item_right_value">{{ user?.squadType }}</p>
					</div>
				</div>

				<p class="account-details__close" v-if="state.seconds > 0" @click="closeModal">
					{{
						$t('strigaAccountDetails.close', {
							seconds: state.seconds,
						})
					}}
				</p>
			</div>
		</BaseDialog>

		<div @click="openModal">
			<slot />
		</div>
	</div>
</template>

<script setup lang="ts">
import { onBeforeUnmount, reactive, watch } from 'vue'
import { useStriga } from '@/stores/striga.store'
import { storeToRefs } from 'pinia'
import { useUserStore } from '@/stores/user.store'
import TruncateText from '@/components/general/TruncateText.vue'
import { resolveImageUrl } from '@/composables/imageUtils'
import CopyButton from '@/components/general/CopyButton.vue'
import BaseDialog from '@/components/modals/BaseDialog.vue'

const props = defineProps({
	isModalOpened: Boolean,
})

const emit = defineEmits(['update:modal'])

interface IState {
	intervalId: NodeJS.Timeout | null
	seconds: number
	isLoading: boolean
}

const state = reactive<IState>({
	seconds: -1,
	intervalId: null,
	isLoading: false,
})

const strigaStore = useStriga()
const { eurAccount, eurBic, ibanEUR, cleanIBANEur } = storeToRefs(strigaStore)

const userStore = useUserStore()
const { user } = storeToRefs(userStore)

watch(
	() => props.isModalOpened,
	(isOpened) => {
		if (isOpened) openModal()
		else closeModal()
	}
)

const openModal = () => {
	if (!eurAccount.value) return

	state.seconds = 30

	state.intervalId = setInterval(() => {
		state.seconds -= 1

		if (state.seconds <= 0) closeModal()
	}, 1000)
}

const closeModal = () => {
	updateModalState(false)
	emit('update:modal', false)
}

const updateModalState = (value: boolean) => {
	if (value) return

	state.seconds = -1
	emit('update:modal', false)

	if (state.intervalId) clearInterval(state.intervalId)
}

onBeforeUnmount(() => {
	closeModal()
})
</script>

<style lang="sass" scoped>

.account-details
	display: flex
	flex-direction: column
	align-items: center
	justify-content: space-between

	&__info
		width: 100%

		&__item
			display: flex
			justify-content: space-between
			align-items: center
			padding: 13.5px 8px

			&_left
				color: var(--Purple-1, #AB8FE9) !important
				font-family: Satoshi, sans-serif !important
				font-size: 12px !important
				font-style: normal !important
				font-weight: 400 !important
				line-height: normal !important



			&_right
				display: flex
				gap: 10.5px
				align-items: center

				&_value
					color: #FFF !important
					text-align: right !important
					font-family: Satoshi, sans-serif !important
					font-size: 14px !important
					font-style: normal !important
					font-weight: 700 !important
					line-height: normal !important

					&.iban
						text-wrap: balance

		& > div
			border-top: 1px solid rgb(255, 255, 255, 0.2)

		& > div:last-child
			border-bottom: 1px solid rgb(255, 255, 255, 0.2)

	&__top
		display: flex
		flex-direction: column
		align-items: center
		row-gap: 16px
		margin-bottom: 32px


		&__icon
			width: 37px
			height: 37px

		&__title
			color: var(--White-less-white, var(--new-white-less-white, #F0ECEC))
			font-family: Satoshi, sans-serif !important
			font-size: 18px !important
			font-style: normal !important
			font-weight: 500 !important
			line-height: 160% !important

	&__close
		color: var(--Renegade-orange, #FC9F33)
		text-align: center !important
		font-family: Satoshi, sans-serif !important
		font-size: 16px !important
		font-style: normal !important
		font-weight: 700 !important
		line-height: normal !important
		margin-top: 48px
</style>
