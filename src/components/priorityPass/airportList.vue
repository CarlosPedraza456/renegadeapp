<template>
	<div @click="handleClick(loungeByLocation)" :key="loungeByLocation.Location.LocationCode" v-for="loungeByLocation in loungesByLocation">
		<div class="item">
			<div class="item__left">
				<div class="item__left__icons">
					<img class="item__left__icon" :src="priorityPassStore.getFirstMediaFromLounge(loungeByLocation?.lounges?.[0])" />
					<div class="item__left__icon__fly">
						<span class="icon-fly" style="font-size: 10px"></span>
					</div>
				</div>
				<div class="item__left__text">
					<span class="item__left__text__title">{{ loungeByLocation.Location.LocationName }}</span>
					<span class="item__left__text__description">{{ loungeByLocation.Location.LocationCode }}</span>
				</div>
			</div>
		</div>
	</div>
</template>

<script setup lang="ts">
import { ILocationApi, ILoungesApi } from '@/api/priority-pass.gateway'
import { usePriorityPass } from '@/stores/priority-pass.store'

const priorityPassStore = usePriorityPass()

interface IProps {
	loungesByLocation: Array<{ Location: ILocationApi; lounges: ILoungesApi }>
}

interface IEmits {
	(name: 'select', location: { Location: ILocationApi; lounges: ILoungesApi }): void
}

const emit = defineEmits<IEmits>()

defineProps<IProps>()

function handleClick(item: { Location: ILocationApi; lounges: ILoungesApi[] }) {
	emit('select', item)
}
</script>

<style lang="sass" scoped>
<<<<<<< HEAD
@use "../../sass/abstracts/variables" as variables
@use "../../sass/abstracts/mixins" as mixins
=======
@use "/src/sass/abstracts/mixins" as mixins
@use "/src/sass/abstracts/variables" as variables
>>>>>>> develop


.item
  display: flex
  justify-content: space-between
  align-items: center
  height: 32px
  gap: 24px
  &-blueCard
    width: 100%
    display: grid
    grid-template-columns: 1fr
    min-height: 73px

  &-funtions
    display: flex
    gap: 8px


  &__right__icon
    width: 18px
    height: 18px

  &__left
    display: flex
    flex-direction: row
    align-items: center
    gap: 16px
    &__text
      display: flex
      flex-direction: column
      justify-content: center
      gap: 4px
      &__title
        color: #FFF
<<<<<<< HEAD
        @include mixins.h7
        @include mixins.semi-bold
=======
>>>>>>> develop
        line-height: normal
        @include mixins.h7
        @include mixins.semi-bold
      &__description
        color: #C9C9C9
<<<<<<< HEAD
        @include mixins.h8
        @include mixins.semi-bold
=======
>>>>>>> develop
        line-height: normal
        @include mixins.h8
        @include mixins.semi-bold
    &__icons
      position: relative
    &__icon
      width: 50px
      height: 48px
      border-radius: 512px

      &__fly
        position: absolute
        right: 0
        bottom: 0
        border-radius: 24px
        background-color:  rgba(0, 133, 255, 1)
        width: 17px
        height: 17px
        @include mixins.flex-center
</style>
