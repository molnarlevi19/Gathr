import {Request, Response} from 'express';
import {INTERNAL_SERVER_ERROR_STATUS} from '@common/constants/statusCodes';
import {CustomError} from '../errors/CustomError';
import {SERVER_ERROR} from '@common/constants/errors';

export const errorHandler = (error: Error, req: Request, res: Response) => {
    if (error instanceof CustomError) {
        return res.status(error.statusCode).send(error.serialize());
    }
    console.error(error);
    res.status(INTERNAL_SERVER_ERROR_STATUS).json({
        message: SERVER_ERROR,
    });
};
