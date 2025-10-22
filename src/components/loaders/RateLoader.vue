<template>
	<div class="loader">
		<div class="circle circle1" :class="{ 'hide-part': !state[0] }"></div>
		<div class="circle circle2" :class="{ 'hide-part': !state[1] }"></div>
		<div class="circle circle3" :class="{ 'hide-part': !state[2] }"></div>
		<div class="circle circle4" :class="{ 'hide-part': !state[3] }"></div>
	</div>
</template>
<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue'

const TIMEOUT = 750

const state = ref<[boolean, boolean, boolean, boolean]>([true, true, true, true])

const timeOutId = ref<NodeJS.Timeout | null>(null)

const part0 = () => {
	state.value = [true, true, true, true]

	timeOutId.value = setTimeout(() => {
		part1()
	}, TIMEOUT)
}

const part1 = () => {
	state.value = [true, true, true, false]

	timeOutId.value = setTimeout(() => {
		part2()
	}, TIMEOUT)
}

const part2 = () => {
	state.value = [true, true, false, false]

	timeOutId.value = setTimeout(() => {
		part3()
	}, TIMEOUT)
}

const part3 = () => {
	state.value = [true, false, false, false]

	timeOutId.value = setTimeout(() => {
		part4()
	}, TIMEOUT)
}

const part4 = () => {
	state.value = [false, false, false, false]

	timeOutId.value = setTimeout(() => {
		part5()
	}, TIMEOUT)
}

const part5 = () => {
	state.value = [true, true, true, true]

	timeOutId.value = setTimeout(() => {
		part6()
	}, TIMEOUT)
}

const part6 = () => {
	state.value = [false, true, true, true]

	timeOutId.value = setTimeout(() => {
		part7()
	}, TIMEOUT)
}

const part7 = () => {
	state.value = [false, false, true, true]

	timeOutId.value = setTimeout(() => {
		part8()
	}, TIMEOUT)
}

const part8 = () => {
	state.value = [false, false, false, true]

	timeOutId.value = setTimeout(() => {
		part9()
	}, TIMEOUT)
}

const part9 = () => {
	state.value = [false, false, false, false]

	timeOutId.value = setTimeout(() => {
		part0()
	}, TIMEOUT)
}

onUnmounted(() => {
	if (timeOutId.value) clearTimeout(timeOutId.value)
})

onMounted(() => {
	part0()
})
</script>
<style scoped lang="css">
.loader {
	position: relative;
	width: 10px;
	height: 10px;
}

.circle {
	position: absolute;
	width: 10px;
	height: 10px;
	border-radius: 50%;
	background: conic-gradient(#fc9f33 0% 25%, transparent 25% 100%);
	transition: opacity 0.5s ease;
}

.circle1 {
	transform: rotate(0deg);
}

.circle2 {
	transform: rotate(90deg);
}

.circle3 {
	transform: rotate(180deg);
}

.circle4 {
	transform: rotate(270deg);
}

.hide-part {
	opacity: 0;
}
</style>
