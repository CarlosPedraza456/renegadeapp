export function IsAccessTokenGuard(to: any, from: any, next: any) {
	const token = localStorage.getItem('token')
	if (!token) next('/tabs/log-in')
	else next()
}

export function IsCheckCurrentSession(to: any, from: any, next: any) {
	const token = localStorage.getItem('token')
	if (token) next('/tabs/home')
	else next()
}

export function IsAccessTokenCheck() {
	const token = localStorage.getItem('token')
	if (!token) return '/tabs/log-in'
}
