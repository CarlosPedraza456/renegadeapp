<template>
	<div class="main-box" :class="{ disabled: isLoading }">
		<div
			v-for="tab in tabs"
			:key="tab.name"
			:class="{ active: tab.name === activeTab }"
			class="main-box__element h7"
			@click="updateTab(tab.name)">
			{{ tab.name }}
		</div>
	</div>
</template>

<script lang="ts" setup>
import { PropType } from 'vue'
import { softHaptics } from '@/composables/haptics.utils'

defineProps({
	tabs: {
		required: true,
		type: Array as PropType<
			{
				name: string
			}[]
		>,
	},
	activeTab: {
		required: true,
		type: String,
	},
	isLoading: {
		required: true,
		type: Boolean,
	},
})

const emit = defineEmits(['update:tab'])

function updateTab(tabName) {
	emit('update:tab', tabName)
	softHaptics()
}
</script>

<style lang="sass" scoped>
<<<<<<< HEAD
@use "src/sass/abstracts/mixins" as mixins
@use "src/sass/abstracts/variables" as variables
=======
@use "/src/sass/abstracts/mixins" as mixins
@use "/src/sass/abstracts/variables" as variables
>>>>>>> develop

.main-box
  display: flex
  width: 100%
  height: 37px
  gap: 8px
  //border-radius: 16px
  //background-color: #091D46
  //padding: 4px

  &.disabled
    //opacity: 0.4
    user-select: none
    pointer-events: none

  &__element
<<<<<<< HEAD
    @include mixins.flex-center
    @include mixins.extra-bold
    @include mixins.h7
=======
>>>>>>> develop
    width: 100%
    height: 35px
    border-radius: 10px
    background: rgba(0, 133, 255, 0.25)
    line-height: normal
    color: #F0ECEC
    transition: background-color 0.2s ease-in-out, color 0.2s ease-in-out
    cursor: pointer
    @include mixins.flex-center
    @include mixins.extra-bold
    @include mixins.h7

    &.active
      background: rgba(0, 133, 255, 0.50)
      color: rgba(240, 236, 236, 1)
</style>
