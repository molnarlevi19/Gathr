import {ZodError} from 'zod';
import {ARRAY_CANT_BE_EMPTY, VALIDATION_FAIL} from '@common/constants/errors';
import {UNPROCESSABLE_CONTENT_STATUS} from '@common/constants/statusCodes';
import {Response} from 'express';
import {ZodIssue} from '@common/zod/zod';

export function getRandomElement<T>(arr: T[]): T {
    if (arr.length === 0) {
        throw new Error(ARRAY_CANT_BE_EMPTY);
    }
    const randomIndex = Math.floor(Math.random() * arr.length);
    return arr[randomIndex]!;
}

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
