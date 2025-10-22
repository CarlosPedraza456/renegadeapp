<template>
	<div :key="item" v-for="(item, index) in listproviders">
		<BaseCard class="item-blueCard" :is-loading="!item.title" @click="$emit('select', item)">
			<div class="item" v-if="item.title">
				<div class="item__left">
					<img class="item__left__icon" v-if="item.icon" :src="item.icon" />
					<div class="item__left__text">
						<span class="extra-bold h7">{{ item.title }}</span>
						<span class="h8 semi-bold">Up to €{{ item.amount }} in RNG per benefit monthly</span>
					</div>
				</div>
				<div class="item-funtions">
					<img
						v-if="item.quantity >= 1"
						class="item__right__icon"
						@click.stop="decreaseAmount(index)"
						:src="resolveImageUrl('minus-icon.svg')" />
					<span v-if="item.quantity >= 1">{{ item.quantity }}</span>
					<img class="item__right__icon" @click.stop="increaseAmount(index)" :src="resolveImageUrl('plus-icon.svg')" />
				</div>
			</div>
		</BaseCard>
	</div>
</template>

<script setup lang="ts">
import { PropType, ref, watch } from 'vue'
import { resolveImageUrl } from '@/composables/imageUtils'
import BaseCard from '@/components/cards/BaseCard.vue'
const emit = defineEmits(['updateQuantity'])
const prop = defineProps({
	providers: {
		required: true,
		type: Array as PropType<
			{
				title: string
				icon: string
				amount: number
				quantity: number
				description: string
			}[]
		>,
	},
})
const listproviders = ref(prop.providers)
watch(
	() => prop.providers,
	(newProviders) => {
		listproviders.value = [...newProviders]
	},
	{ immediate: true, deep: true }
)
function increaseAmount(index: number) {
	const item = listproviders.value[index]

	item.quantity++
	emit('updateQuantity', { id: item.providerId, quantity: item.quantity })
}

function decreaseAmount(index: number) {
	const item = listproviders.value[index]
	if (item.quantity > 0) {
		item.quantity--
		emit('updateQuantity', { id: item.providerId, quantity: item.quantity })
	}
}
</script>

<style lang="sass" scoped>


.item
	display: flex
	justify-content: space-between
	align-items: center
	height: 32px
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
		gap: 10px
		&__text
			display: flex
			flex-direction: column
			justify-content: center
			gap: 1px

		&__icon
			width: 50px
			height: 48px
</style>
