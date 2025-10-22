<template>
	<article class="confirm-card-status">
		<p>{{ $t('popUpStatus.confirmStatus.modifiedTitle', { status: statusTxt }) }}</p>

		<div class="confirm-card-status__buttons">
			<secondary-button @click="emit('closeModal')">{{ $t('commons.cancel') }}</secondary-button>
			<primary-button :disabled="load" :loading="load" @click="ChangeCardStatus">{{
				$t('popUpStatus.confirmStatus.buttonBlockWithStatus', { status: statusTxt })
			}}</primary-button>
		</div>
	</article>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import SecondaryButton from '@/components/buttons/SecondaryButton.vue'
import PrimaryButton from '@/components/buttons/PrimaryButton.vue'
import { storeToRefs } from 'pinia'
import { useCardsStore } from '@/stores/cards.store'
import { changeCardStatus } from '@/api/striga/FetchStrigaCards'
import { Toasts } from '@/composables/Toasts'
import { useI18n } from 'vue-i18n'

const emit = defineEmits(['closeModal', 'update:status'])

const cardsStore = useCardsStore()
const { selectedCard } = storeToRefs(cardsStore)

const load = ref(false)
const { t } = useI18n()

interface Props {
	statusTxt: string
	status: string
}

const props = defineProps<Props>()

async function ChangeCardStatus() {
	const body = { cardId: selectedCard.value?.id, status: props.status }

	try {
		load.value = true
		await changeCardStatus(body)
		emit('update:status')
		emit('closeModal')
		load.value = false
	} catch {
		load.value = false
		emit('closeModal')
		throw await Toasts.invokeErrorToast({ message: t('striga.errors.cardBlock') })
	}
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
