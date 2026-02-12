import {ZodError} from 'zod';
import {INVALID_ID, REQUIRED_ID, VALIDATION_FAIL} from '@common/constants/errors';
import {BAD_REQUEST_STATUS, UNPROCESSABLE_CONTENT_STATUS} from '@common/constants/statusCodes';
import {Request, Response} from 'express';
import {ZodIssue} from '@common/zod/zod';
import {TranslateFunction} from '../types/TranslateFunction';
import {requestContext, RequestStore} from '../config/requestContext';

export function schemaErrorHandling(error: ZodError, res: Response) {
    const issues = error.issues.map((issue: ZodIssue): {field: string; message: string} => ({
        field: issue.path.join('.'),
        message: res.req.t(issue.message),
    }));

    return res.status(UNPROCESSABLE_CONTENT_STATUS).json({
        message: VALIDATION_FAIL,
        errors: issues,
    });
}

const radixNumber = 10;
export function validateAndParseId(req: Request, res: Response): number | null {
    const {id} = req.params;

    if (!id) {
        res.status(BAD_REQUEST_STATUS).json({message: REQUIRED_ID});
        return null;
    }

    const todoId: number = parseInt(id, radixNumber);

    if (isNaN(todoId)) {
        res.status(BAD_REQUEST_STATUS).json({message: INVALID_ID});
        return null;
    }

    return todoId;
}

export function removeUndefinedProps<T extends object>(obj: T): Partial<T> {
    return Object.fromEntries(
        Object.entries(obj).filter(([_, value]): boolean => value !== undefined)
    ) as Partial<T>;
}

export function getTranslate(): TranslateFunction {
    const store: RequestStore | undefined = requestContext.getStore();
    return <(key: string, options?: unknown) => string>store?.translate;
}
