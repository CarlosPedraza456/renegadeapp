<template>
	<section class="container">
		<div
			v-for="index in steps"
			:key="index"
			class="breadcrumbs"
			:class="{ active: index === currentStep + 1 }"></div>
	</section>
</template>

<script setup lang="ts">
defineProps({
	steps: {
		required: true,
		type: Number,
	},
	currentStep: {
		required: true,
		type: Number,
	},
})
</script>
<script lang="ts">
export default {
	name: 'bread-crumbs',
}
</script>
<style scoped lang="sass">

.container
    display: flex
    gap: 2px
.breadcrumbs
    width: 15px
    height:  4px
    border-radius: 31px
    background: rgba(118, 83, 136, 1)

    &.active
        background: rgba(252, 159, 51, 1)
</style>
