import { defineStore, storeToRefs } from 'pinia'
import { computed, ref } from 'vue'
import { CreateStriga, KycStatusStiga, StepOnboardStriga } from '@/models/striga'
import { useStriga } from '@/stores/striga.store'
import { useUserStore } from '@/stores/user.store'
import { StrigaGateway } from '@/api/striga'

export const useStrigaOnboard = defineStore('striga-onboard', () => {
	const strigaStore = useStriga()
	const cardHolderStore = useUserStore()

	const { striga } = storeToRefs(strigaStore)

	const onboard = ref<CreateStriga>({
		lastName: '',
		firstName: '',
		phoneNumber: '',
		addressLine1: '',
		city: '',
		postalCode: '',
		email: '',
	})

	const currentStepEnterBasicDetails = ref<
		StepOnboardStriga.ENTER_INFO | StepOnboardStriga.ENTER_ADDRESS | StepOnboardStriga.TERMS_AND_CONDITIONS
	>(StepOnboardStriga.TERMS_AND_CONDITIONS)

	const currentStep = computed<StepOnboardStriga>(() => {
		if (!striga.value) return currentStepEnterBasicDetails.value

		if (!striga.value.verifyMobile) return StepOnboardStriga.VERIFY_PHONE_OR_EMAIL

		if (!striga.value.verifyEmail) return StepOnboardStriga.VERIFY_PHONE_OR_EMAIL

		if (striga.value.tier1Status !== KycStatusStiga.APPROVED) return StepOnboardStriga.KYC_SUMSUB

		return StepOnboardStriga.FINISHED
	})

	const stepNumber = computed<number>(() => {
		if (
			[StepOnboardStriga.TERMS_AND_CONDITIONS, StepOnboardStriga.ENTER_INFO, StepOnboardStriga.ENTER_ADDRESS].includes(
				currentStep.value
			)
		)
			return 0

		if ([StepOnboardStriga.VERIFY_PHONE_OR_EMAIL].includes(currentStep.value)) return 1

		return 2
	})

	const syncWithUser = async () => {
		await strigaStore.load()

		if (onboard.value.lastName) return

		const user = await cardHolderStore.fetchUser()

		if (!user) return

		onboard.value.lastName = user?.lastName || ''
		onboard.value.firstName = user?.firstName || ''
		onboard.value.email = user?.email || ''
		onboard.value.phoneNumber = user?.phone || ''
		onboard.value.addressLine1 = user?.addressLine1 || ''
		onboard.value.addressLine2 = user?.addressLine2 || ''
		onboard.value.postalCode = user?.postCode || ''
		onboard.value.city = user?.city || ''
		onboard.value.countriesId = user?.countries?.id || ''
	}

	const nextStep = async () => {
		if (currentStep.value === StepOnboardStriga.TERMS_AND_CONDITIONS) {
			currentStepEnterBasicDetails.value = StepOnboardStriga.ENTER_INFO
			return
		}

		if (currentStep.value === StepOnboardStriga.ENTER_INFO) {
			currentStepEnterBasicDetails.value = StepOnboardStriga.ENTER_ADDRESS
			return
		}

		if (currentStep.value === StepOnboardStriga.ENTER_ADDRESS) {
			const { phoneNumber, firstName, lastName, addressLine1, city, postalCode, addressLine2, countriesId } = onboard.value

			await StrigaGateway.create({
				firstName,
				addressLine1,
				city,
				lastName,
				postalCode,
				addressLine2,
				countriesId: Number(countriesId),
				phoneNumber,
			})
			await strigaStore.load()
			return
		}

		if ([StepOnboardStriga.VERIFY_PHONE_OR_EMAIL].includes(currentStep.value)) {
			await strigaStore.load(true)
			return
		}
	}

	// !IMPORTANT: YOU NEED TO UPDATE THIS FUNCTION IF YOU MODIFY THE PINIA STATE
	//  https://pinia.vuejs.org/core-concepts/state.html#Resetting-the-state
	const $reset = () => {
		onboard.value = {
			lastName: '',
			firstName: '',
			phoneNumber: '',
			addressLine1: '',
			city: '',
			postalCode: '',
			email: '',
		}
		currentStepEnterBasicDetails.value = StepOnboardStriga.TERMS_AND_CONDITIONS
	}

	return {
		onboard,
		currentStep,
		stepNumber,
		currentStepEnterBasicDetails,

		syncWithUser,
		nextStep,

		$reset,
	}
})
