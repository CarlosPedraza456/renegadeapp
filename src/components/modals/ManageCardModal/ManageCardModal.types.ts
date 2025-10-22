export interface IManageCardAction {
	id: string
	icon: string
	label: string
	description: string
	action: () => Promise<void>
}
