export enum OneTransactionReportItemType {
	LINK = 'LINK',
	TEXT = 'TEXT',
	MCC = 'MCC',
	HASH = 'HASH'
}

export interface IOneTransactionReportItemHandlebars {
	type?: OneTransactionReportItemType;
	name: string;
	value: string;
	href?: string;
}

export interface IOneTransactionReportHandlebars {
	title: string;
	memo: string;
	items: IOneTransactionReportItemHandlebars[];
}
