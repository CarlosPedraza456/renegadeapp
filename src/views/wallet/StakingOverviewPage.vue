<template>
	<mobile-adapter-layout>
		<template #header>
			<rng-header can-go-back>
				<template v-slot:left>
					<div>
						<span class="p extra-bold">{{ $t('staking.stakingInfo') }}</span>
					</div>
				</template>
			</rng-header>
		</template>

		<main class="staking-overview">
			<vue-showdown :markdown="stakingInfoMD?.replace(/\\n/g, '\n')" class="staking-overview__text"></vue-showdown>

			<primary-button @click="acceptAndContinue">{{ $t('commons.understandAndContinue') }}</primary-button>
		</main>
	</mobile-adapter-layout>
</template>

<script lang="ts" setup>
import MobileAdapterLayout from '@/layouts/MobileAdapterLayout.vue'
import { VueShowdown } from 'vue-showdown'
import RngHeader from '@/components/RngHeader.vue'
import PrimaryButton from '@/components/buttons/PrimaryButton.vue'
import { useStorage } from '@vueuse/core'
import { useIonRouter } from '@ionic/vue'
import { useDestinationRoutesStore } from '@/stores/destinationRoutes.store'
import { useLDFlag } from 'launchdarkly-vue-client-sdk'

const router = useIonRouter()

const destinationRoutesStore = useDestinationRoutesStore()

const stakingInfoAgreement = useStorage('stakingInfoAgreement', false)

const stakingInfoMD = useLDFlag('stakingInfo')

function acceptAndContinue() {
	stakingInfoAgreement.value = true
	router.replace({ name: destinationRoutesStore.stakeFaqReturn })
}
</script>

<style lang="sass">
@use "/src/sass/abstracts/mixins" as mixins
@use "/src/sass/abstracts/variables" as variables
@use "/src/assets/fonts/icons/icomoon" as icomoon

.staking-overview
	display: grid
	grid-template-rows: 1fr auto
	gap: 16px
	min-height: calc(100dvh - var(--header-height))
	padding: var(--screen-padding)


	&__text
		display: flex
		flex-direction: column
		gap: 24px

		& div[markdown]
			display: flex
			flex-direction: column
			gap: 8px

			& > ul
				display: flex
				flex-direction: column
				gap: 15px

				& > li
<<<<<<< HEAD
					@include mixins.flex-center
					justify-content: flex-start
=======
					justify-content: flex-start
					@include mixins.flex-center
>>>>>>> develop
					@include mixins.h8(!important)
					@include mixins.semi-bold

					&::before
						content: icomoon.$icon-success
						font-family: 'icomoon', serif !important
						padding-right: 8px
						font-size: 18px !important
						color: variables.$success


			& > h3
				@include mixins.p(!important)
				@include mixins.semi-bold()

			& > p
<<<<<<< HEAD
				@include mixins.h8(!important)
=======
>>>>>>> develop
				line-height: 16.2px
				@include mixins.h8(!important)
</style>
