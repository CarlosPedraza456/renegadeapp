<template>
	<article class="confirm-card-status">
		<p>{{ $t('popUpStatus.confirmStatus.title') }}</p>
		<div class="confirm-card-status__buttons">
			<secondary-button @click="emit('closeModal')">{{ $t('commons.cancel') }}</secondary-button>
			<primary-button :disabled="load === true" :loading="load" @click="ChangeCardStatus">{{
				$t('popUpStatus.confirmStatus.buttonBlock')
			}}</primary-button>
		</div>
	</article>
</template>

<script setup lang="ts">
import { changeCardStatus } from '@/api/zypto/ZyptoCardHolder'
import { useCardHolderStore } from '@/stores/cardHolder.store'
import { ref } from 'vue'
const emit = defineEmits(['closeModal', 'update:status'])
const cardHolderStore = useCardHolderStore()
const load = ref(false)
async function ChangeCardStatus() {
	load.value = true
	const details = await cardHolderStore.getCardHolderDetails
	const cardNumber = details.cards[0].cardKitNumber
	await changeCardStatus(cardNumber)
	emit('update:status')
	emit('closeModal')
	load.value = false
}
</script>

<script lang="ts">
import SecondaryButton from '@/components/buttons/SecondaryButton.vue'
import PrimaryButton from '@/components/buttons/PrimaryButton.vue'

export default {
	name: 'confirm-update-card-satatus',
	components: { PrimaryButton, SecondaryButton },
}
</script>

<style lang="sass" scoped>
<<<<<<< HEAD
@use "src/sass/abstracts/mixins" as mixins
@use "src/sass/abstracts/variables" as variables

.confirm-card-status
  @include mixins.flex-center
=======
@use "/src/sass/abstracts/mixins" as mixins
@use "/src/sass/abstracts/variables" as variables

.confirm-card-status
>>>>>>> develop
  flex-direction: column
  text-align: center
  padding: 24px
  gap: 32px
  @include mixins.flex-center

  &__buttons
    padding: 0 8px
    display: grid
    grid-template-columns: 1fr 1fr
    width: 100%
    gap: 16px
</style>
