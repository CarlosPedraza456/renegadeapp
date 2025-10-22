<script setup lang="ts">
import { ref } from 'vue'
import BaseDialog from '@/components/modals/BaseDialog.vue'
import PrimaryButton from '../buttons/PrimaryButton.vue'

defineProps<{
	isModalOpened: boolean
	categories: []
}>()

const emit = defineEmits(['closeModal', 'applyFilter'])

const selected = ref<string[]>([])
function clearFilter() {
	selected.value = []
	applyFilter()
}
function applyFilter() {
	emit('applyFilter', selected.value)
	closeModal()
}

function closeModal() {
	emit('closeModal')
}
</script>

<template>
	<BaseDialog :is-modal-opened="isModalOpened" @close-modal="closeModal">
		<header class="filter-header">
			<span class="filter-header_close" @click="closeModal">x</span>
			<p>Filter Categories</p>
		</header>

		<article class="filter-body">
			<div class="filter-scrollable">
				<span class="filter-body__title">Categories</span>
				<div class="grid">
					<label v-for="category in categories" :key="category.id" class="checkbox-wrapper">
						<input type="checkbox" :value="category.id" v-model="selected" />
						<span class="checkmark">
							<span v-if="selected.includes(category.id)" class="imgicon icon-simple-check"></span>
						</span>
						<span class="label-text">{{ category.title }}</span>
					</label>
				</div>
			</div>

			<div class="filter-actions">
				<button v-if="selected.length > 0" class="clear-filter" @click="clearFilter">Clear filter</button>
				<PrimaryButton :disabled="selected.length === 0" @click="applyFilter" class="boton_next">
					Apply filter<span v-if="selected.length > 0">({{ selected.length }})</span>
				</PrimaryButton>
			</div>
		</article>
	</BaseDialog>
</template>

<style scoped lang="sass">
<<<<<<< HEAD
@use "src/sass/abstracts/mixins" as mixins
@use "src/sass/abstracts/variables" as variables
=======
@use "/src/sass/abstracts/mixins" as mixins
@use "/src/sass/abstracts/variables" as variables
>>>>>>> develop

.clear-filter
  background: none
  border: none
  color: #4285f4
  text-align: center
  margin: 0 auto
  padding: 0
  cursor: pointer
  font-weight: bold
.checkbox-wrapper
  display: flex
  align-items: center
  gap: 12px
  color: white
  cursor: pointer
  position: relative


  input[type='checkbox']
    opacity: 0
    position: absolute
    pointer-events: none



  .checkmark
    width: 24px
    height: 24px
    border: 1px solid rgba(183, 159, 250, 0.28)
    border-radius: 6px
    display: flex
    align-items: center
    justify-content: center
    background-color: transparent
    flex-shrink: 0

  .imgicon
    font-size: 9px
    padding-top: 2px

  .label-text
<<<<<<< HEAD
    @include mixins.h8
    color: #F0ECEC
    @include mixins.semi-bold
=======
    color: #F0ECEC
>>>>>>> develop
    line-height: normal
    @include mixins.h8
    @include mixins.semi-bold

  &:has(input:checked) .checkmark
    background: linear-gradient(180deg, #B030FF -77.4%, #2B0062 195.58%)
.filter-header
  display: flex
  flex-direction: row
  justify-content: center
  align-items: center
  font-family: Satoshi
  font-weight: 700
  font-size: 18px
  text-align: center
  margin-bottom: 30px
  &_close
<<<<<<< HEAD
    @include mixins.p
=======
>>>>>>> develop
    position: absolute
    left: 24px
    top: 28px
    @include mixins.p



.filter-body
  display: flex
  flex-direction: column
  height: 100%
  overflow: hidden
  max-height: 70vh
  &__title
    color: #F0ECEC
<<<<<<< HEAD
    @include mixins.h7
    @include mixins.semi-bold
=======
>>>>>>> develop
    line-height: normal
    @include mixins.h7
    @include mixins.semi-bold


.filter-scrollable
  flex: 1
  overflow-y: auto
  //padding: 0 24px
  display: flex
  flex-direction: column
  gap: 16px
  scrollbar-width: none
  &::-webkit-scrollbar
    display: none

.grid
  display: grid
  grid-template-columns: repeat(2, 1fr)
  gap: 12px

.filter-actions
  padding: 16px 24px
  border-top: 1px solid rgba(255, 255, 255, 0.05)
  display: flex
  flex-direction: column
  gap: 12px
.clear-filter
  background: none
  border: none
  color: #4285f4
  text-align: center
  cursor: pointer
  font-weight: bold


.checkbox-wrapper
  display: flex
  align-items: center
  gap: 8px
  color: white
  cursor: pointer
</style>
