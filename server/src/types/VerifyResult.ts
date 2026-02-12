export type VerifyResult =
    | 'SUCCESS'
    | 'ALREADY_VERIFIED'
    | 'INVALID_TOKEN'
    | 'USER_NOT_FOUND'
    | 'EXPIRED_TOKEN'
    | 'SERVER_ERROR';
