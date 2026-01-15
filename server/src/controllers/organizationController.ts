import {Request, Response} from 'express';
import {Organization, Prisma} from '@prisma/client';
import apiResponse from '@utils/apiResponse';
import {
    CREATED_HTTP,
    FORBIDDEN_STATUS,
    INTERNAL_SERVER_ERROR_STATUS,
    NOT_FOUND_STATUS,
    OK_HTTP,
} from '@common/constants/statusCodes';
import organizationService from '../services/organizationService';
import {removeUndefinedProps, validateAndParseId} from '@utils/utils';
import {ForbiddenError} from '@casl/ability';
import {handlePaginatedRequest} from '@utils/paginateHelpers';
import {OrganizationFilters} from '../types/OrganizationFilters';

const organizationControllers = {
    index: async (req: Request, res: Response): Promise<void> => {
        await handlePaginatedRequest<Organization, OrganizationFilters>({
            req,
            res,
            fetchAction: organizationService.index,
            allowedFilters: ['name', 'organization_type', 'location'],
            resourceName: 'org',
        });
    },

    findOrganizationById: async (req: Request, res: Response): Promise<void> => {
        try {
            const organizationId: number | null = validateAndParseId(req, res);
            if (!organizationId) return;

            const user = req.user;
            const organization: Organization | false =
                await organizationService.findOrganizationById(organizationId, user!);

            if (!organization) {
                apiResponse.error(res, req.t('auth.org.found_by_id_fail'), NOT_FOUND_STATUS);
            }

            apiResponse.success(res, req.t('auth.org.found_by_id_success'), OK_HTTP, organization);
        } catch (error: unknown) {
            if (error instanceof ForbiddenError) {
                apiResponse.error(res, req.t('auth.unauthorized'), FORBIDDEN_STATUS, error);
                return;
            }
            apiResponse.error(
                res,
                req.t('auth.org.found_by_id_fail'),
                INTERNAL_SERVER_ERROR_STATUS,
                error
            );
        }
    },

    create: async (req: Request, res: Response): Promise<void> => {
        try {
            const userId: number = req.user!.id;
            const body = req.body;
            const newOrganization: Organization | false = await organizationService.create(
                body,
                userId
            );

            if (!newOrganization) {
                apiResponse.error(res, req.t('auth.org.create_fail'), NOT_FOUND_STATUS);
                return;
            }

            apiResponse.success(
                res,
                req.t('auth.org.create_success'),
                CREATED_HTTP,
                newOrganization
            );
        } catch (error: unknown) {
            apiResponse.error(
                res,
                req.t('auth.org.create_fail'),
                INTERNAL_SERVER_ERROR_STATUS,
                error
            );
        }
    },

    update: async (req: Request, res: Response): Promise<void> => {
        try {
            const organizationId: number | null = validateAndParseId(req, res);
            if (!organizationId) return;

            const user = req.user;
            const updateOrganizationData = req.body;

            const dataToUpdate: Partial<Prisma.OrganizationUpdateInput> =
                removeUndefinedProps(updateOrganizationData);
            const updatedOrganization: Organization | false = await organizationService.update(
                organizationId,
                user!,
                dataToUpdate
            );

            if (!updatedOrganization) {
                apiResponse.error(res, req.t('auth.org.update_fail'), NOT_FOUND_STATUS);
                return;
            }

            apiResponse.success(
                res,
                req.t('auth.org.update_success'),
                OK_HTTP,
                updatedOrganization
            );
        } catch (error: unknown) {
            if (error instanceof ForbiddenError) {
                apiResponse.error(res, req.t('auth.unauthorized'), FORBIDDEN_STATUS, error);
                return;
            }
            apiResponse.error(
                res,
                req.t('auth.org.update_fail'),
                INTERNAL_SERVER_ERROR_STATUS,
                error
            );
        }
    },

    delete: async (req: Request, res: Response): Promise<void> => {
        try {
            const organizationId: number | null = validateAndParseId(req, res);
            if (!organizationId) return;

            const user = req.user;

            const deletedOrganization: Organization | false = await organizationService.delete(
                organizationId,
                user!
            );

            if (!deletedOrganization) {
                apiResponse.error(res, req.t('auth.org.delete_fail'), NOT_FOUND_STATUS);
                return;
            }

            apiResponse.success(res, req.t('auth.org.delete_success'), OK_HTTP);
        } catch (error: unknown) {
            if (error instanceof ForbiddenError) {
                apiResponse.error(res, req.t('auth.unauthorized'), FORBIDDEN_STATUS, error);
                return;
            }
            apiResponse.error(
                res,
                req.t('auth.org.delete_fail'),
                INTERNAL_SERVER_ERROR_STATUS,
                error
            );
        }
    },
};

export default organizationControllers;
