<template>
	<switcher-tab ref="switcherEl" @update:tab="handleSwitch" :is-loading="isLoading" :tabs="tabsSwitcher" :activeTab="activeTab">
	</switcher-tab>
</template>

<script lang="ts" setup>
import { ref, watch } from 'vue'
import SwitcherTab from '@/components/general/switcher.vue'
import { CardType } from '@/models/commons/cards/CardType.enum'

interface IProps {
	isLoading?: boolean
}

const switcherEl = ref<Element | null>(null)

withDefaults(defineProps<IProps>(), {
	isLoading: false,
})

const emit = defineEmits(['select:tab'])

const tabsSwitcher = [
	{
		name: CardType.VIRTUAL,
		title: 'Virtual',
	},
	{
		name: CardType.PHYSICAL,
		title: 'Physical',
	},
]

const activeTab = ref('VIRTUAL')

function handleSwitch(name: string) {
	activeTab.value = name
}

watch(
	() => activeTab.value,
	(newValue) => {
		if (newValue) emit('select:tab', newValue)
	},
	{ immediate: true }
)

defineExpose({
	handleSwitch,
})
</script>

<style lang="sass" scoped>
<<<<<<< HEAD
@use "src/sass/abstracts/mixins" as mixins
@use "src/sass/abstracts/variables" as variables
=======
@use "/src/sass/abstracts/mixins" as mixins
@use "/src/sass/abstracts/variables" as variables
>>>>>>> develop
</style>
