<template>
	<div class="recipient-info">
		<div class="recipient-info__form">
			<FormKit ref="form$" :disabled="props.isLoading" type="form" @submit="onClick">
				<FormKit
					:disabled="props.isLoading"
					:label="$t('strigaTransferInner.recipientInfo.fields.label.destinationAccountId')"
					name="destinationAccountId"
					type="text"
					validation="required|isAccountIdStriga" />
			</FormKit>
		</div>

		<primary-button :disabled="!form$?.node?.context?.state?.valid || props.isLoading" :loading="props.isLoading" @click="onClick">
			{{ $t('strigaTransferInner.actions.continue') }}
		</primary-button>
	</div>
</template>

<script lang="ts" setup>
import PrimaryButton from '@/components/buttons/PrimaryButton.vue'
import { onMounted, ref } from 'vue'
import { useStriga } from '@/stores/striga.store'

interface IProps {
	isLoading: boolean
}

interface IEmits {
	(name: 'recipient-info', value: string): void
}

const props = defineProps<IProps>()

const emits = defineEmits<IEmits>()

const form$ = ref<{
	validate: () => Promise<void>
	invalid: boolean
	data: { destinationAccountId: string }
} | null>(null)

const strigaStore = useStriga()

const onClick = async () => {
	emits('recipient-info', form$.value.node.value.destinationAccountId)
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
</style>
