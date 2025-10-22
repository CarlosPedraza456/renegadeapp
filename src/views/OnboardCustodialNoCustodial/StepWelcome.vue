<template>
	<StepWrapper :title="title" :subtitle="subtitle" :img-url="imgUrl" />
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { WalletType } from '@/models/wallet-type.enum'
import StepWrapper from '@/views/OnboardCustodialNoCustodial/StepWrapper.vue'
import { useI18n } from 'vue-i18n'

interface IProps {
	type: WalletType
}

const { t } = useI18n()

const props = defineProps<IProps>()

const imgUrl = computed<string | null>(() => {
	switch (props.type) {
		case WalletType.CUSTODIAL:
			return 'custodial-wallet-illustration.png'
		case WalletType.NO_CUSTODIAL:
			return 'no-custodial-wallet-illustration.png'
		default:
			return null
	}
})

const title = computed<string | null>(() => {
	switch (props.type) {
		case WalletType.CUSTODIAL:
			return t('onBoard.custodia.welcome.title')
		case WalletType.NO_CUSTODIAL:
			return t('onBoard.nonCustodia.welcome.title')
		default:
			return null
	}
})

const subtitle = computed<string | null>(() => {
	switch (props.type) {
		case WalletType.CUSTODIAL:
			return t('onBoard.custodia.welcome.subtitle')
		case WalletType.NO_CUSTODIAL:
			return t('onBoard.nonCustodia.welcome.subtitle')
		default:
			return null
	}
})
</script>
