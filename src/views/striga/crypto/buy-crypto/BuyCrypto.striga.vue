<template>
	<WrapperBuySellCryptoStriga
		ref="wrapperBuySellCryptoStrigaRef"
		v-if="selectedAsset?.strigaAccount"
		:disabled-buy="selectedAsset?.tokenSymbol === 'USDT'"
		:active-account="selectedAsset?.strigaAccount.currency"
		:default-tab="WrapperBuySellCryptoTabsStriga.Buy" />
</template>

<script setup lang="ts">
import { WrapperBuySellCryptoTabsStriga, WrapperBuySellCryptoStriga } from '@/components/striga'
import { useStriga } from '@/stores/striga.store'
import { storeToRefs } from 'pinia'
import { onIonViewDidLeave } from '@ionic/vue'
import { ref } from 'vue'

const strigaStore = useStriga()
const wrapperBuySellCryptoStrigaRef = ref(null)

const { selectedAsset } = storeToRefs(strigaStore)

onIonViewDidLeave(async () => {
	if (wrapperBuySellCryptoStrigaRef.value) await wrapperBuySellCryptoStrigaRef.value.reset() // Вызов метода дочернего компонента
})
</script>
