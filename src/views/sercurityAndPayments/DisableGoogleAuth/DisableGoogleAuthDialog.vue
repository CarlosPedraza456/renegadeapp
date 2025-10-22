<template>
	<base-modal :is-modal-opened="isModalOpened" @close-modal="closeModal">
		<div
			class="modal__container"
			:class="{
				modal__container__download: StepOnModal.FINISH,
				modal__container__enableGoogleAuth: currentStep === StepOnModal.DISABLE_GOOGLE_AUTH,
			}">
			<div class="modal__wrapper">
				<Smooth>
					<component
						:is="step[currentStep]"
						:key="currentStep"
						:currentStepNumber="currentStepNumber"
						@enableGoogleAuth="onEnableGoogleAuth"
						@enableGoogleAuthBack="onEnableGoogleAuthBack"
						@goBackSettings="onGoBackSettings" />
				</Smooth>
			</div>
		</div>
	</base-modal>
</template>
<script setup lang="ts">
import BaseModal from '@/components/modals/BaseModal.vue'
import Smooth from '@/components/general/Smooth.vue'
import { useIonRouter } from '@ionic/vue'
import { ref } from 'vue'
import EnableOrDisableGoogleAuthStep from '@/views/sercurityAndPayments/CommonSteps/EnableOrDisableGoogleAuthStep.vue'
import FinishStep from '@/views/sercurityAndPayments/DisableGoogleAuth/FinishStep.vue'
import { useUserStore } from '@/stores/user.store'

enum StepOnModal {
	DISABLE_GOOGLE_AUTH = 'disable-google-auth',
	FINISH = 'finish',
}

interface IProps {
	isModalOpened: boolean
}

withDefaults(defineProps<IProps>(), {})

const userStore = useUserStore()

const emit = defineEmits(['closeModal'])

const router = useIonRouter()

const currentStep = ref<StepOnModal>(StepOnModal.DISABLE_GOOGLE_AUTH)

const step: Record<StepOnModal, any> = {
	[StepOnModal.DISABLE_GOOGLE_AUTH]: EnableOrDisableGoogleAuthStep,
	[StepOnModal.FINISH]: FinishStep,
}

const closeModal = () => {
	emit('closeModal')

	currentStep.value = StepOnModal.DISABLE_GOOGLE_AUTH
}

const onEnableGoogleAuth = () => {
	currentStep.value = StepOnModal.FINISH
}

const onEnableGoogleAuthBack = () => {
	closeModal()
}

const onGoBackSettings = async () => {
	emit('closeModal')
	router.push('/tabs/settings')

	currentStep.value = StepOnModal.DISABLE_GOOGLE_AUTH

	await userStore.fetchUser()
}
</script>

<style lang="sass" scoped>
@use "/src/sass/abstracts/mixins" as mixins
@use "/src/sass/abstracts/variables" as variables

.modal
	&__container
		position: relative
		width: 100%

		&__download
			height: 370px
		&__enableGoogleAuth
			height: 465px

	&__wrapper
		position: absolute
		z-index: 99999
		width: 100%
</style>
