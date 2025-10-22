import { ITransactionStriga } from './transaction.striga.interface'

export interface GetTransactionByAccountIdResStriga {
    count: number;
    total: number;
    transactions: Array<ITransactionStriga>;
}
