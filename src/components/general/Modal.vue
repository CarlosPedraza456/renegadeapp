<template>
	<teleport to="body">
		<transition name="fade">
			<div v-if="visible" class="modal-overlay" @click="close">
				<div class="modal" @click.stop>
					<slot></slot>
				</div>
			</div>
		</transition>
	</teleport>
</template>

<script lang="ts" setup>
import { useProxyModel } from '@/composables/useProxyModel'

interface IProps {
	modelValue: boolean
	disabledClose?: boolean
}

interface IEmits {
	(e: 'update:modelValue', value: boolean): void
}

const props = withDefaults(defineProps<IProps>(), {
	disabledClose: false,
})

defineEmits<IEmits>()

const visible = useProxyModel(props, 'modelValue')

// Method to close the modal
const close = () => {
	if (props.disabledClose) return

	visible.value = false
}
</script>

<style lang="sass" scoped>
.modal-overlay
  position: fixed
  top: 0
  left: 0
  right: 0
  bottom: 0
  background-color: rgba(0, 0, 0, 0.6)
  backdrop-filter: blur(4px)
  display: flex
  justify-content: center
  align-items: center

  .modal
    width: calc(100vw - 32px)
    max-width: 780px
    border-radius: 10px
    background: #1C103F
    border: 1px solid var(--Card-strokes, rgba(183, 159, 250, 0.28))
    backdrop-filter: blur(5px)
    padding: 26px
    box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1)
</style>
