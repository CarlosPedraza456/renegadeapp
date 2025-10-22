<template>
	<base-modal :is-modal-opened="isModalOpened" @close-modal="closeModal">
		<div
			class="modal__container"
			:class="{
				modal__container__download:
					currentStep === StepOnModal.DOWNLOAD_AND_INSTALL_THE_GOOGLE_AUTH_APP || StepOnModal.SECRET_CODE || StepOnModal.FINISH,
				modal__container__enableGoogleAuth: currentStep === StepOnModal.ENABLE_GOOGLE_AUTH,
			}">
			<div class="modal__wrapper">
				<Smooth>
					<component
						:is="step[currentStep]"
						:key="currentStep"
						:currentStepNumber="currentStepNumber"
						@downloaded="onDownloaded"
						@secretCode="onSecretCode"
						@secretCodeBack="onSecretCodeBack"
						@enableGoogleAuth="onEnableGoogleAuth"
						@enableGoogleAuthBack="onEnableGoogleAuthBack"
						@goBackHome="onGoBackHome" />
				</Smooth>
			</div>
		</div>
	</base-modal>
</template>
<script setup lang="ts">
import BaseModal from '@/components/modals/BaseModal.vue'
import Smooth from '@/components/general/Smooth.vue'
import { useIonRouter } from '@ionic/vue'
import { computed, ref } from 'vue'
import DownloadAndInstallTheGoogleAuthAppStep from '@/views/sercurityAndPayments/EnableGoogleAuth/DownloadAndInstallTheGoogleAuthAppStep.vue'
import SecretCodeStep from '@/views/sercurityAndPayments/EnableGoogleAuth/SecretCodeStep.vue'
import EnableOrDisableGoogleAuthStep from '@/views/sercurityAndPayments/CommonSteps/EnableOrDisableGoogleAuthStep.vue'
import FinishStep from '@/views/sercurityAndPayments/EnableGoogleAuth/FinishStep.vue'
import { useUserStore } from '@/stores/user.store'

enum StepOnModal {
	DOWNLOAD_AND_INSTALL_THE_GOOGLE_AUTH_APP = 'download-and-install-the-google-auth-app',
	SECRET_CODE = 'secret-code',
	ENABLE_GOOGLE_AUTH = 'enable-google-auth',
	FINISH = 'finish',
}

interface IProps {
	isModalOpened: boolean
}

withDefaults(defineProps<IProps>(), {})

const userStore = useUserStore()

const emit = defineEmits(['closeModal'])

const router = useIonRouter()

const currentStep = ref<StepOnModal>(StepOnModal.DOWNLOAD_AND_INSTALL_THE_GOOGLE_AUTH_APP)

const currentStepNumber = computed(() => {
	if (currentStep.value === StepOnModal.DOWNLOAD_AND_INSTALL_THE_GOOGLE_AUTH_APP) return 0
	else if (currentStep.value === StepOnModal.SECRET_CODE) return 1
	else if (currentStep.value === StepOnModal.ENABLE_GOOGLE_AUTH) return 2
	else return 2
})

const step: Record<StepOnModal, any> = {
	[StepOnModal.DOWNLOAD_AND_INSTALL_THE_GOOGLE_AUTH_APP]: DownloadAndInstallTheGoogleAuthAppStep,
	[StepOnModal.SECRET_CODE]: SecretCodeStep,
	[StepOnModal.ENABLE_GOOGLE_AUTH]: EnableOrDisableGoogleAuthStep,
	[StepOnModal.FINISH]: FinishStep,
}

const closeModal = () => {
	emit('closeModal')

	currentStep.value = StepOnModal.DOWNLOAD_AND_INSTALL_THE_GOOGLE_AUTH_APP
}

const onDownloaded = () => {
	currentStep.value = StepOnModal.SECRET_CODE
}

const onSecretCode = () => {
	currentStep.value = StepOnModal.ENABLE_GOOGLE_AUTH
}

const onSecretCodeBack = () => {
	currentStep.value = StepOnModal.DOWNLOAD_AND_INSTALL_THE_GOOGLE_AUTH_APP
}

const onEnableGoogleAuth = () => {
	currentStep.value = StepOnModal.FINISH
}

const onEnableGoogleAuthBack = () => {
	currentStep.value = StepOnModal.SECRET_CODE
}

const onGoBackHome = async () => {
	emit('closeModal')

	router.push('/tabs/home')

	currentStep.value = StepOnModal.DOWNLOAD_AND_INSTALL_THE_GOOGLE_AUTH_APP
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
