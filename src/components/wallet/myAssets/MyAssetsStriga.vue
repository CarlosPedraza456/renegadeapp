<template>
	<base-my-assets :assets="assets" :on-click="seeTokenInfo"></base-my-assets>
</template>

<script lang="ts" setup>
import { Asset } from '@/models/web3/Asset'
import { useIonRouter } from '@ionic/vue'
import BaseMyAssets from '@/components/wallet/myAssets/BaseMyAssets.vue'
import { useStriga } from '@/stores/striga.store'
import { storeToRefs } from 'pinia'

const strigaStore = useStriga()
const { selectedAsset } = storeToRefs(strigaStore)

const router = useIonRouter()

defineProps({
	assets: {
		type: Array as () => Asset[],
		required: true,
	},
})

function seeTokenInfo(asset: Asset | undefined) {
	if (!asset?.blockchain) return
	selectedAsset.value = asset
	router.push({
		name: 'assetViewStriga',
		params: { network: asset.blockchain, address: asset.contractAddress || asset.tokenType },
	})
}
</script>
