<template>
	<BaseDialog :is-modal-opened="isModalOpened" @close-modal="closeModal">
		<div>
			<div class="header">
				<span class="title">{{ title }}</span>
				<span class="time">1m</span>
			</div>
		</div>

		<div>
			<ul class="steps">
				<li v-for="(text, index) in steps" :key="index" :class="getStepClass(index + 1)">
					<div class="icon">
						<div class="circle">
							<template v-if="step > index + 1"><span class="imgicon icon-simple-check"></span></template>
							<template v-else-if="step === index + 1">
								<div class="spinner-dots"></div>
							</template>
						</div>
					</div>
					<span class="text">{{ text }}</span>
				</li>
			</ul>
		</div>
	</BaseDialog>
</template>

<script setup lang="ts">
import BaseDialog from '@/components/modals/BaseDialog.vue'

interface IProps {
	isModalOpened: boolean
	step: number

	steps?: string[]

	title?: string
}

const prop = withDefaults(defineProps<IProps>(), {
	title: 'Retrieving your benefits',
	steps: () => [
		'Obtaining information on your benefits',
		'Matching your benefits and transactions',
		'Benefits Matched',
		'Retrieving benefits',
	],
})

const emit = defineEmits(['closeModal'])

function getStepClass(index: number) {
	if (prop.step === index) return 'step active'
	if (prop.step > index) return 'step completed'
	return 'step'
}

function closeModal() {
	emit('closeModal')
}
</script>

<style scoped lang="sass">
<<<<<<< HEAD
@use "../../sass/abstracts/variables" as variables
@use "../../sass/abstracts/mixins" as mixins

=======
@use "/src/sass/abstracts/mixins" as mixins
@use "/src/sass/abstracts/variables" as variables
>>>>>>> develop


.header
	display: flex
	justify-content: space-between
	align-items: center
	width: 100%
	padding: 0 16px

.title
	color: #F0ECEC
<<<<<<< HEAD
	@include mixins.h7
	@include mixins.extra-bold
=======
>>>>>>> develop
	line-height: normal
	@include mixins.h7
	@include mixins.extra-bold

.text
	color: #C9C9C9
<<<<<<< HEAD
	@include mixins.h8
	@include mixins.regular
=======
>>>>>>> develop
	line-height: normal
	@include mixins.h8
	@include mixins.regular

.time
	color: #F0ECEC
<<<<<<< HEAD
	@include mixins.h8
	@include mixins.extra-bold
=======
>>>>>>> develop
	line-height: normal
	@include mixins.h8
	@include mixins.extra-bold

.steps
	list-style: none
	display: flex
	flex-direction: column
	gap: 20px
	padding: 0 16px
	margin-top: 20px

.step
	display: flex
	align-items: center
	gap: 12px
	color: rgba(0, 133, 255, 0.17)

.step.completed,
.step.active
	color: white

.icon
	display: flex
	align-items: center
	justify-content: center
.imgicon
	font-size: 9px
	padding-top: 2px


.circle
	display: flex
	align-items: center
	justify-content: center
	width: 23px
	height: 23px
	border-radius: 50%
	background: rgba(0, 133, 255, 0.17)
	border: 1px solid rgba(183, 159, 250, 0.28)
	font-size: 14px

.spinner-dots
	min-width: 23px
	min-height: 23px
	border: 1px dashed rgba(183, 159, 250, 0.9)
	border-radius: 100%
	animation: spinDots 1s linear infinite

@keyframes spinDots
	0%
		transform: rotate(0deg)
	100%
		transform: rotate(75deg)
</style>
