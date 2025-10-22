<template>
	<div class="h7 extra-bold date-separator" :class="{ 'blue-placeholder': isLoading || date === 'undefined' }">
		<template v-if="!isLoading && date !== 'undefined'">{{ date }}</template>
	</div>
</template>

<script setup lang="ts">
defineProps({
	isLoading: {
		type: Boolean,
		required: true,
		default: false,
	},
	date: {
		type: String,
		required: true,
		default: 'test',
	},
})
</script>

<script lang="ts">
export default {
	name: 'date-sepatator',
}
</script>
<style scoped lang="sass">
<<<<<<< HEAD
@use "src/sass/abstracts/mixins" as mixins
@use "src/sass/abstracts/variables" as variables
@use "../../sass/base/placeholders" as placeholders
=======
@use "/src/sass/abstracts/mixins" as mixins
@use "/src/sass/abstracts/variables" as variables
@use "/src/sass/base/placeholders" as placeholders
>>>>>>> develop

.date-separator
  display: flex
  justify-content: center
  width: calc(100% + (var(--base-card-padding) * 2))
  margin-left: calc(-1 * var(--base-card-padding))
  padding: 4px
  height: 22px
  background: rgba(0, 133, 255, 0.22)
  color: variables.$grey-4

  &.blue-placeholder
    border-radius: 0
    height: 18px
</style>
