import {ARRAY_CANT_BE_EMPTY} from '@common/constants/errors';
import {LengthAwarePaginator} from '../types/LengthAwarePaginator';
import {Event} from '@prisma/client';
import apiResponse from '@utils/apiResponse';
import {INTERNAL_SERVER_ERROR_STATUS, OK_HTTP} from '@common/constants/statusCodes';
import {Request, Response} from 'express';
import {SafeUser} from '../types/SafeUser';
import {removeUndefinedProps} from '@utils/utils';

type EventFilters = {
    title?: string;
    is_public?: boolean;
};

export function getRandomElement<T>(arr: T[]): T {
    if (arr.length === 0) {
        throw new Error(ARRAY_CANT_BE_EMPTY);
    }
    const randomIndex = Math.floor(Math.random() * arr.length);
    return arr[randomIndex]!;
}

const DEFAULT_PAGE = 1;

export async function handleEventRequest(
    req: Request,
    res: Response,
    fetchAction: (
        page: number,
        filters: EventFilters,
        user: SafeUser
    ) => Promise<LengthAwarePaginator<Event>>
): Promise<void> {
    try {
        const user = req.user;
        const page: number = Number(req.query.page) || DEFAULT_PAGE;
        const isPublicFilter =
            req.query.is_public === 'true'
                ? true
                : req.query.is_public === 'false'
                  ? false
                  : undefined;

        const searchTitle = typeof req.query.search === 'string' ? req.query.search : undefined;
        const rawFilters = {title: searchTitle, is_public: isPublicFilter};
        const cleanFilters = removeUndefinedProps(rawFilters) as EventFilters;

        const paginatedEvents: LengthAwarePaginator<Event> = await fetchAction(
            page,
            cleanFilters,
            user!
        );

        apiResponse.success(res, req.t('auth.event.found_success'), OK_HTTP, paginatedEvents);
    } catch (error: unknown) {
        apiResponse.error(res, req.t('auth.event.found_fail'), INTERNAL_SERVER_ERROR_STATUS, error);
    }
}
