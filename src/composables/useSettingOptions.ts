import { computed, ref } from 'vue'
import { useIonRouter } from '@ionic/vue'
import { useUserStore } from '@/stores/user.store'
import { storeToRefs } from 'pinia'
import { logOut } from '@/composables/auth/auth.utils'
import { useRoute } from 'vue-router'
import { Toasts } from './Toasts'
import { useI18n } from 'vue-i18n'
import { KycStatusStiga } from '@/models/striga'
import { useLDFlag } from 'launchdarkly-vue-client-sdk'
import { PriorityPassGateway } from '@/api/priority-pass.gateway'

export const useSettingOptions = () => {
	const isOpenDeleteAccount = ref(false)
	const isOpenCustomerSupport = ref(false)

	const isModalOpened = ref(false)
	const isModalOpenedFees = ref(false)
	const userStore = useUserStore()
	const { user } = storeToRefs(userStore)
	const { t } = useI18n()

	const router = useIonRouter()
	const route = useRoute()

	const closeCustomerSupport = () => {
		isOpenCustomerSupport.value = false
	}

	const closeDeleteAccount = () => {
		isOpenDeleteAccount.value = false
	}

	function goToProfile() {
		router.push('/tabs/settings/viewprofile')
	}

	const goToNativeSecurity = async () => {
		router.push('/tabs/settings/securityandpayments')
	}

	const goToNotification = () => {
		router.push('/tabs/settings/notifications')
	}
	const goToPriorityPAss = () => {
		if (user.value.travelExperience) {
			if (!user.value.travelExperience?.canceled) router.push('/tabs/prioritypass')
			else if (user.value.travelExperience?.canceled)
				Toasts.invokeErrorToast({
					message: t('priorityPass.introPage.canceledSubscription'),
					position: 'bottom',
				})
		} else router.push('/tabs/intropriority')
	}

	const goToChangeCurrency = () => {
		router.push({ name: 'changeCurrencySetting' })
	}

	function goToLenguage() {
		router.push('/tabs/settings/lenguage')
	}

	const canShowRecoveryKey = computed(() => user.value?.vault)

	const goToRecoveryKey = async () => {
		if (!user.value?.vault)
			return await Toasts.invokeErrorToast({
				message: t('recoveryKeySettingsPage.toast.notVaultError'),
				position: 'bottom',
			})
		router.push('/tabs/settings/recovery-key')
	}

	const goToNativeDocuments = async () => {
		router.push('/tabs/settings/documents')
	}

	function goToKycSettings() {
		router.push('/tabs/settings/striga/kyc')
	}

	const goToNativeCustomerSupport = async () => {
		isOpenCustomerSupport.value = true
	}

	const goToNativeDeleteAccount = async () => {
		isOpenDeleteAccount.value = true
	}

	function openmodal() {
		if (isModalOpened.value === false) isModalOpened.value = true
		else isModalOpened.value = false
	}
	function openFeesModal() {
		if (isModalOpenedFees.value === false) isModalOpenedFees.value = true
		else isModalOpenedFees.value = false
	}

	function out() {
		isModalOpened.value = false
		logOut()
	}

	const checkIsActive = (subPath: string): boolean => {
		return route.fullPath.includes(subPath) || route.name === subPath
	}

	const canShowWeb3CardFee = computed(() => Boolean(user.value?.cardHolderVirtualPremium?.externalLastFourCardNumber))

	const isPriorityPassFlag = useLDFlag('isPriorityPass', false)

	const isUserHasAccessPriorityPass = ref(false)

	const isPriorityPassAvailable = computed(() => {
		const hasSomeProvider =
			Boolean(user.value?.cardHolderVirtualPremium?.externalLastFourCardNumber) ||
			user.value?.cryptoStriga?.tier1Status === KycStatusStiga.APPROVED

		if (!hasSomeProvider) return false

		if (import.meta.env.VITE_NODE_ENV === 'development') return true

		if (!isPriorityPassFlag.value) return false

		return isUserHasAccessPriorityPass.value
	})

	const init = async () => {
		const { hasAccess } = await PriorityPassGateway.getCheckAccess()

		isUserHasAccessPriorityPass.value = hasAccess
	}

	const settingsMenu = computed(() => [
		{
			display: true,
			icon: 'icon-setting-see-profile',
			title: 'strigaSettings.title.viewprofile',
			fn: goToProfile,
			active: checkIsActive('viewprofile') || (checkIsActive('settings') && route.fullPath === '/tabs/settings'),
		},
		{
			display: true,
			active: checkIsActive('securityandpayments'),
			icon: 'icon-setting-recovery-key',
			title: 'strigaSettings.title.security',
			fn: goToNativeSecurity,
		},
		{
			display: isPriorityPassAvailable.value,
			active: checkIsActive('intropriority'),
			icon: 'icon-priorityPass',
			title: 'Priority Pass',
			fn: goToPriorityPAss,
		},
		{
			display: true,
			active: checkIsActive('notifications'),
			icon: 'icon-setting-notification',
			title: 'strigaSettings.title.notification',
			fn: goToNotification,
		},
		{
			display: true,
			active: checkIsActive('change-currency'),
			icon: 'icon-eur',
			title: 'strigaSettings.title.changeCurrency',
			fn: goToChangeCurrency,
		},
		{
			display: true,
			active: checkIsActive('lenguage'),
			icon: 'icon-setting-change-language',
			title: 'strigaSettings.title.changeLanguage',
			fn: goToLenguage,
		},
		{
			display: canShowWeb3CardFee.value,
			active: false,
			icon: 'icon-finance-percentage',
			title: 'strigaSettings.title.web3CardFees',
			fn: openFeesModal,
		},
		{
			display: canShowRecoveryKey.value,
			active: checkIsActive('recovery-key'),
			icon: 'icon-key',
			title: 'strigaSettings.title.recoveryKey',
			fn: goToRecoveryKey,
		},
		{
			display: true,
			active: checkIsActive('documents'),
			icon: 'icon-setting-documents',
			title: 'strigaSettings.title.documents',
			fn: goToNativeDocuments,
		},
		{
			display: user.value?.cryptoStriga?.tier2Status && user.value?.cryptoStriga?.tier2Status !== KycStatusStiga.NOT_STARTED,
			active: checkIsActive('striga/kyc'),
			icon: 'icon-setting-kyc',
			title: 'strigaSettings.title.kycExtensions',
			fn: goToKycSettings,
		},
		{
			display: true,
			active: false,
			icon: 'icon-setting-customer-support',
			title: 'strigaSettings.title.customerSupport',
			fn: goToNativeCustomerSupport,
		},
		{
			display: true,
			active: false,
			icon: 'icon-setting-delete-account',
			title: 'strigaSettings.title.deleteAccount',
			fn: goToNativeDeleteAccount,
		},
		{
			display: true,
			active: false,
			icon: 'icon-power-off',
			title: 'strigaSettings.title.logOut',
			fn: openmodal,
		},
	])

	const settingsMenuFiltered = computed(() => settingsMenu.value.filter(({ display }) => display))

	return {
		isModalOpened,
		isModalOpenedFees,
		isOpenDeleteAccount,
		isOpenCustomerSupport,
		settingsMenu: settingsMenuFiltered,

		out,
		init,
		closeCustomerSupport,
		closeDeleteAccount,
		openmodal,
		openFeesModal,
	}
}
