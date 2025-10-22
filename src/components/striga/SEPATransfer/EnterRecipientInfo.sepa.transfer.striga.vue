<template>
	<div class="recipient-info">
		<div class="recipient-info__form">
			<FormKit type="form" id="transfer-form" :config="{ allowErrors: false }" @submit="onClick" ref="form">
				<!-- IBAN Field -->
				<FormKit
					type="text"
					name="iban"
					:disabled="props.isLoading"
					validation="required|isIBANValidator|isIBANCountry"
					validation-label="IBAN"
					:label="$t('strigaTransferSEPA.recipientInfo.fields.label.iban')"
					:placeholder="$t('strigaTransferSEPA.recipientInfo.fields.name.iban')" />

				<!-- BIC Field -->
				<FormKit
					type="text"
					name="bic"
					:disabled="props.isLoading"
					validation="required|isBICValidator"
					validation-label="BIC"
					:label="$t('strigaTransferSEPA.recipientInfo.fields.label.bic')"
					:placeholder="$t('strigaTransferSEPA.recipientInfo.fields.name.bic')" />
			</FormKit>

			<div class="recipient-info__warning">
				<img class="recipient-info__warning_icon" :src="resolveImageUrl('warning.svg')" />

				<p class="recipient-info__warning_text">
					{{ $t('strigaTransferSEPA.recipientInfo.warning') }}
				</p>
			</div>
		</div>

		<primary-button :loading="props.isLoading" :disabled="!form$?.node?.context?.state?.valid || props.isLoading" @click="onClick">
			{{ $t('strigaTransferSEPA.actions.continue') }}</primary-button
		>
	</div>
</template>

<script setup lang="ts">
import PrimaryButton from '@/components/buttons/PrimaryButton.vue'
import { onMounted, ref } from 'vue'
import { IDetailsIBAN } from '@/models/striga'
import { useStriga } from '@/stores/striga.store'
import { resolveImageUrl } from '@/composables/imageUtils'

interface IProps {
	isLoading: boolean
}

interface IEmits {
	(name: 'recipient-info', value: IDetailsIBAN): void
}

const emits = defineEmits<IEmits>()

const form$ = ref<{ validate: () => Promise<void>; invalid: boolean; data: IDetailsIBAN } | null>(null)

const props = defineProps<IProps>()

const strigaStore = useStriga()

const onClick = async () => {
	emits('recipient-info', form$.value.node.value)
}

onMounted(async () => {
	await strigaStore.loadWallet()
	await strigaStore.loadAccountEur()
})
</script>

<style lang="sass" scoped>
.recipient-info
	display: flex
	flex-direction: column
	justify-content: space-between
	height: calc(100vh - var(--tabs-height) - var(--header-height))

	&__form
		display: flex
		flex-direction: column
		row-gap: 16px

	&__warning
		display: flex
		gap: 6px
		border-radius: 8px
		border: 0.5px solid var(--Card-strokes, rgba(183, 159, 250, 0.28))
		background: var(--card-background, rgba(0, 133, 255, 0.17))
		backdrop-filter: blur(5px)
		padding: 8px 15px

		&_icon
			width: 13px
			height: 13px
		&_text
			color: var(--Renegade-orange, #FC9F33) !important
			font-family: Satoshi, sans-serif !important
			font-size: 12px !important
			font-style: normal !important
			font-weight: 400 !important
			line-height: normal !important
</style>
