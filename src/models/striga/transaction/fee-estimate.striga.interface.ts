import { CurrencyStriga } from '../enums'
import { IFixedFeeDetailsStriga } from './fixed-fee-details.striga.interface'
import { IPercentageFeeDetailsStriga } from './percentage-fee-details.striga.interface'

export interface IFeeEstimateStriga {
    totalFee: string;
    networkFee: string;
    ourFee: string;
    theirFee: string;
    feeCurrency: CurrencyStriga;
    gasLimit: string;
    gasPrice: string;
    fixedFeeDetails: IFixedFeeDetailsStriga;
    percentageFeeDetails: IPercentageFeeDetailsStriga;
}
