<template>
	<mobile-adapter-layout :full-width="true">
		<template #header>
			<rng-header v-if="!isDesktop" can-go-back>
				<template v-slot:left>
					<div>
						<span class="p extra-bold">{{ $t('changeCurrency.title') }}</span>
					</div>
				</template>
			</rng-header>
		</template>
		<settings-page-layout :title="$t('changeCurrency.title')">
			<main class="container-currency">
				<section class="container-currency__dropdown">
					<span class="h7 regular">{{ $t('changeCurrency.description') }}</span>
					<FormKit
						:label="$t('changeCurrency.label')"
						:options="AvailablesCurrencys"
						:value="user?.currency"
						@input="(value) => (selectedCurrency = value)"
						:placeholder="$t('changeCurrency.placeholder')"
						:name="$t('changeCurrency.name')"
						type="dropdownMenu"
						validation="required" />
				</section>
				<primary-button @click="updateCurrency()">{{ $t('changeCurrency.updateButton') }}</primary-button>
			</main>
		</settings-page-layout>
	</mobile-adapter-layout>
</template>

<script setup lang="ts">
import MobileAdapterLayout from '@/layouts/MobileAdapterLayout.vue'
import RngHeader from '@/components/RngHeader.vue'
import { useUserStore } from '@/stores/user.store'
import { useIsDesktop } from '@/composables/useIsDesktop'
import SettingsPageLayout from '@/components/settings/SettingsPageLayout.vue'
import PrimaryButton from '@/components/buttons/PrimaryButton.vue'
import { ref } from 'vue'
import { UpdateUserCurrency } from '@/api/users/user'
import { Toasts } from '@/composables/Toasts'
import { useI18n } from 'vue-i18n'
import { AvailablesCurrencys } from '../../models/currencyRates/availablesCurrencys'
const { isDesktop } = useIsDesktop()
const userStore = useUserStore()
const { user } = userStore
const { t } = useI18n()

const selectedCurrency = ref()

const updateCurrency = async () => {
	try {
		if (!user) return
		const response = await UpdateUserCurrency({ currency: selectedCurrency.value })
		if (response) {
			user.currency = response.currency
			Toasts.invokeSuccessToast({ message: t('changeCurrency.toast.success') })
		}
	} catch (error) {
		console.error(error)
		Toasts.invokeErrorToast({ message: t('changeCurrency.toast.error') })
	}
}
</script>

<style scoped lang="sass">
@use "/src/sass/abstracts/mixins" as mixins
@use "/src/sass/abstracts/variables" as variables
hr
	width: 100%
	height: 1px
	background-color: rgba(217, 217, 217, 0.1)

.container-currency
	display: flex
	flex-direction: column
	padding: 0 24px 48px
	height: calc(100dvh - var(--tabs-height) - var(--header-height))
	justify-content: space-between


	&__dropdown
		display: grid
		grid-template-rows: 1fr auto
		gap: 16px
</style>
