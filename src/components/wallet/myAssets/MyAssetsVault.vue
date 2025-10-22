<template>
	<base-my-assets :assets="assets" :on-click="seeTokenInfo"></base-my-assets>
</template>

<script lang="ts" setup>
import { Asset } from '@/models/web3/Asset'
import { useIonRouter } from '@ionic/vue'
import { useWalletStore } from '@/stores/wallet.store'
import BaseMyAssets from '@/components/wallet/myAssets/BaseMyAssets.vue'

const walletStore = useWalletStore()

const router = useIonRouter()

defineProps({
	assets: {
		type: Array as () => Asset[],
		required: true,
	},
})

function seeTokenInfo(asset: Asset | undefined) {
	if (!asset?.blockchain) return
	walletStore.selectedAsset = asset
	router.push(`/tabs/vault/${asset.blockchain}/${asset.contractAddress || asset.tokenType}`)
}
</script>
