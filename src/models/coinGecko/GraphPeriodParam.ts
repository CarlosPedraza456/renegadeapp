export enum GraphPeriodParam {
	'24H' = 'h24',
	'7D' = 'd7',
	'1M' = 'm1',
	'3M' = 'm3',
	'6M' = 'm6',
	'1Y' = 'y1',
}

export type Timeframe = keyof typeof GraphPeriodParam
