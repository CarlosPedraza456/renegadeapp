export interface IGetTransactionByAccountIdReqStriga {
    accountId: string;

    //2023-10-17T10:02:27.766
    startDate: number;

    //2023-10-17T10:02:27.766
    endDate: number;

    //This parameter specifies the maximum number of results to be returned, Please note that the maximum limit is capped at 100 for each request.
    limit: number;

    page: number;
}
