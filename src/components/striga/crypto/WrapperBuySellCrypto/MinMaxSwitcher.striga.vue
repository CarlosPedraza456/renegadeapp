<template>
	<div class="switcher">
		<div class="switcher-background" :style="activeStyle"></div>
		<button
			:class="{ active: selectedMin }"
			@click="choseOptions('MIN')"
		>
			{{ $t('wrapperSellAndBuyCrypto.minMaxSwitcher.min') }}
		</button>
		<button

			:class="{ active: selectedMax }"
			@click="choseOptions('MAX')"
		>
			{{ $t('wrapperSellAndBuyCrypto.minMaxSwitcher.max') }}
		</button>
	</div>
</template>

<script  setup lang="ts">
import { computed } from 'vue'


const options = [
	'MIN', 'MAX'
]

interface IProps {
	selectedMin?: boolean
	selectedMax?: boolean
}

interface IEmits {
	(e: 'min'): void;
	(e: 'max'): void;
}

const props = withDefaults(defineProps<IProps>(), {
	selectedMax: false,
	selectedMin: false
})

const emits = defineEmits<IEmits>()


const activeStyle = computed(() => {
	let index = -1

	if(props.selectedMax)
		index=1
	if(props.selectedMin)
		index=0

	if(index<0)
		return 


	const width = 100 / options.length
	return {
		width: `${width}%`,
		left: `${index * width}%`,
	}
})

const choseOptions = (option: string) => {
	if(option ==='MIN') 
		emits('min')

	if(option ==='MAX')
		emits('max')
	
}

</script>

<style scoped lang="sass">
.switcher 
	display: flex
	position: relative
	background-color: rgba(0, 133, 255, 0.17)
	border-radius: 20px
	padding: 2px

	.switcher-background 
		position: absolute
		top: 0
		bottom: 0
		left: 0
		background: var(--card-background, rgba(0, 133, 255, 0.17))
		border-radius: 18px
		transition: all 0.3s ease
		z-index: 0
	

	button
		width: 77px
		height: 32px
		position: relative
		flex: 1
		border: none
		background: none
		cursor: pointer
		border-radius: 18px
		z-index: 1
		transition: color 0.3s
		color: rgba(249, 249, 249, 0.35)
		font-family: Satoshi, sans-serif !important
		font-size: 12px !important
		font-style: normal !important
		font-weight: 700 !important
		line-height: 160% !important

		&.active
			color: var(--White-less-white, var(--new-white-less-white, #F0ECEC))

</style>