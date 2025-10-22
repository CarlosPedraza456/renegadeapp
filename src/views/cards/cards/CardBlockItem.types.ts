import { CardType } from '@/models/commons/cards/CardType.enum'

export type ICardBlockItem = {
	img: string
	title: string
	id: string
	status: string
	subtitle: string
	inactive?: boolean
	type?: CardType
}
