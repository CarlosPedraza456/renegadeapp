<template>
	<div class="switcher">
		<div class="switcher-background" :style="activeStyle"></div>
		<button v-for="option in options" :key="option.key" :class="{ active: isActive === option.key }" @click="choseOptions(option.key)">
			{{ option.title }}
		</button>
	</div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useProxyModel } from '@/composables/useProxyModel'
import { PeriodAssetsReport } from '@/models/assets-report'

interface IProps {
	modelValue: PeriodAssetsReport
	options: Array<{ key: PeriodAssetsReport; title: string }>
}

interface IEmits {
	(e: 'update:model-value', value: PeriodAssetsReport): void
}

const props = defineProps<IProps>()

defineEmits<IEmits>()

const isActive = useProxyModel(props, 'modelValue')

const activeStyle = computed(() => {
	const index = props.options.findIndex(({ key }) => key === isActive.value)
	const width = 100 / props.options.length
	return {
		width: `${width}%`,
		left: `${index * width}%`,
	}
})

const choseOptions = (option: string) => {
	isActive.value = option
}
</script>

<style scoped lang="sass">

@use "/src/sass/abstracts/mixins" as mixins
@use "/src/sass/abstracts/variables" as variables

.switcher
  display: flex
  position: relative
  background-color: rgba(0, 133, 255, 0.17)
  border-radius: 16px
  padding: 2px
  width: 150px

  .switcher-background
    position: absolute
    top: 0
    bottom: 0
    left: 0
    background-color: rgba(0, 133, 255, 0.17)
    border-radius: 16px
    transition: all 0.3s ease
    z-index: 0


  button
    position: relative
    flex: 1
    border: none
    background: none
    cursor: pointer
    z-index: 1
    transition: color 0.3s
    color: rgba(240, 236, 236, 0.5)
<<<<<<< HEAD
    @include mixins.h7
    font-size: 10px !important
    @include mixins.extra-bold
=======
    font-size: 10px !important
>>>>>>> develop
    line-height: 160%
    border-radius: 16px
    white-space: normal
    padding: 3px
    @include mixins.h7
    @include mixins.extra-bold

    &.active
      color:  rgba(240, 236, 236, 1)

@include mixins.medium-huge
  .switcher
    width: 170px

  .switcher > button
    font-size: 12px !important
</style>
