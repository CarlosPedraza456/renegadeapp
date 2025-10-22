import { remoteConfig } from '@/main'
import { remoteConfigDefaults } from '@/config/remote-config/remoteConfig.defaults'

export function remoteConfigSettings() {
	remoteConfigDefaults()
	remoteConfig.settings.minimumFetchIntervalMillis = 360
}
