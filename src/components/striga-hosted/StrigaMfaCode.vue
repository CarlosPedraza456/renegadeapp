<template>
	<main class="striga-iframe-cards">
		<section class="striga-mfa-code">
			<p class="extra-bold">{{ $t('hostedCards.scanQrOrCopyAddressToConnect') }}</p>

			<div class="striga-mfa-code__img">
				<img src="/src/assets/images/logorng.svg" alt="logo" />
				<p class="h8 extra-bold">{{ $t('commons.renegade') }}</p>
			</div>

			<section class="striga-mfa-code__qr">
				<section class="striga-mfa-code__qr--qr" :class="{ placeholder: !mfaQRCode }" v-html="mfaQRCode"></section>
				<p class="h7 semi-bold">{{ $t('hostedCards.scanTheQrCodeWithAnyMobileDevice') }}</p>
			</section>

			<form-kit
				v-model="strigaSecretEncoded"
				outer-class="striga-mfa-code__form"
				name="secret"
				:disabled="!mfaQRCode"
				readonly
				type="text">
				<template #suffix>
					<copy-button :state="strigaSecretEncoded" :style="{ 'padding-right': '12px' }"></copy-button>
				</template>
				<template #help>
					<div class="striga-mfa-code__info-text">
						<span class="icon-modern-info"></span>
						<p class="h7 semi-bold">{{ $t('hostedCards.explain') }}</p>
					</div>
				</template>
			</form-kit>
		</section>

		<primary-button :disabled="!mfaQRCode" @click="emit('next')">{{ $t('commons.next') }}</primary-button>
	</main>
</template>

<script lang="ts" setup>
import { computed, onMounted, ref } from 'vue'
import { HostedCardsApi, start2faResponse } from '@/api/striga/HostedCards.api'
import * as QRCode from 'qrcode'
import CopyButton from '@/components/general/CopyButton.vue'
import PrimaryButton from '@/components/buttons/PrimaryButton.vue'
import { useHostedCardsMfaStore } from '@/stores/hostedCardsMfa.store'
import { storeToRefs } from 'pinia'
import { useUserStore } from '@/stores/user.store'

const startMFAInfo = ref<start2faResponse | null>(null)
const mfaQRCode = ref<string | null>(null)

const usersStore = useUserStore()
const hostedCardsMfaStore = useHostedCardsMfaStore()
const { mfaSecret } = storeToRefs(hostedCardsMfaStore)

const emit = defineEmits(['next'])

const strigaSecretEncoded = computed(() => startMFAInfo.value?.secretBase32Encoded)

onMounted(async () => {
	startMFAInfo.value = await HostedCardsApi.startMFA()
	mfaSecret.value = startMFAInfo.value.secret
	mfaQRCode.value = await QRCode.toString(
		`otpauth://totp/${usersStore?.user?.email}?secret=${strigaSecretEncoded.value}&issuer=Renegade-hosted-cards`,
		{
			margin: 0,
			color: { dark: '#ffffff', light: '#ffffff00' },
		}
	)
})
</script>

<style lang="sass" scoped>
@use "/src/sass/abstracts/mixins" as mixins
@use "/src/sass/abstracts/variables" as variables

.striga-mfa-code
<<<<<<< HEAD
	@include mixins.flex-center
=======
>>>>>>> develop
	flex-direction: column
	justify-content: flex-start
	gap: 24px
	height: 100%
	width: 100%
	@include mixins.flex-center

	&__info-text
		display: flex
		align-items: center
		gap: 8px
		padding-top: 8px
		color: variables.$grey-4

		& span, p
			color: variables.$grey-4

	&__qr, &__form
		width: 100%

	&__img
<<<<<<< HEAD
		@include mixins.flex-center
=======
>>>>>>> develop
		flex-direction: column
		gap: 8px
		@include mixins.flex-center

		& img
			height: 40px

	&__qr
<<<<<<< HEAD
		@include mixins.flex-center
=======
>>>>>>> develop
		flex-direction: column
		gap: 16px
		@include mixins.flex-center

		&--qr
			max-width: 250px
			width: 100%
			aspect-ratio: 1 / 1
			box-sizing: content-box
			margin: 0 80px
			border-radius: 6px
</style>
