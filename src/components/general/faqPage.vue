<template>
	<div class="faq">
		<div v-for="(item, index) in fqa" :key="index" class="faq-item">
			<div class="faq-question" @click="toggleItem(index)">
				<span>{{ item.question }}</span>
				<span class="icon-arrow-next faq-item__dropdown-icon" :class="{ active: item.isOpen }"></span>
			</div>
			<div class="faq-answer" @click="toggleItem(index)" :class="{ collapsed: !item.isOpen }">
				<div class="faq-answer_text">
					{{ item.answer }}
				</div>
			</div>
		</div>
	</div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
const props = defineProps({
	faqItems: {
		required: true,
		type: Array,
	},
})
const fqa = ref(props.faqItems.map((item) => ({ ...item, isOpen: false })))

function toggleItem(index: number) {
	fqa.value[index].isOpen = !fqa.value[index].isOpen
}
</script>

<style scoped lang="sass">
.icon
  color: rgba(140, 145, 150, 1)
  rotate: 45deg

.faq
  width: 100%
  margin: auto
  font-family: Arial, sans-serif
  color: #fff

.faq-item
  margin-bottom: 16px
  overflow: hidden
  border-radius: 8px
  border: 1px solid rgba(183, 159, 250, 0.28)

  &__dropdown-icon
    color: rgba(140, 145, 150, 1)
    rotate: 90deg
    transition: rotate 0.25s ease-in-out
    font-size: 10px

    &.active
      rotate: -90deg
.faq-question
  display: flex
  justify-content: space-between
  align-items: center
  padding: 15px
  cursor: pointer
  background-color: rgba(0, 133, 255, 0.17)
  width: 100%
  font-size: 14px
  font-weight: 500
  line-height: 16.8px
  text-align: left

  &.open
    background-color: rgba(0, 133, 255, 0.17)
    width: 100%

.faq-answer
  background-color: rgba(0, 133, 255, 0.17)
  max-height: 600px
  overflow: auto
  opacity: 1
  transition: max-height 0.25s ease-in-out, opacity 0.25s ease-in-out
  &_text
    padding: 16px
    font-family: Satoshi
    font-size: 12px
    font-weight: 400
    line-height: 16.8px
    text-align: left
    color: rgba(240, 236, 236, 1)
  &.collapsed
    max-height: 0
    opacity: 0
</style>
