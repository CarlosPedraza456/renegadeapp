<template>
	<section class="pop">
		<modal-with-header :is-modal-opened="walletKitStore.isRequestModalOpen" @close-modal="closeModalRequest">
			<template #header>
				<div class="pop__header">
					<img src="/src/assets/images/logorng.svg" alt="" width="42px" />
					<p class="semi-bold">{{ $t('walletKit.modals.requestTramsaction.header') }}</p>
				</div>
			</template>
			<template #content>
				<div class="pop__card">
					<base-card ref="card" class="pop__content">
						<div class="pop__content--item">
							<p class="h8 regular">From:</p>
							<p :class="{ placeholder: false }" class="h8 regular">
								{{ walletKitStore.sessionRequest.params.request.params[0].from }}
							</p>
						</div>
						<div class="pop__content--item">
							<p class="h8 regular">Dapp:</p>
							<p :class="{ placeholder: false }" class="h8 regular">
								{{ walletKitStore.sessionRequest?.verifyContext?.verified?.origin }}
							</p>
						</div>
					</base-card>

					<base-card ref="card" class="pop__content">
						<div class="pop__content--item">
							<p class="h8 regular">Network Fee:</p>
							<p :class="{ placeholder: false }" class="h8 regular">
								{{ Number(walletKitStore.sessionRequest.params.request.params[0].gas) }}
							</p>
						</div>
					</base-card>

					<base-card ref="card" class="pop__content">
						<div class="pop__content--domain">
							<p class="icon-error pop__warning-text"></p>
							<p :class="{ placeholder: false }" class="h8 regular">
								{{ $t('walletKit.modals.requestTramsaction.caution') }}
							</p>
						</div>
					</base-card>

					<div class="pop__buttons-container">
						<secondary-button @click="handleReject" class="pop__buttons-container--button">{{
							$t('walletKit.modals.reject')
						}}</secondary-button>
						<primary-button @click="handleReciveRequest" class="pop__buttons-container--button">{{
							$t('walletKit.modals.confirm')
						}}</primary-button>
					</div>
				</div>
			</template>
		</modal-with-header>

		<modal-with-header :is-modal-opened="walletKitStore.isProposalModalOpen" @close-modal="closeModal">
			<template #header>
				<div class="pop__header">
					<img src="/src/assets/images/logorng.svg" alt="" width="42px" />
					<p class="semi-bold">{{ $t('walletKit.modals.requestConnect.header') }}</p>
				</div>
			</template>
			<template #content>
				<div class="pop__card">
					<base-card ref="card" class="pop__content">
						<div class="pop__content--item">
							<p class="h8 regular">{{ $t('walletKit.modals.requestConnect.dapp') }}</p>
							<p :class="{ placeholder: false }" class="h8 regular">{{ walletKitStore.proposal?.name }}</p>
						</div>
					</base-card>
					<base-card ref="card" class="pop__content">
						<div class="pop__content--item">
							<p class="h8 regular">{{ $t('walletKit.modals.requestConnect.network') }}</p>
							<p :class="{ placeholder: false }" class="h8 regular">{{ blockchainsStore._selectedChain?.name }}</p>
						</div>
						<div class="pop__content--item">
							<p class="h8 regular">{{ $t('walletKit.modals.requestConnect.wallet') }}</p>
							<p :class="{ placeholder: false }" class="h8 regular">{{ address }}</p>
						</div>
					</base-card>
					<base-card ref="card" class="pop__content">
						<div class="pop__content--domain">
							<p class="icon-simple-check pop__success-text"></p>
							<div class="pop__content--domain-text">
								<p class="pop__success-text">{{ $t('walletKit.modals.requestConnect.verify.title') }}</p>
								<p :class="{ placeholder: false }" class="h8 regular">
									{{ $t('walletKit.modals.requestConnect.verify.success') }}
								</p>
							</div>
						</div>
					</base-card>

					<div class="pop__buttons-container">
						<secondary-button @click="handleCLoseModal" class="pop__buttons-container--button">{{
							$t('walletKit.modals.reject')
						}}</secondary-button>
						<primary-button @click="handleConnect()" class="pop__buttons-container--button">{{
							$t('walletKit.modals.confirm')
						}}</primary-button>
					</div>
				</div>
			</template>
		</modal-with-header>
	</section>
</template>

<script lang="ts" setup>
import ModalWithHeader from '@/components/modals/ModalWithHeader.vue'
import PrimaryButton from '@/components/buttons/PrimaryButton.vue'
import SecondaryButton from '@/components/buttons/SecondaryButton.vue'
import { useWalletKit } from '@/composables/useWalletKit'
import { useBlockchainsStore } from '@/stores/blockchains.store'
import { useAccount } from '@wagmi/vue'
import { useWalletKitStore } from '@/stores/walletKit.store'
import { useI18n } from 'vue-i18n'

const blockchainsStore = useBlockchainsStore()
const { address } = useAccount()
const { t } = useI18n()

const { handleConnect, handleReject, handleReciveRequest } = useWalletKit()

const emit = defineEmits(['closeModal', 'update:status'])

const walletKitStore = useWalletKitStore()

function closeModalRequest() {
	emit('closeModal')
}
const handleCLoseModal = () => {
	// isModalOpened.value = false todo
	closeModal()
}
function closeModal() {
	emit('closeModal')
}

const handleCLoseRequestModal = () => {
	walletKitStore.isRequestModalOpen = false
	closeModalRequest()
}
</script>

<style lang="sass" scoped>
@use "/src/sass/abstracts/mixins" as mixins
@use "/src/sass/abstracts/variables" as variables

.pop
    &__header
        display: flex
        flex-direction: column
        width: 100%
        align-items: center
        justify-content: center
        gap: 8px

    &__warning-text
        color: variables.$warning

    &__success-text
        color: variables.$success

    &__card
        display: flex
        flex-direction: column
        margin: 16px
        width: 100%
        gap:24px

    &__content
        display: flex
        flex-direction: column
        gap: 16px

        &--item
<<<<<<< HEAD
            @include mixins.flex-center
=======
>>>>>>> develop
            justify-content: space-between
            @include mixins.flex-center

        &--domain
            display: flex
            gap: 16px
            align-items: center

        &--domain-text
            display: flex
            flex-direction: column
            gap: 8px

    &__buttons-container
<<<<<<< HEAD
        @include mixins.flex-center
=======
>>>>>>> develop
        flex-direction: row
        gap: 16px
        @include mixins.flex-center

        &--button
            width: 50%
</style>
