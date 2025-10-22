<template>
	<mobile-adapter-layout>
		<template #header>
			<rng-header can-go-back>
				<template v-slot:left>
					<p class="extra-bold">{{ $t('accessCodePage.title') }}</p>
				</template>
			</rng-header>
		</template>

		<main class="access-code">
			<article class="access-code__content">
				<section class="access-code__logo">
					<span class="access-code__logo--img icon-renegade-logo"></span>
					<span class="access-code__logo--text icon-renegade-text"></span>
				</section>

				<h6 class="access-code__title extra-bold">{{ $t('accessCodePage.unlockYourSpecialOffer') }}</h6>

				<span class="access-code__subtitle h7 semi-bold">
					{{ $t('accessCodePage.content') }}
				</span>

				<FormKit
					ref="formRef"
					v-model="accessCodeForm"
					class="access-code__form"
					type="form"
					@submit="executeCheckPartnerAccessCode">
					<FormKit
						:validation="'length:0,6'"
						:validation-messages="{
							length: $t('accessCode.fields.messages.max'),
						}"
						name="accessCode"
						type="number" />
				</FormKit>
			</article>

			<primary-button
				:disabled="!accessCodeForm.accessCode.length || !isValid || isLoading"
				:loading="isLoading"
				class="access-code__primary-button"
				@click="executeCheckPartnerAccessCode"
				>{{ $t('accessCodePage.accessSpecialOffer') }}
			</primary-button>
		</main>
	</mobile-adapter-layout>
</template>

<script lang="ts" setup>
import MobileAdapterLayout from '@/layouts/MobileAdapterLayout.vue'
import RngHeader from '@/components/RngHeader.vue'
import { computed, ref } from 'vue'
import PrimaryButton from '@/components/buttons/PrimaryButton.vue'
import { PartnersApi } from '@/api/partners/partners.api'
import { Toasts } from '@/composables/Toasts'
import { useI18n } from 'vue-i18n'
import { useAsyncState } from '@vueuse/core'
import { useIonRouter } from '@ionic/vue'

const { t } = useI18n()
const router = useIonRouter()
const { execute: executeCheckPartnerAccessCode, isLoading } = useAsyncState(checkPartnerAccessCode, {}, { immediate: false })

const formRef = ref(null)
const accessCodeForm = ref({ accessCode: '' })

const isValid = computed(() => formRef.value?.node?.context?.state?.valid)

async function checkPartnerAccessCode() {
	await PartnersApi.checkPartnerAccessCode(accessCodeForm.value.accessCode).catch((reason) => {
		if (reason.status === 400 || reason.status === 404) throw Toasts.invokeErrorToast({ message: t('errors.invalidAccessCode') })
	})

	router.push({ name: 'subscriptions' })
}
</script>

<style lang="sass" scoped>
@use "/src/sass/abstracts/mixins" as mixins
@use "/src/sass/abstracts/variables" as variables

.access-code
	display: grid
	grid-template-rows: 1fr auto
	height: calc(100dvh - var(--header-height))
	padding: var(--screen-padding)

	&__content
<<<<<<< HEAD
		@include mixins.flex-center
=======
>>>>>>> develop
		flex-direction: column
		gap: 16px
		@include mixins.flex-center

	&__logo
<<<<<<< HEAD
		@include mixins.flex-center
=======
>>>>>>> develop
		gap: 4px
		@include mixins.flex-center

		&--img
			color: variables.$orange-renegade
			font-size: 34px

		&--text
			font-size: 24px

	&__subtitle
		text-align: center
		line-height: 18.9px

	&__form
		width: 100%
</style>
