export interface IConfirmTransactionWithOtpReqStriga {
    challengeId: string;
    //6 characters code. Default code for sandbox "123456".
    verificationCode: string;
}
