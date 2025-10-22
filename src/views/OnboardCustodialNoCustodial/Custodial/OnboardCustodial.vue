<template>
	<mobile-adapter-layout :full-width="true">
		<div class="container">
			<OnboardWrapper :steps="steps" @skip="skip" @last="skip"> </OnboardWrapper>
		</div>
	</mobile-adapter-layout>
</template>

<script setup lang="ts">
import MobileAdapterLayout from '@/layouts/MobileAdapterLayout.vue'
import OnboardWrapper from '@/components/OnboardWrapper/OnboardWrapper.vue'
import { useIonRouter } from '@ionic/vue'
import { WalletType } from '@/models/wallet-type.enum'
import MyAssets from '@/views/OnboardCustodialNoCustodial/MyAssets.vue'
import PreviewChart from '@/views/OnboardCustodialNoCustodial/PreviewChart.vue'
import OnboardCustodialWelcomePage from '@/views/OnboardCustodialNoCustodial/Custodial/OnboardCustodialWelcomePage.vue'
import OnboardCustodialAssetsBalance from '@/views/OnboardCustodialNoCustodial/Custodial/OnboardCustodialAssetsBalance.vue'

const router = useIonRouter()

const steps: any[] = [OnboardCustodialWelcomePage, OnboardCustodialAssetsBalance, MyAssets, PreviewChart]

const skip = () => {
	localStorage.setItem(`onboard-${WalletType.CUSTODIAL}-pass`, true)

	router.replace('/tabs/crypto')
}
</script>

<style scoped lang="sass">
@use "/src/sass/abstracts/mixins" as mixins
@use "/src/sass/abstracts/variables" as variables
</style>
