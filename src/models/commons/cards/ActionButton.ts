export interface ActionButton {
	id: string
	icon: string
	label: string
	action: () => any
	popup?: string
}
