import {LengthAwarePaginator} from '../types/LengthAwarePaginator';
import {EventCategory, Prisma} from '@prisma/client';
import apiResponse from '@utils/apiResponse';
import {INTERNAL_SERVER_ERROR_STATUS, OK_HTTP} from '@common/constants/statusCodes';
import {Request, Response} from 'express';
import {SafeUser} from '../types/SafeUser';
import {DEFAULT_PER_PAGE} from '@common/constants/constants';
import {OrganizationFilters} from '../types/OrganizationFilters';
import {EventFilters} from '../types/EventFilters';
import {FundraiserFilters} from '../types/fundraiser/FundraiserFilters';

type FetchAction<T, F> = (
    page: number,
    perPage: number,
    filters: F,
    user: SafeUser
) => Promise<LengthAwarePaginator<T>>;

interface HandlerOptions<T, F> {
    req: Request;
    res: Response;
    fetchAction: FetchAction<T, F>;
    allowedFilters: (keyof F)[];
    resourceName: string;
}

const DEFAULT_PAGE = 1;
export async function handlePaginatedRequest<T, F>({
    req,
    res,
    fetchAction,
    allowedFilters,
    resourceName,
}: HandlerOptions<T, F>): Promise<void> {
    try {
        const user = req.user;
        const page: number = Number(req.query.page) || DEFAULT_PAGE;
        const perPage: number = Number(req.query.per_page) || DEFAULT_PER_PAGE;

        const cleanFilters = allowedFilters.reduce<Partial<F>>((acc, key) => {
            const value = req.query[key as string];

            if (typeof value === 'string') {
                acc[key] = value as unknown as F[keyof F];
            }
            return acc;
        }, {}) as F;

        const paginatedData = await fetchAction(page, perPage, cleanFilters, user!);

        apiResponse.success(
            res,
            req.t(`auth.${resourceName}.found_success`),
            OK_HTTP,
            paginatedData
        );
    } catch (error: unknown) {
        apiResponse.error(
            res,
            req.t(`auth.${resourceName}.found_fail`),
            INTERNAL_SERVER_ERROR_STATUS,
            error
        );
    }
}

export const buildEventWhereClause = (filters: EventFilters): Prisma.EventWhereInput => {
    const where: Prisma.EventWhereInput = {};

    if (filters.title) {
        where.title = {contains: filters.title};
    }

    if (filters.category) {
        where.category = filters.category as EventCategory;
    }

    const occurrenceFilter: Prisma.EventOccurrencesWhereInput = {};

    if (filters.location) {
        occurrenceFilter.location = {contains: filters.location};
    }

    if (filters.start_date) {
        occurrenceFilter.event_end = {gte: new Date(filters.start_date)};
    }

    if (filters.end_date) {
        occurrenceFilter.event_start = {lte: new Date(filters.end_date)};
    }

    if (Object.keys(occurrenceFilter).length > 0) {
        where.event_occurrences = {
            some: occurrenceFilter,
        };
    }

    return where;
};

export const buildOrganizationWhereClause = (
    filters: OrganizationFilters
): Prisma.OrganizationWhereInput => {
    const where: Prisma.OrganizationWhereInput = {};

    if (filters.name) {
        where.OR = [
            {name: {contains: filters.name}},
            {contact_name: {contains: filters.name}},
            {address: {contains: filters.name}},
        ];
    }

    if (filters.organization_type) {
        const input = filters.organization_type as string;

        where.organization_type = {
            name: input,
        };
    }

    if (filters.location) {
        where.address = {contains: filters.location};
    }

    return where;
};

export const buildFundraiserWhereClause = (
    filters: FundraiserFilters
): Prisma.FundraiserWhereInput => {
    const where: Prisma.FundraiserWhereInput = {};

    if (filters.title) {
        where.title = {contains: filters.title};
    }

    if (filters.start_date) {
        where.end_date = {gte: new Date(filters.start_date)};
    }

    if (filters.end_date) {
        where.start_date = {lte: new Date(filters.end_date)};
    }

    return where;
};
