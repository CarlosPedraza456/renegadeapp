<template>
	<section class="card-status">
		<div class="card-status__indicator" :class="statusClass"></div>
		<div v-if="status === CardStatus.ACTIVE || issuerCardStatus === 'Active'" class="card-status__text h8 extra-bold">
			{{ $t(`cardStatus.${CardStatus.ACTIVE}`) }}
		</div>
		<div
			v-else-if="status === CardStatus.BLOCKED && blockType === CardBlockType.BLOCKEDBYCLIENT"
			class="card-status__text h8 extra-bold">
			{{ $t(`cardStatus.FROZEN`) }}
		</div>
		<div v-else-if="status === CardStatus.CLOSED" class="card-status__text h8 extra-bold">
			{{ $t(`cardStatus.BLOCKED`) }}
		</div>
		<div v-else-if="status === CardStatus.BLOCKED && blockType === CardBlockType.LOST" class="card-status__text h8 extra-bold">
			{{ $t(`cardStatus.FRAUD`) }}
		</div>
		<div v-else class="card-status__text h8 extra-bold">{{ $t(`cardStatus.${status}`) }}</div>
	</section>
</template>

<script setup lang="ts">
// todo: review card status
import { CardStatus } from '@/models/commons/cards/CardStatus.enum'
import { CardBlockType } from '@/models/commons/cards/CardBlockType.enum'
import { computed } from 'vue'

const props = defineProps({
	status: {
		required: false,
		type: Object as () => CardStatus,
	},
	blockType: {
		required: false,
		type: Object as () => CardBlockType,
	},
	issuerCardStatus: {
		required: false,
		type: String,
	},
})

const activeStatuses = [CardStatus.ACTIVE]
const warningStatuses = [CardStatus.CREATED, CardStatus.DISPATCHED]

const statusClass = computed(() => {
	switch (true) {
		case activeStatuses.includes(props.status):
			return 'green'
		case warningStatuses.includes(props.status):
			return 'warning'
		case props.status === CardStatus.BLOCKED && props.blockType === CardBlockType.BLOCKEDBYCLIENT:
			return 'primary'
		default:
			return 'red'
	}
})
</script>

<script lang="ts">
export default {
	name: 'card-status',
}
</script>
<style scoped lang="sass">
@use "/src/sass/abstracts/mixins" as mixins
@use "/src/sass/abstracts/variables" as variables

.card-status
<<<<<<< HEAD
	@include mixins.flex-center
	@include mixins.h8
=======
>>>>>>> develop
	line-height: 160%
	display: inline-flex
	gap: 8px
	@include mixins.flex-center
	@include mixins.h8

	&__text
		color: white

	&__indicator
		width: 6px
		height: 6px
		border-radius: 100%

		&.green
			background: variables.$success

		&.primary
			background: #0085FF

		&.red
			background: variables.$error

		&.warning
			background: variables.$warning
</style>
