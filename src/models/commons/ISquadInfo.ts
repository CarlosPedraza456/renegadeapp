import { Periodicity } from '@/models/commons/Periodicity.enum'
import { Squads } from '@/models/commons/Squads.enum'

export interface ISquadInfo {
	card: {squad: Squads, price: number, periodicity: Periodicity},
	info: {title: string, content: string}[]
}
