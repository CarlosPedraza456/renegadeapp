<template>
	<main class="striga-iframe-cards">
		<section class="striga-mfa-recover">
			<p class="semi-bold">{{ $t('hostedCards.importantBackupCodes') }}</p>
			<p class="h8">
				{{ $t('hostedCards.toRecoverYourAccountWithoutGoogleAuthenticator') }}
				<b>{{ $t('hostedCards.copyTheBackupCodesProvided') }}</b>
				{{ $t('hostedCards.TheseAreTheOnlyWayToRegainAccess') }}
			</p>

			<div class="striga-mfa-recover__codes">
				<span v-for="code of mfaRecoveryKeys" :key="code" class="p extra-bold">{{ code }}</span>
			</div>

			<secondary-button class="striga-mfa-recover__copy" @click="copyButtonClick">
				Copy
				<copy-button ref="copyButtonRef" :state="mfaRecoveryKeys.join(' ')"></copy-button>
			</secondary-button>
		</section>

		<primary-button @click="nextStep">{{ $t('commons.next') }}</primary-button>
	</main>
</template>

<script lang="ts" setup>
import PrimaryButton from '@/components/buttons/PrimaryButton.vue'
import { useHostedCardsMfaStore } from '@/stores/hostedCardsMfa.store'
import { storeToRefs } from 'pinia'
import SecondaryButton from '@/components/buttons/SecondaryButton.vue'
import { ref } from 'vue'
import { useUserStore } from '@/stores/user.store'
import CopyButton from '@/components/general/CopyButton.vue'

const hostedCardsMfaStore = useHostedCardsMfaStore()
const { mfaRecoveryKeys } = storeToRefs(hostedCardsMfaStore)

const copyButtonRef = ref<HTMLButtonElement | null>(null)

const emit = defineEmits(['next'])

const userStore = useUserStore()

function copyButtonClick() {
	copyButtonRef?.value?.$el?.click()
}

function nextStep() {
	if (userStore.user?.cryptoStriga) userStore.user.cryptoStriga.mfa = true

	emit('next')
}
</script>

<style lang="sass" scoped>
@use "/src/sass/abstracts/mixins" as mixins
@use "/src/sass/abstracts/variables" as variables

.striga-mfa-recover
	display: flex
	flex-direction: column
	gap: 8px

	&__codes
		display: grid
		grid-template-columns: repeat(2, 1fr)
		gap: 16px
		padding: 16px 0

		& span
			@include mixins.flex-center

	&__copy
		display: flex
		gap: 8px
</style>
