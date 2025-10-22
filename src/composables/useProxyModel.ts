import { computed, getCurrentInstance } from 'vue'

export function useProxyModel<Props extends Record<string, unknown>, Prop extends keyof Props>(
	props: Props,
	prop: Prop,
	emitProp: Prop | string = 'model-value'
) {
	const vm = getCurrentInstance()

	const emitPropName = String(emitProp)

	const model = computed({
		get() {
			return props[prop]
		},
		set(newValue) {
			vm?.emit(`update:${emitPropName}`, newValue)
		},
	})

	return model
}
