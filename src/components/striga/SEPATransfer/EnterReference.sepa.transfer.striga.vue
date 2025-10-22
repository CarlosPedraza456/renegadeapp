<template>
	<div class="enter-memo">
		<div class="enter-memo__top">
			<div class="transfer_details">
				<div class="transfer_details__block">
					<div class="transfer_details__icon_container">
						<img :src="resolveImageUrl('logorng.svg')" class="transfer_details__icon_container_icon" />
					</div>

					<div class="transfer_details__describe">
						<TruncateText :max-width="100" class="transfer_details__describe__title"
							>{{ user?.firstName }}
							{{ user?.lastName }}
						</TruncateText>
						<TruncateText :max-width="100" class="transfer_details__describe__subtitle">
							{{
								$t('strigaTransferSEPA.common.balance', {
									balance: eurBalance,
								})
							}}
						</TruncateText>
					</div>
				</div>

				<div class="transfer_details__amount">
					<p class="transfer_details__amount__title">{{ prettyAmountTransfer }}</p>
					<img :src="resolveImageUrl('arrow-transfer.svg')" class="transfer_details__amount__arrow" />
				</div>

				<div class="transfer_details__block">
					<div class="transfer_details__icon_container">
						<p class="transfer_details__icon_container_title">
							{{ firstLetterFirstName }}
						</p>
					</div>

					<div class="transfer_details__describe">
						<TruncateText :max-width="100" class="transfer_details__describe__title"
							>{{ user?.firstName }}
							{{ user?.lastName }}
						</TruncateText>
						<TruncateText :max-width="100" class="transfer_details__describe__iban">
							{{ prettyIBAN }}
						</TruncateText>
					</div>
				</div>
			</div>

			<FormKit ref="form$" type="form" @submit="onClickSubmit">
				<FormKit
					:validation-messages="{
						required: $t('strigaTransferSEPA.reference.fields.messages.required'),
						length: $t('strigaTransferSEPA.reference.fields.messages.max'),
					}"
					label="$t('strigaTransferSEPA.reference.fields.label.reference')"
					name="reference"
					type="text"
					validation="required|length:0,15" />
			</FormKit>
		</div>

		<primary-button @click="onClickSubmit">
			{{ $t('strigaTransferSEPA.actions.continue') }}
		</primary-button>
	</div>
</template>

<script lang="ts" setup>
import PrimaryButton from '@/components/buttons/PrimaryButton.vue'
import { useStriga } from '@/stores/striga.store'
import { storeToRefs } from 'pinia'
import { IDetailsIBAN } from '@/models/striga'
import { useUserStore } from '@/stores/user.store'
import TruncateText from '@/components/general/TruncateText.vue'
import { computed, ref } from 'vue'
import { resolveImageUrl } from '@/composables/imageUtils'

interface IEmits {
	(name: 'transfer-memo', value: string): void
}

interface IProps {
	details: IDetailsIBAN
	amountTransfer: string
}

const form$ = ref<{ validate: () => Promise<void>; invalid: boolean; data: { reference: string } } | null>(null)

const props = defineProps<IProps>()

const emits = defineEmits<IEmits>()

const strigaStore = useStriga()
const { eurBalance } = storeToRefs(strigaStore)

const userStore = useUserStore()
const { user } = storeToRefs(userStore)

const prettyAmountTransfer = computed(() => {
	return `${(parseInt(props.amountTransfer, 10) / 100).toLocaleString('de-DE', {
		minimumFractionDigits: 2,
		maximumFractionDigits: 2,
		style: 'currency',
		currency: 'EUR',
	})}`
})

const firstLetterFirstName = computed(() => {
	if (!user.value?.firstName) return ''

	return user.value?.firstName[0].toUpperCase()
})

const prettyIBAN = computed(() => {
	const cleanedIban = props.details.iban.replace(/\s+/g, '')

	return cleanedIban.match(/.{1,4}/g)?.join(' ') ?? ''
})

const onClickSubmit = async () => {
	emits('transfer-memo', form$?.value?.node?.value?.reference)
}
</script>

<style lang="sass" scoped>
.enter-memo
	display: flex
	flex-direction: column
	justify-content: space-between
	height: calc(100vh - var(--tabs-height) - var(--header-height))

	&__top
		display: flex
		flex-direction: column
		gap: 32px

.transfer_details
	display: flex
	flex-direction: row
	flex-wrap: nowrap
	justify-content: space-between
	align-items: flex-start

	&__amount
		display: flex
		align-items: center
		flex-direction: column
		gap: 2px
		margin-top: 20px

		&__title
			color: var(--new-white-less-white, #F0ECEC) !important
			text-align: center !important
			font-family: Satoshi, sans-serif !important
			font-size: 16px !important
			font-style: normal !important
			font-weight: 500 !important
			line-height: 160% !important

		&__arrow
			width: 29.5px
			height: 12px

	&__block
		display: flex
		flex-direction: column
		align-items: center
		gap: 27px

	&__describe
		display: flex
		flex-direction: column
		align-items: center
		gap: 5px

		&__title
			color: var(--new-white-less-white, #F0ECEC) !important
			font-family: Satoshi, sans-serif !important
			font-size: 14px !important
			font-style: normal !important
			font-weight: 700 !important
			line-height: normal !important

		&__subtitle
			color: var(--Purple-1, #AB8FE9) !important
			text-align: center !important
			font-family: Satoshi, sans-serif !important
			font-size: 10px !important
			font-style: normal !important
			font-weight: 500 !important
			line-height: 160% !important

		&__iban
			color: var(--Grey-4, #C9C9C9) !important
			text-align: center !important
			font-family: Satoshi, sans-serif !important
			font-size: 10px !important
			font-style: normal !important
			font-weight: 400 !important
			line-height: 15px !important


	&__icon_container
		width: 63px
		height: 63px
		background: var(--card-background, rgba(0, 133, 255, 0.17))
		border-radius: 1000px
		display: flex
		justify-content: center
		align-items: center

		&_title
			color: #DACDFF !important
			font-family: Satoshi, sans-serif !important
			font-size: 25.594px !important
			font-style: normal !important
			font-weight: 700 !important
			line-height: 35.438px !important

		&_icon
			width: 27.5px
			height: 27.5px
</style>
