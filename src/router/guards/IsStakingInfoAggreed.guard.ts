export function IsStakingInfoAggreedGuard(to: any, from: any, next: any) {
	const isStakingInfoAgreed = localStorage.getItem('stakingInfoAgreement')
	if (isStakingInfoAgreed !== 'true') next({ name: 'vaultStakeOverview' })
	else next()
}
