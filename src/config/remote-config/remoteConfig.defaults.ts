import { remoteConfig } from '@/main'
import { stakingInfo } from '@/config/remote-config/defaults/stakingInfo.defaults'

export function remoteConfigDefaults() {
	remoteConfig.defaultConfig = {
		strigaPasscode: true,
		isStrigaOnboardingAvailable: true,
		areStrigaHostedCardsAvailable: false,
		isRedeemRewards: false,
		zyptoPlasticCard: false,
		isBeta: false,
		stakingInfo,
	}
}
