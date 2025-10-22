<template>
	<Teleport to="body">
		<div v-if="visible" class="modal-overlay" @click.self="closeModal">





			<div class="modal-content">
				<div class="close" @click="closeModal">
					<img src="/src/assets/images/close.svg" />
				</div>
				<div id="sumsub-websdk-container">
				</div>
			</div>
		</div>
	</Teleport>
</template>

<script setup lang="ts">
import { useProxyModel } from '@/composables/useProxyModel'


const props = defineProps<{
	modelValue: boolean;
}>()

defineEmits<{
	(e: 'update:modelValue', value: boolean): void;
}>()

const visible = useProxyModel(props, 'modelValue')



const closeModal = () => {
	visible.value = false
}
</script>

<style scoped>
.modal-overlay {
	position: fixed;
	top: calc(0px + var(--safe-area-inset-top));
	left: 0;
	width: 100%;
	height: 100%;
	background-color: rgba(0, 0, 0, 0.8);
	display: flex;
	justify-content: center;
	align-items: center;
	z-index: 1000;

}

.modal-content {
	width: 100vw;
	height: 100vh;
	background-color: white;
	overflow: auto;
	z-index: 1000;
}

.close {
	display: flex;
	justify-content: flex-end;
	width: 100%;
	padding-top: 12px;
	padding-right: 12px;
	height: 36px;
}
</style>
