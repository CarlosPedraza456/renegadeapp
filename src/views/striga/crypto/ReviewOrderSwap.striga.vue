<template>
	<mobile-adapter-layout>
		<template #header>
			<rng-header :can-go-back="true">
				<template v-slot:left>
					<div>
						<span class="p extra-bold">
							{{ $t('wrapperSellAndBuyCrypto.headers.review') }}
						</span>
					</div>
				</template>
			</rng-header>
		</template>

		<article class="buy-crypto">
			<div class="wrapper">
				<ReviewOrderSwap
					:defaultTab="state.mode"
					:amount="state.amount"
					:active-account="state.activeAccount"
					@go-back="tryAgain" />
			</div>
		</article>
	</mobile-adapter-layout>
</template>
<script setup lang="ts">
import RngHeader from '@/components/RngHeader.vue'
import { useRoute } from 'vue-router'
import { onMounted, reactive, watch } from 'vue'
import { WrapperBuySellCryptoTabsStriga } from '@/components/striga'
import { CurrencyStriga } from '@/models/striga'
import ReviewOrderSwap from '../../../components/striga/crypto/WrapperBuySellCrypto/ReviewOrderSwap.striga.vue'
import { useIonRouter } from '@ionic/vue'
import MobileAdapterLayout from '@/layouts/MobileAdapterLayout.vue'

interface IState {
	amount: string
	mode: WrapperBuySellCryptoTabsStriga
	activeAccount: CurrencyStriga
}

const state: IState = reactive({
	amount: '0.0',
	mode: WrapperBuySellCryptoTabsStriga.Sell,
	activeAccount: CurrencyStriga.BNB,
})

const route = useRoute()
const router = useIonRouter()

const tryAgain = async () => {
	state.amount = '0.0'

	router.back()
}

const getQueryParams = () => {
	state.amount = decodeURIComponent(route?.query?.amount as string)
	state.mode = decodeURIComponent(route?.query?.mode as string) as WrapperBuySellCryptoTabsStriga
	state.activeAccount = decodeURIComponent(route?.query?.activeAccount as string) as CurrencyStriga
}

watch(
	() => route.path,
	() => {
		getQueryParams()
	}
)

onMounted(() => {
	getQueryParams()
})
</script>

<style scoped lang="sass">
@use "/src/sass/abstracts/mixins" as mixins
@use "/src/sass/abstracts/variables" as variables

.buy-crypto
	display: flex
	flex-direction: column
	justify-content: flex-start
	padding: 0 24px 48px
	width: 100%
	height: calc(100dvh - var(--tabs-height) - var(--header-height))
	gap: 16px 17px

.wrapper
	display: flex
	flex-direction: column
	justify-content: space-between
	height: 100%
</style>
