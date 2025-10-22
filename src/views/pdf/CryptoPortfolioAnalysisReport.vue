<template>
	<div class="container">
		<CryptoPortfolioAnalysisReportPdf
			v-if="data"
			:data="data"
			from-date="02/04/25"
			to-date="02/05/25"
			:user-name="`${user?.firstName} ${user?.lastName}`" />
	</div>
</template>

<script setup lang="ts">
import CryptoPortfolioAnalysisReportPdf from '@/components/asset-report/CryptoPortfolioAnalysisReportPdf/CryptoPortfolioAnalysisReportPdf.vue'
import { useUserStore } from '@/stores/user.store'
import { storeToRefs } from 'pinia'
import { onMounted, ref } from 'vue'
import { AssetReportGateway } from '@/api/asset-report.gateway'
import { IGetPortfolioAnalysisPdfRes } from '@/models/assets-report/get-portfolio-analysis-pdf.interface'
import { useStriga } from '@/stores/striga.store'

const userStore = useUserStore()
const { user } = storeToRefs(userStore)

const strigaStore = useStriga()

const data = ref<IGetPortfolioAnalysisPdfRes | null>(null)

onMounted(async () => {
	await userStore.fetchUser()
	await strigaStore.load()
	await strigaStore.loadWallet()

	data.value = await AssetReportGateway.getPortfolioAnalysisPdf({
		startDate: '2024-03-19',
		endDate: '2025-04-19',
	})
})
</script>

<style lang="sass" scoped>

.container
  background-color: white
  height: 100%
</style>
