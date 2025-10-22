import { defineStore } from 'pinia'
import { User } from '@/models/commons/User'
import { fetchUser } from '@/api/users/user'
import { app, faro } from '@/main'
import { useLDClient } from 'launchdarkly-vue-client-sdk'
import { ref } from 'vue'

export const useUserStore = defineStore('User', () => {
	const user = ref<User | null>(null)

	async function getUser(): Promise<User> {
		if (!user.value) await fetchUserData()

		if (user.value?.role)
			app.runWithContext(async () => {
				const ldClient = useLDClient()
				await ldClient.identify({ kind: 'user', key: user.value.role })
			})
		if (user.value) return user.value
	}

	async function fetchUserData(): Promise<User> {
		const userData = await fetchUser()
		user.value = new User(userData)

		if (import.meta.env.VITE_NODE_ENV === 'production' || import.meta.env.VITE_NODE_ENV === 'development')
			faro?.api?.setUser?.({
				id: userData?.id,
				email: userData?.email,
				fullName: `${userData?.firstName} ${userData?.lastName}`,
			})

		return user.value
	}

	const $reset = () => {
		user.value = null
	}

	return {
		user,
		getUser,
		fetchUser: fetchUserData,
		$reset,
	}
})
