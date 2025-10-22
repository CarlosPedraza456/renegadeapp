import { WalletType } from '@/models/wallet-type.enum'

export function IsPassWalletOnboardGuard(type: WalletType) {
	return (to: any, from: any, next: any) => {
		if (localStorage.getItem(`onboard-${type}-pass`)) next()
		else if (type === WalletType.CUSTODIAL) next('/tabs/onboard/custodial')
		else if (type === WalletType.NO_CUSTODIAL) next('/tabs/onboard/non-custodial')
	}
}
