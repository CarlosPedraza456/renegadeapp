<template>
	<p :style="{ maxWidth: maxWidth + 'px' }" class="truncate">
		<slot></slot>
	</p>
</template>

<script setup lang="ts">

interface IProps {
	maxWidth: number
}

defineProps<IProps>()
</script>

<style lang="sass" scoped>
.truncate
	white-space: nowrap
	overflow: hidden
	text-overflow: ellipsis

</style>
