import {ERROR_API, SUCCESS_API} from '@common/constants/responses';
import {Response} from 'express';
import {ApiResponse} from '../types/ApiResponse';
import {CustomError} from '../errors/CustomError';

const apiResponse = {
    success: <T>(res: Response, message: string, statusCode: number, data?: T) => {
        const response: ApiResponse = {
            status: SUCCESS_API,
            message: message,
            data: data,
        };

        return res.status(statusCode).json(response);
    },

    error: (res: Response, message: string, statusCode: number, error: unknown = {}) => {
        const errorInstance: string = error instanceof Error ? error.message : message;
        const errorStatusCode: number =
            error instanceof CustomError ? error.statusCode : statusCode;

        const response: ApiResponse = {
            status: ERROR_API,
            message: errorInstance,
        };

        return res.status(errorStatusCode).json(response);
    },
};

export default apiResponse;
