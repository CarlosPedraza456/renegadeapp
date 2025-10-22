<template>
	<section class="blue-card-button" @click="softHaptics">
		<div v-if="img != null" class="blue-card-button__img">
			<img :src="img" alt="" />
		</div>
		<div v-else-if="icon != null" class="blue-card-button__icon">
			<span :class="icon"></span>
		</div>
		<div class="blue-card-button__wrapper">
			<div class="blue-card-button__content">
				<span class="blue-card-button__content--title h7">{{ $t(title) }}</span>
				<span class="blue-card-button__content--content h8">{{ $t(content) }}</span>
			</div>
			<span class="icon-arrowright blue-card-button__wrapper--arrow"></span>
		</div>
	</section>
</template>

<script lang="ts" setup>
import { softHaptics } from '@/composables/haptics.utils'

defineProps({
	title: {
		required: true,
		type: String,
	},
	content: {
		required: true,
		type: String,
	},
	icon: {
		required: false,
		type: String,
		default: null,
	},
	img: {
		required: false,
		type: String,
		default: null,
	},
})
</script>

<script lang="ts">
export default {
	name: 'blue-card-button',
}
</script>
<style lang="sass" scoped>
@use "/src/sass/abstracts/mixins" as mixins
@use "/src/sass/abstracts/variables" as variables

.blue-card-button
  display: flex
  align-items: center
  gap: 13px
  background: variables.$background-card
  padding: 12px
  border-radius: 6px
  width: 100%
  transition: scale .2s ease-in-out

  &:active
    scale: 0.97

  &__icon
<<<<<<< HEAD
    @include mixins.flex-center
=======
>>>>>>> develop
    border-radius: 6px
    padding: 4px
    background: variables.$background-card
    aspect-ratio: 1 / 1
    font-size: 65px
    color: variables.$white
<<<<<<< HEAD
=======
    @include mixins.flex-center
>>>>>>> develop

    & img
      width: 40px
      height: 40px
      box-sizing: border-box

  &__img
<<<<<<< HEAD
    @include mixins.flex-center
=======
>>>>>>> develop
    border-radius: 6px
    padding: 4px
    aspect-ratio: 1 / 1
    font-size: 65px
    @include mixins.flex-center

    & img
      width: 40px
      height: 40px
      box-sizing: border-box


  &__wrapper
    width: 100%
    display: flex
    align-items: center
    gap: 16px
    justify-content: space-between

    &--arrow
      font-size: 8px
      color: variables.$grey-4

  &__content
    display: flex
    flex-direction: column
    gap: 8px

    &--title
      font-weight: 500

    &--content
      color: variables.$grey-4
</style>
