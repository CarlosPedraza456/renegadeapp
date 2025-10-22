import { TickerStriga } from '../enums'
import { IDebitCreditStriga } from './debit-credit.striga.interface'

export interface IOrderStriga {
    id: string;
    price: string;
    type: string;
    ticker: TickerStriga;
    debit: IDebitCreditStriga;
    credit: IDebitCreditStriga;
}
