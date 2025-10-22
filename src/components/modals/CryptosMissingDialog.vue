<script setup lang="ts">
import BaseDialog from '@/components/modals/BaseDialog.vue'
import PrimaryButton from '../buttons/PrimaryButton.vue'
import { useIonRouter } from '@ionic/vue'

defineProps({
	isModalOpened: {
		required: true,
		type: Boolean,
		default: false,
	},
})

const router = useIonRouter()

const emit = defineEmits(['closeModal'])

function closeModal() {
	emit('closeModal')
}

const handleGoToReceive = () => {
	closeModal()
	router.push('/tabs/vault/receive')
}
</script>

<template>
	<base-dialog :is-modal-opened="isModalOpened" @close-modal="closeModal">
		<article class="crypto-missing-modal">
			<section class="crypto-missing-modal__content">
				<span class="crypto-missing-modal__content--icon icon-coin2"></span>

				<h5 class="semi-bold">
					{{ $t('wallet.cryptosMissingModal.title') }}
				</h5>
				<span class="h7 extra-bold crypto-missing-modal__content--text">
					{{ $t('wallet.cryptosMissingModal.description') }}
				</span>
				<primary-button @click="handleGoToReceive">{{ $t('home.tiles.topUp.title') }}</primary-button>
				<label class="h7 extra-bold" @click="() => closeModal()"> {{ $t('outJurisdictionStriga.understood') }}</label>
			</section>
		</article>
	</base-dialog>
</template>

<style scoped lang="sass">
<<<<<<< HEAD
@use "src/sass/abstracts/mixins" as mixins
@use "src/sass/abstracts/variables" as variables

.crypto-missing-modal
	@include mixins.flex-center
=======
@use "/src/sass/abstracts/mixins" as mixins
@use "/src/sass/abstracts/variables" as variables

.crypto-missing-modal
>>>>>>> develop
	flex-direction: column
	gap: 24px
	@include mixins.flex-center

	&__content
<<<<<<< HEAD
		@include mixins.flex-center
=======
>>>>>>> develop
		flex-direction: column
		gap: 16px
		text-align: center
		@include mixins.flex-center

		&--text
			line-height: 17.5px

		&--icon
			font-size: 64px
			color: #F9F9F9
</style>
