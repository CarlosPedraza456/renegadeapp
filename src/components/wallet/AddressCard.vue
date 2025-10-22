<template>
	<base-card class="receive-card">
		<section v-html="qrCode" class="receive-card__qr"></section>

		<section class="receive-card__data">
			<p class="h8 extra-bold">{{ $t('receive.depositAddress') }}</p>
			<div @click="triggerCopy" class="receive-card__data--address">
				<p class="h7 extra-bold">{{ address }}</p>
				<copy-button ref="copyButton" :state="address" />
			</div>
		</section>
	</base-card>
</template>

<script setup lang="ts">
import * as QRCode from 'qrcode'
import { ref, Ref, watch } from 'vue'
import BaseCard from '@/components/cards/BaseCard.vue'
import CopyButton from '@/components/general/CopyButton.vue'

const qrCode: Ref<string | null> = ref(null)
const copyButton = ref<any>(null)

const props = defineProps({
	address: { type: String || undefined, required: true, default: undefined },
})

watch(
	() => props.address,
	(newAddress) => {
		if (newAddress) generateQrCode(newAddress)
	},
	{ immediate: true }
)

async function generateQrCode(value: string) {
	qrCode.value = await QRCode.toString(value, {
		margin: 0,
		color: { dark: '#ffffff', light: '#ffffff00' },
	})
}

function triggerCopy() {
	return copyButton.value?.$el.click()
}
</script>

<style lang="sass" scoped>
@use "/src/sass/abstracts/mixins" as mixins
@use "/src/sass/abstracts/variables" as variables
.receive-card
	display: grid
	grid-template-columns: 1fr 2fr
	align-items: center
	gap: 16px
	border: 0

	&__qr
		aspect-ratio: 1/1
		width: 100%
		min-width: 80px

	&__data
		display: flex
		flex-direction: column
		gap: 4px

		&--address
			display: flex
			flex-direction: row
			line-break: auto
			gap: 6px

			& p
				line-break: anywhere

@include mixins.medium-huge
	.receive-card
		gap: 24px
		&__data
			gap: 8px
</style>
