<script lang="ts" setup>
import ModalWithHeader from '@/components/modals/ModalWithHeader.vue'
import TabSwitcher from '@/components/general/TabSwitcher.vue'
import { ref } from 'vue'
import ConfirmUpdateCardSatatus from '@/components/general/ConfirmUpdateCardSatatus.vue'

const props = defineProps({
	isModalOpened: {
		required: true,
		type: Boolean,
		default: false,
	},
	selectedStatus: {
		type: String,
		required: true,
		default: 'active',
	},
})

const emit = defineEmits(['closeModal', 'update:status'])

const isConfirmOperationStepEnabled = ref(false)

const cardStatusOptions = [
	{
		id: 'active',
		name: 'popUpStatus.buttons.active',
	},
	{
		id: 'block',
		name: 'popUpStatus.buttons.block',
	},
]

function updateCardStatus(status: string) {
	if (status === 'active') return
	else if (status === 'block') isConfirmOperationStepEnabled.value = true
}

function closeModal() {
	emit('closeModal')
	isConfirmOperationStepEnabled.value = false
}
</script>

<template>
	<modal-with-header :is-modal-opened="isModalOpened" @close-modal="closeModal">
		<template #header>
			<h6 class="bold">{{ $t('popUpStatus.header') }}</h6>
		</template>
		<template #content>
			<article class="update-card-status" v-if="!isConfirmOperationStepEnabled">
				<span class="h7 semi-bold">{{ $t('popUpStatus.label') }}</span>

				<tab-switcher
					:items="cardStatusOptions"
					:selected="selectedStatus"
					@update:selected="(status) => updateCardStatus(status)" />

				<span class="h7 semi-bold">{{ $t('popUpStatus.content') }}</span>
			</article>

			<confirm-update-card-satatus
				@update:status="emit('update:status')"
				@close-modal="closeModal"
				v-if="isConfirmOperationStepEnabled" />
		</template>
	</modal-with-header>
</template>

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

.tab-switcher
<<<<<<< HEAD
  @include mixins.flex-center
=======
>>>>>>> develop
  gap: 8px
  border: 1px solid variables.$grey-2
  border-radius: 8px
  padding: 4px
  @include mixins.flex-center

  &__item
    padding: 12px 16px
    border-radius: 6px
    border: 1px solid transparent

    &.active
      background: linear-gradient(180deg, #8A22D1 0%, #591198 100%) padding-box, linear-gradient(0deg, #610582 0%, rgba(243, 172, 255, 0.9) 90%) border-box


.update-card-status
  display: flex
  align-items: flex-start
  justify-content: center
  flex-direction: column
  gap: 8px
  padding: 24px
</style>
