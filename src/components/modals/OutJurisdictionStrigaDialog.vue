<template>
	<base-dialog :is-modal-opened="isOpenWarningOutJurisdictionStriga" @close-modal="close()">
		<div class="out-jurisdiction">
			<img class="out-jurisdiction__icon" :src="resolveImageUrl('ip-error.svg')" />

			<p class="out-jurisdiction__title">{{ $t('outJurisdictionStriga.title') }}</p>

			<p class="out-jurisdiction__description">
				{{ $t('outJurisdictionStriga.description') }}
			</p>

			<primary-button class="out-jurisdiction__button" @click="close">
				{{ $t('outJurisdictionStriga.button') }}
			</primary-button>

			<p class="out-jurisdiction__understood" @click="close">
				{{ $t('outJurisdictionStriga.understood') }}
			</p>
		</div>
	</base-dialog>
</template>
<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { StrigaGateway } from '@/api/striga'
import BaseDialog from '@/components/modals/BaseDialog.vue'
import { resolveImageUrl } from '@/composables/imageUtils'
import PrimaryButton from '@/components/buttons/PrimaryButton.vue'
import moment from 'moment'
import { useLocalStorage } from '@vueuse/core'

const previouslyWasOpened = useLocalStorage<string | null>('outJurisdictionStriga', null)

const isOpenWarningOutJurisdictionStriga = ref<boolean>(false)

const checkAccessByIP = async () => {
	if (previouslyWasOpened.value) if (Math.abs(moment(previouslyWasOpened.value).diff(moment(), 'days')) <= 5) return

	const { hasAccess } = await StrigaGateway.checkAccess()
	isOpenWarningOutJurisdictionStriga.value = !hasAccess
}

const close = () => {
	isOpenWarningOutJurisdictionStriga.value = false

	previouslyWasOpened.value = moment().toISOString()
}

onMounted(async () => {
	await checkAccessByIP()
})
</script>

<style scoped lang="sass">
<<<<<<< HEAD
@use "src/sass/abstracts/mixins" as mixins
@use "src/sass/abstracts/variables" as variables
=======
@use "/src/sass/abstracts/mixins" as mixins
@use "/src/sass/abstracts/variables" as variables
>>>>>>> develop

.out-jurisdiction
	display: flex
	flex-direction: column
	align-items: center

	&__icon
		width: 68px
		height: 67.999px

	&__title
		margin-top: 16px
		margin-bottom: 16px
		text-align: center
		@include mixins.p
		@include mixins.extra-bold

	&__description
		margin-bottom: 24px
		text-align: center
<<<<<<< HEAD
		@include mixins.h7
		@include mixins.semi-bold
=======
>>>>>>> develop
		line-height: normal
		@include mixins.h7
		@include mixins.semi-bold

	&__understood
		text-align: center
		@include mixins.h7
		@include mixins.extra-bold

	&__button
		width: 224px
		margin-bottom: 24px
</style>
