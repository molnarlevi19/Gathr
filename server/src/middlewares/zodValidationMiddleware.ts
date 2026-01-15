import {schemaErrorHandling} from '@utils/utils';
import {NextFunction, Request, Response} from 'express';
import {ZodObject} from 'zod';

export const zodValidate =
    (schemaType: ZodObject) => (req: Request, res: Response, next: NextFunction) => {
        const result = schemaType.safeParse(req.body);

        if (!result.success) {
            return schemaErrorHandling(result.error, res);
        }

        req.body = result.data;

        next();
    };
