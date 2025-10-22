<template>
	<div class="network-selector" @click="changeChain()">
		<div v-if="blockchainStore.isSwitchingChain" class="network-selector__icon placeholder"></div>
		<div class="network-selector__chain-container">
			<div class="network-selector__chain-container--image-container">
				<img
					v-if="chain?.id && !blockchainStore.isSwitchingChain"
					:alt="chain.name"
					:src="blockchainStore.getIconById(chain.id)"
					class="network-selector__icon" />
			</div>
			<span :class="{ placeholder: blockchainStore.isSwitchingChain }" class="network-selector__chain-container--text bold">
				<template v-if="!blockchainStore.isSwitchingChain">{{ chain?.name }}</template>
			</span>
		</div>
		<span v-if="!blockchainStore.isSwitchingChain" class="network-selector__dropdown icon-dropdown"></span>
	</div>
</template>

<script lang="ts" setup>
import { useAccount } from '@wagmi/vue'
import { useBlockchainsStore } from '@/stores/blockchains.store'
import { useIonRouter } from '@ionic/vue'
import { useDestinationRoutesStore } from '@/stores/destinationRoutes.store'

const blockchainStore = useBlockchainsStore()
const router = useIonRouter()
const { chain } = useAccount()
const destinationRoutesStore = useDestinationRoutesStore()

function changeChain() {
	if (blockchainStore.isSwitchingChain) return
	destinationRoutesStore.selectNetwork = window.location.pathname
	router.push('/tabs/vault/network/select')
}
</script>

<style lang="sass" scoped>
@use "/src/sass/abstracts/mixins" as mixins
@use "/src/sass/abstracts/variables" as variables

.network-selector
<<<<<<< HEAD
    @include mixins.flex-center
=======
>>>>>>> develop
    justify-content: space-between
    @include mixins.flex-center

    &__title
        color: variables.$grey-4

    &__chain-container
<<<<<<< HEAD
        @include mixins.flex-center
=======
>>>>>>> develop
        gap: 8px
        @include mixins.flex-center

        &--image-container
            border-radius: 50%
            width: 26px
            height: 26px
<<<<<<< HEAD
            @include mixins.flex-center
=======
>>>>>>> develop
            background-color: #0085FF2B
            @include mixins.flex-center

        &--text
            @include mixins.h7

    &__icon
        height: 18px

        &.placeholder
            width: 15px
            border-radius: 100%

    &__dropdown
        font-size: 8px

@include mixins.medium-huge

    .network-selector

        &__chain-container

            &--text
                @include mixins.h6

        &__dropdown
            font-size: 17px

        &__icon
            height: 18px
</style>
