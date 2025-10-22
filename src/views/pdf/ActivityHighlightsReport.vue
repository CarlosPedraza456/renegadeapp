<template>
	<div class="container">
		<ActivityHighlightsReportPdf
			v-if="data"
			:data="data"
			from-date="02/04/25"
			to-date="02/05/25"
			:user-name="`${user?.firstName} ${user?.lastName}`" />
	</div>
</template>

<script setup lang="ts">
import { useStriga } from '@/stores/striga.store'
import { storeToRefs } from 'pinia'
import { onMounted, ref } from 'vue'
import { useUserStore } from '@/stores/user.store'
import ActivityHighlightsReportPdf from '@/components/asset-report/ActivityHighlightsReportPdf/ActivityHighlightsReportPdf.vue'
import { IGetPortfolioAnalysisPdfRes } from '@/models/assets-report/get-portfolio-analysis-pdf.interface'
import { AssetReportGateway } from '@/api/asset-report.gateway'

const strigaStore = useStriga()

const data = ref<IGetPortfolioAnalysisPdfRes | null>(null)

const userStore = useUserStore()
const { user } = storeToRefs(userStore)

onMounted(async () => {
	await userStore.fetchUser()
	await strigaStore.load()
	await strigaStore.loadWallet()

	data.value = await AssetReportGateway.getActivityHighlightsPdf({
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
