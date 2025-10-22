export enum StatusPin {
	TEMPORARILY = 'TEMPORARILY',
	PERMANENTLY = 'PERMANENTLY',
}

export interface UserPin {
	id: string

	attempts: number

	status: StatusPin

	blockedToDate: string | null

	userId: string
}
