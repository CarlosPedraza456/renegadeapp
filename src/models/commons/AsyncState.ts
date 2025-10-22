import { Ref } from 'vue'

export interface AsyncState<T> {
	state: Ref<T>
	isLoading: Ref<boolean>
}
