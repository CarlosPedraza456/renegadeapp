<template>
	<div class="onboard-wrapper-container">
		<span class="onboard-wrapper-container__top__content__skip" @click="emits('skip')">Skip</span>

		<div ref="myComponent" class="onboard-wrapper-container__top__content">
			<img
				:style="component1Style"
				class="onboard-wrapper-container__top__content__ellipsis__left"
				src="../../assets/images/small-vaporwave-decorator.svg" />
			<img
				:style="component2Style"
				class="onboard-wrapper-container__top__content--ellipsis__right"
				src="../../assets/images/small-vaporwave-decorator.svg" />

			<Carousel
				breakpoint-mode="carousel"
				:mouse-drag="true"
				dir="ltr"
				:gap="9"
				ref="carouselRef"
				:touch-drag="{
					threshold: 0.01,
				}"
				:style="{
					height: `${height}px`,
				}"
				v-model="currentSlide"
				:items-to-show="1">
				<Slide v-for="(StepComponent, index) in steps" :key="index">
					<component :is="StepComponent" />
				</Slide>
			</Carousel>
		</div>

		<div class="onboard-wrapper-container__bottom">
			<div class="onboard-wrapper-container__bottom__chips">
				<div
					v-for="n in steps.length"
					:key="n"
					class="onboard-wrapper-container__bottom__chips__item"
					:class="{
						'onboard-wrapper-container__bottom__chips__item__active': n === currentSlide + 1,
					}"></div>
			</div>

			<div class="onboard-wrapper-container__bottom__next_btn" @click="next">
				<span class="icon-arrow-next card__button__icon"></span>
			</div>
		</div>
	</div>
</template>

<script setup lang="ts">
import 'vue3-carousel/carousel.css'

import { Carousel, Slide } from 'vue3-carousel'
import { ref, reactive, onMounted, onBeforeUnmount, nextTick } from 'vue'

const carouselRef = ref()
const currentSlide = ref(0)

const component1Style = reactive({
	position: 'absolute',
	top: '0px',
	left: '2.5px',
})

const component2Style = reactive({
	position: 'absolute',
	top: '0px',
	right: '2.5px',
})

const myComponent = ref<HTMLDivElement | null>(null)
const height = ref<number>(0)

interface IProps {
	steps: any[]
}

interface IEmits {
	(name: 'skip'): void
	(name: 'last'): void
}

const props = withDefaults(defineProps<IProps>(), {})
const emits = defineEmits<IEmits>()

const next = () => {
	if (currentSlide.value + 1 !== props.steps.length) carouselRef.value.next()
	else emits('last')
}

const updateHeight = async () => {
	await nextTick(() => {
		if (myComponent.value) height.value = myComponent.value?.offsetHeight
	})
}

const setElipcPostion = () => {
	updateHeight()

	const resizeObserver = new ResizeObserver(updateHeight)
	if (!myComponent.value) return
	resizeObserver.observe(myComponent.value)

	onBeforeUnmount(() => {
		resizeObserver.disconnect()
	})

	setTimeout(() => {
		const [topComponent] = document.getElementsByClassName('wrapper__top')

		if (!topComponent) return

		const rect = topComponent.getBoundingClientRect()

		const topLeft = {
			x: rect.left,
			y: rect.top,
		}

		const bottomRight = {
			x: rect.right,
			y: rect.bottom,
		}

		component1Style.top = `${topLeft.y - 15}px`
		// component1Style.left = `${topLeft.x - 70}px`

		component2Style.top = `${bottomRight.y - 50}px`
		// component2Style.right = `${topLeft.x - 70}px`
	}, 0)
}

onMounted(async () => {
	setElipcPostion()
})
</script>

<style scoped lang="sass">
@use "/src/sass/abstracts/mixins" as mixins
@use "/src/sass/abstracts/variables" as variables

.onboard-wrapper-container
	display: flex
	width: 100%
	flex-direction: column
	justify-content: space-between
	min-height: 100dvh


	&__bottom
		display: flex
		padding: 0 32px 32px 32px
		align-items: center
		justify-content: space-between
		margin-bottom: 25px

		&__next_btn
			width: 56px
			height: 56px
			background: linear-gradient(180deg, #B030FF -77.4%, #2B0062 195.58%)
			border-radius: 8999px
			display: flex
			justify-content: center
			align-items: center

		&__chips
			display: flex
			align-items: center
			justify-content: center
			gap: 8px

			&__item
				height: 8px
				width: 8px
				border-radius: 8999px
				background-color: rgb(106,96,134)

				&__active
					background-color: #FC9F33



	&__top
		&__content
			width: 100%
			height: 100%
			flex: 1

			&__skip
				color: #FC9F33
<<<<<<< HEAD
				@include mixins.h7
				@include mixins.semi-bold
=======
>>>>>>> develop
				text-align: end
				padding: 32px 32px 0 32px
				@include mixins.h7
				@include mixins.semi-bold

			&__ellipsis__left
				position: absolute
				rotate: -57deg


			&--ellipsis__right
				position: absolute
				rotate: 128deg


@media (min-height: 750px)
	.onboard-wrapper-container
		&__bottom
			margin-bottom: 65px
</style>
