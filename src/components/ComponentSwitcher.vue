<template>
	<section ref="switcherRef" class="component-switcher">
		<div
			v-for="(item, index) in data"
			:key="item.id"
			:ref="(el) => (elementRefs[index] = el)"
			class="component-switcher__element"
			@click="handleSwitch(elementRefs[index], item.id)">
			<h6 v-if="item.icon" :class="item.icon"></h6>
			<p class="h8 semi-bold">{{ item.name }}</p>
		</div>

		<div ref="activeIndicatorRef" class="component-switcher__active-indicator"></div>
	</section>
</template>

<script lang="ts" setup>
import { onMounted, ref } from 'vue'
import { useElementBounding } from '@vueuse/core'

const switcherRef = ref<HTMLElement | null>(null)
const activeIndicatorRef = ref<HTMLElement | null>(null)
const elementRefs = ref<HTMLElement[]>([])
const { x: switchOrigin, width: switchWidth } = useElementBounding(switcherRef)

defineProps({
	data: {
		required: true,
		type: Object as () => [
			{
				id: string
				name: string
				icon?: string
			},
		],
	},
	selected: {
		required: true,
		type: String,
	},
})

const emit = defineEmits(['update:selected'])

onMounted(() => {
	setTimeout(() => animateSwitch(elementRefs.value[0]), 0)
})

function animateSwitch(element: HTMLElement) {
	const { left: elementLeft, width: elementWidth } = element.getBoundingClientRect()
	const { left: switcherLeft, right: switcherRight } = switcherRef.value!.getBoundingClientRect()

	const leftPos = elementLeft - switcherLeft
	const rightPos = switcherRight - (elementLeft + elementWidth)

	activeIndicatorRef.value?.style.setProperty('--right-pos', `${rightPos}px`)
	activeIndicatorRef.value?.style.setProperty('--left-pos', `${leftPos}px`)
}

function handleSwitch(element: HTMLElement, id: string) {
	animateSwitch(element)
	emit('update:selected', id)
}
</script>

<style lang="sass" scoped>
@use "../sass/abstracts/mixins" as mixins
@use "../sass/abstracts/variables" as variables

.component-switcher
<<<<<<< HEAD
    @include mixins.flex-center
=======
>>>>>>> develop
    position: relative
    width: fit-content
    gap: 48px
    border-bottom: 1px solid rgba(217, 217, 217, 0.2)
<<<<<<< HEAD

    &__element
        @include mixins.flex-center
        gap: 8px
        padding: 13px 6px
=======
    @include mixins.flex-center

    &__element
        gap: 8px
        padding: 13px 6px
        @include mixins.flex-center
>>>>>>> develop

        &:first-child
            padding-right: 16px

        &:last-child
            padding-left: 16px

    &__active-indicator
        --animation-duration: 300ms
        --left-pos: 0
        --right-pos: 100%

        position: absolute
        height: 7px
        border-radius: 4px
        background: variables.$blue-link
        bottom: 0
        left: var(--left-pos)
        right: var(--right-pos)
        transition: left var(--animation-duration) ease-in-out, right var(--animation-duration) ease-in-out
<<<<<<< HEAD
</style>
=======
</style>
>>>>>>> develop
