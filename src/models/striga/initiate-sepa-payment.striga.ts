
import { IFeeEstimateStriga } from '@/models/striga/transaction'
import { IDetailsIBAN } from '@/models/striga/details-iban.interface'


export interface IInitiateSEPAPaymentReqStriga {
    sourceAccountId: string;
    memo: string;
    destination: IDetailsIBAN;
    amount: string;
    fixedFee?: string;
    percentFeeBps?: string;
    paymentType?: 'SEPA' | 'SEPA_INSTANT';
}

export interface IInitiateSEPAPaymentResStriga {
    challengeId: string;
    dateExpires: string;
    transaction: {
        syncedOwnerId: string;
        sourceAccountId: string;
        iban: string;
        bic: string;
        amount: string;
        memo: string;
        status: string;
        txType: string;
        parentWalletId: string;
        currency: string;
    };
    feeEstimate: IFeeEstimateStriga;
}
