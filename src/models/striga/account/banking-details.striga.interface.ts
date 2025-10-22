export interface IBankingDetailsStriga {
    currency: string;
    status: string;
    internalAccountId: string;
    bankCountry: string;
    bankAddress: string;
    iban: string;
    bic: string;
    accountNumber: string;
    bankName: string;
    bankAccountHolderName: string;
    provider: string;
    paymentType?: string;
    domestic: boolean;
    routingCodeEntries: string[];
    payInReference?: string;
}
