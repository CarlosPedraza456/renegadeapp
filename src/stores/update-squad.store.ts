import { defineStore, storeToRefs } from 'pinia'
import { ref } from 'vue'
import { useUserStore } from '@/stores/user.store'
import { SquadType } from '@/models/commons/User'

export const useUpdateSquadStore = defineStore('update-squad', () => {
	const isOpenUpdateSquadDialog = ref<boolean>(false)

	const userStore = useUserStore()
	const { user } = storeToRefs(userStore)

	const close = () => {
		isOpenUpdateSquadDialog.value = false
	}

	const trigger = () => {
		if (!user.value?.squadType) return

		if (![SquadType.EXPLORER, SquadType.PIONEER, SquadType.VOYAGER, SquadType.VANGUARD].includes(user.value?.squadType)) return

		isOpenUpdateSquadDialog.value = !isOpenUpdateSquadDialog.value
	}

	const $reset = () => {
		isOpenUpdateSquadDialog.value = false
	}

	return {
		isOpenUpdateSquadDialog,

		trigger,
		close,

		$reset,
	}
})
