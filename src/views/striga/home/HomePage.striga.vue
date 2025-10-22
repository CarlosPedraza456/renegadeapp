<template>
	<mobile-adapter-layout>
		<template #header>
			<rng-header>
				<template v-slot:left>
					<div>
						<span class="p extra-bold">{{ $t('home.header') }}</span>
						<span class="p home__name extra-bold">{{ user?.firstName }}</span>
					</div>
				</template>
				<template v-slot:right>
					<native-settings @click.stop="goToSettings" :native="false" class="header__icon" />
				</template>
			</rng-header>
		</template>
		<article class="home">
			<div class="home__card__tools">
<!--				<ibanSwitcher :is-loading="false"></ibanSwitcher>-->

				<div class="tools__balance">
					<p v-if="showBalance" class="tools__balance_text">{{ $t('commons.showBalance') }}</p>
					<p v-else class="tools__balance_text">{{ $t('commons.hideBalance') }}</p>
					<img v-if="showBalance" :src="resolveImageUrl('open-eye.svg')" @click="strigaStore.triggerShowBalance()" />
					<img v-else :src="resolveImageUrl('close-eye.svg')" @click="strigaStore.triggerShowBalance()" />
				</div>
			</div>

			<AccountBlockStriga />

			<div class="home__tabs">
				<ItemHomeStriga
					icon="transactions"
					:title="$t('strigaHome.tabs.transactions.title')"
					:subtitle="$t('strigaHome.tabs.transactions.subtitle')"
					@click="goToTransactions" />
				<!--				<ItemHomeStriga icon="fees" title="Fees" subtitle="Monthly & one-time fees"/>-->
				<AccountDetailsStriga>
					<ItemHomeStriga
						icon="account-details"
						:title="$t('strigaHome.tabs.accountDetails.title')"
						:subtitle="$t('strigaHome.tabs.accountDetails.subtitle')" />
				</AccountDetailsStriga>
				<!--				<ItemHomeStriga icon="squad" title="My Squad" subtitle="Check out our card tiers"/>-->
				<!--				<ItemHomeStriga icon="media" title="Media" subtitle="Renegade News"/>-->
				<!--				<ItemHomeStriga icon="rsp" title="RSP Received" subtitle="500 RSPs"/>-->
			</div>

			<KycTier2Striga />
		</article>
	</mobile-adapter-layout>
</template>
<script setup lang="ts">
import DefaultPageLayout from '@/layouts/DefaultPageLayout.vue'
import RngHeader from '@/components/RngHeader.vue'
import NativeSettings from '@/components/general/NativeSettings.vue'
import { useUserStore } from '@/stores/user.store'
import { storeToRefs } from 'pinia'
import { KycTier2Striga, AccountBlockStriga, ItemHomeStriga, AccountDetailsStriga } from '@/components/striga'
import { useStriga } from '@/stores/striga.store'
import { onIonViewDidEnter, useIonRouter } from '@ionic/vue'
import { resolveImageUrl } from '@/composables/imageUtils'
import IbanSwitcher from '@/components/ibanSwitcher/ibanSwitcher.vue'
import MobileAdapterLayout from '@/layouts/MobileAdapterLayout.vue'
import { checkHome } from '@/router/guards/striga.guard'

const router = useIonRouter()

const userStore = useUserStore()
const { user } = storeToRefs(userStore)

const strigaStore = useStriga()
const { showBalance } = storeToRefs(strigaStore)

const goToSettings = () => {
	router.push('/tabs/settings')
}

const goToTransactions = () => {
	router.push('/tabs/striga/transactions')
}

onIonViewDidEnter(async () => {
	const redirectRoute = await checkHome()
	if (redirectRoute) return router.replace(redirectRoute)
})
</script>

<style lang="sass" scoped>
@use "/src/sass/abstracts/mixins" as mixins
@use "/src/sass/abstracts/variables" as variables


.home
	display: flex
	flex-direction: column
	justify-content: flex-start
	padding: 0 16px 48px
	width: 100%
	height: calc(100dvh - var(--tabs-height) - var(--header-height))
	gap: 16px 17px

	&__card__tools
		display: flex
		justify-content: space-between

	&__tabs
		display: grid
		grid-template-columns: 1fr 1fr
		row-gap: 17px
		column-gap: 16px


.tools
	&__balance
		display: flex
		gap: 8px
		align-items: center

		&_text
			color: #FFF
			text-align: center !important
			font-family: Satoshi, sans-serif !important
			font-size: 14px !important
			font-style: normal !important
			font-weight: 500 !important
			line-height: normal !important
</style>
