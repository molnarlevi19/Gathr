import {Request, Response, NextFunction} from 'express';
import {INTERNAL_SERVER_ERROR_STATUS} from '@common/statusCodes.ts';
import {CustomError} from '../errors/CustomError.ts';
import {SERVER_ERROR} from "@common/errors.ts";

export const errorHandler = (
    error: Error,
    req: Request,
    res: Response,
    next: NextFunction
)=> {
    if (error instanceof CustomError) {
        return res.status(error.statusCode).send(error.serialize());
    }
    console.error(error);
    res.status(INTERNAL_SERVER_ERROR_STATUS).json({
        message: SERVER_ERROR,
    });
}
