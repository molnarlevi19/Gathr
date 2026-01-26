import {Request, Response} from 'express';
import {Fundraiser} from '@prisma/client';
import apiResponse from '@utils/apiResponse';
import {
    CREATED_HTTP,
    FORBIDDEN_STATUS,
    INTERNAL_SERVER_ERROR_STATUS,
    NOT_FOUND_STATUS,
    OK_HTTP,
} from '@common/constants/statusCodes';
import fundraiserService from '../services/fundraiserService';
import {validateAndParseId} from '@utils/utils';
import {ForbiddenError} from '@casl/ability';
import {handlePaginatedRequest} from '@utils/paginateHelpers';
import {FundraiserFilters} from '../types/fundraiser/FundraiserFilters';
import fundraiserRepository from '../repositories/fundraiserRepository';
import logger from '../logger/logger';

const fundraiserControllers = {
    getAllFundraisers: async (req: Request, res: Response): Promise<void> => {
        await handlePaginatedRequest<Fundraiser, FundraiserFilters>({
            req,
            res,
            fetchAction: fundraiserService.getAllFundraisers,
            allowedFilters: ['title', 'start_date', 'end_date'],
            resourceName: 'fundraiser',
        });
    },

    getFundraisersByUser: async (req: Request, res: Response): Promise<void> => {
        await handlePaginatedRequest<Fundraiser, FundraiserFilters>({
            req,
            res,
            fetchAction: fundraiserService.getFundraisersByUser,
            allowedFilters: ['title', 'start_date', 'end_date'],
            resourceName: 'fundraiser',
        });
    },

    findFundraiserById: async (req: Request, res: Response): Promise<void> => {
        try {
            const fundraiserId: number | null = validateAndParseId(req, res);
            if (!fundraiserId) return;

            const user = req.user;
            const fundraiser: Fundraiser | false = await fundraiserService.findFundraiserById(
                fundraiserId,
                user!
            );

            if (!fundraiser) {
                apiResponse.error(res, req.t('auth.fundraiser.found_by_id_fail'), NOT_FOUND_STATUS);
                return;
            }

            apiResponse.success(
                res,
                req.t('auth.fundraiser.found_by_id_success'),
                OK_HTTP,
                fundraiser
            );
        } catch (error: unknown) {
            if (error instanceof ForbiddenError) {
                apiResponse.error(res, req.t('auth.unauthorized'), FORBIDDEN_STATUS, error);
                return;
            }
            apiResponse.error(
                res,
                req.t('auth.fundraiser.found_by_id_fail'),
                INTERNAL_SERVER_ERROR_STATUS,
                error
            );
        }
    },

    create: async (req: Request, res: Response): Promise<void> => {
        try {
            const userId: number = req.user!.id;
            const body = req.body;
            const newFundraiser: Fundraiser | false = await fundraiserService.create(body, userId);

            if (!newFundraiser) {
                apiResponse.error(res, req.t('auth.fundraiser.create_fail'), NOT_FOUND_STATUS);
                return;
            }

            apiResponse.success(
                res,
                req.t('auth.fundraiser.create_success'),
                CREATED_HTTP,
                newFundraiser
            );
        } catch (error: unknown) {
            apiResponse.error(
                res,
                req.t('auth.fundraiser.create_fail'),
                INTERNAL_SERVER_ERROR_STATUS,
                error
            );
        }
    },

    update: async (req: Request, res: Response): Promise<void> => {
        try {
            const fundraiserId: number | null = validateAndParseId(req, res);
            if (!fundraiserId) return;

            const user = req.user;
            const updateFundraiserData = req.body;

            const updatedFundraiser: Fundraiser | false = await fundraiserService.update(
                fundraiserId,
                user!,
                updateFundraiserData
            );

            if (!updatedFundraiser) {
                apiResponse.error(res, req.t('auth.fundraiser.update_fail'), NOT_FOUND_STATUS);
                return;
            }

            apiResponse.success(
                res,
                req.t('auth.fundraiser.update_success'),
                OK_HTTP,
                updatedFundraiser
            );
        } catch (error: unknown) {
            if (error instanceof ForbiddenError) {
                apiResponse.error(res, req.t('auth.unauthorized'), FORBIDDEN_STATUS, error);
                return;
            }
            apiResponse.error(
                res,
                req.t('auth.fundraiser.update_fail'),
                INTERNAL_SERVER_ERROR_STATUS,
                error
            );
        }
    },

    getAllFundraiserStatuses: async (req: Request, res: Response): Promise<void> => {
        try {
            const allStatuses = await fundraiserRepository.getAllFundraisersStatuses();
            apiResponse.success(res, req.t('auth.fundraiser.get_all_status'), OK_HTTP, allStatuses);
        } catch (error: unknown) {
            logger.error('Get all fundraiser statuses error', {error});
            apiResponse.error(
                res,
                req.t('auth.get_statuses_fail'),
                INTERNAL_SERVER_ERROR_STATUS,
                error
            );
        }
    },

    delete: async (req: Request, res: Response): Promise<void> => {
        try {
            const fundraiserId: number | null = validateAndParseId(req, res);
            if (!fundraiserId) return;

            const user = req.user;

            const deletedFundraiser: Fundraiser | false = await fundraiserService.delete(
                fundraiserId,
                user!
            );

            if (!deletedFundraiser) {
                apiResponse.error(res, req.t('auth.fundraiser.delete_fail'), NOT_FOUND_STATUS);
                return;
            }

            apiResponse.success(res, req.t('auth.fundraiser.delete_success'), OK_HTTP);
        } catch (error: unknown) {
            if (error instanceof ForbiddenError) {
                apiResponse.error(res, req.t('auth.unauthorized'), FORBIDDEN_STATUS, error);
                return;
            }
            apiResponse.error(
                res,
                req.t('auth.fundraiser.delete_fail'),
                INTERNAL_SERVER_ERROR_STATUS,
                error
            );
        }
    },
};

export default fundraiserControllers;
