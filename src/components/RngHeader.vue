<template>
	<header class="header">
		<section class="header__safe-area"></section>
		<section class="header__wrapper">
			<div class="header__wrapper--left">
				<slot name="back">
					<back-button v-if="canGoBack" />
				</slot>

				<slot name="left"></slot>
				<div class="beta-chip h8 semi-bold" v-if="beta || isBetaFlag">Beta</div>
			</div>

			<slot name="right"></slot>
			<slot name="default"></slot>
		</section>
	</header>
</template>

<script lang="ts" setup>
import BackButton from '@/components/buttons/BackButton.vue'
import { useLDFlag } from 'launchdarkly-vue-client-sdk'

const isBetaFlag = useLDFlag('isBeta', false)

defineProps({
	canGoBack: {
		default: false,
		type: Boolean,
	},
	beta: {
		default: false,
		type: Boolean,
	},
})
</script>

<script lang="ts">
export default {
	name: 'rng-header',
}
</script>

<style lang="sass" scoped>
<<<<<<< HEAD
@use "src/sass/abstracts/mixins" as mixins
@use "src/sass/abstracts/variables" as variables

.header
    @include mixins.flex-center
=======
@use "/src/sass/abstracts/mixins" as mixins
@use "/src/sass/abstracts/variables" as variables

.header
>>>>>>> develop
    flex-direction: column
    position: sticky
    top: 0
    min-height: 80px
    z-index: 9999
    padding: 24px
    backdrop-filter: blur(12px)
    -webkit-backdrop-filter: blur(12px)
    -webkit-overflow-scrolling: auto
    transform: translate3d(0,0,0)
<<<<<<< HEAD
=======
    @include mixins.flex-center
>>>>>>> develop

    &__safe-area
        height: var(--safe-area-inset-top)

    &__wrapper
        display: flex
        width: 100%
        justify-content: space-between
        align-items: center
        gap: 8px

        &--left
            display: flex
            justify-content: center
            align-items: center
            gap: 16px

.beta-chip
    padding: 4px 8px
    border: 1px solid variables.$grey-4
    border-radius: 4px
    margin-left: -8px

@include mixins.medium-huge
    .header
        padding: 0 var(--screen-sides-padding)
</style>