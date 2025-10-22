<template>
	<article class="tab-switcher">
		<section
			v-for="item of items"
			:key="item.id"
			:class="{ active: item.id === selected }"
			@click="emit('update:selected', item.id)"
			class="tab-switcher__item">
			<p class="extra-bold">{{ $t(item.name) }}</p>
		</section>
	</article>
</template>

<script lang="ts" setup>
defineProps({
	items: {
		required: true,
		type: Object as () => { id: string; name: string }[],
	},
	selected: {
		required: true,
		type: String,
	},
})

const emit = defineEmits(['update:selected'])
</script>

<script lang="ts">
export default {
	name: 'tab-switcher',
}
</script>
<style lang="sass" scoped>
<<<<<<< HEAD
@use "src/sass/abstracts/mixins" as mixins
@use "src/sass/abstracts/variables" as variables

.tab-switcher
  @include mixins.flex-center
=======
@use "/src/sass/abstracts/mixins" as mixins
@use "/src/sass/abstracts/variables" as variables

.tab-switcher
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
</style>
