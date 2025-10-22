<template>
	<div class="container">
		<CryptoAssetAllocationReportPdf
			:accounts="cryptoAccounts"
			from-date="02/04/25"
			to-date="02/05/25"
			:user-name="`${user?.firstName} ${user?.lastName}`" />
	</div>
</template>

<script setup lang="ts">
import CryptoAssetAllocationReportPdf from '@/components/asset-report/CryptoAssetAllocationReportPdf/CryptoAssetAllocationReportPdf.vue'
import { useStriga } from '@/stores/striga.store'
import { storeToRefs } from 'pinia'
import { onMounted } from 'vue'
import { useUserStore } from '@/stores/user.store'

const strigaStore = useStriga()
const { cryptoAccounts } = storeToRefs(strigaStore)

const userStore = useUserStore()
const { user } = storeToRefs(userStore)

onMounted(async () => {
	await userStore.fetchUser()
	await strigaStore.load()
	await strigaStore.loadWallet()
})
</script>

<style lang="sass" scoped>

.container
	background-color: white
	height: 100%
</style>
