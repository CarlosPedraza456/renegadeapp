import { FiatProviders } from '@/models/commons/FiatProviders.enum'
import { VaultProviders } from '../VaultProviders.enum'

export interface IHomeTile {
	id: string
	title: string
	description: string
	icon: string
	action: () => any
	onLoad?: () => Promise<void> | void
	providers: FiatProviders[] | VaultProviders[]
	isHidden?: boolean
	ref: string
}
