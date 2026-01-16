import {Request, Response} from 'express';
import {Event, Prisma} from '@prisma/client';
import apiResponse from '@utils/apiResponse';
import {
    CREATED_HTTP,
    FORBIDDEN_STATUS,
    INTERNAL_SERVER_ERROR_STATUS,
    NOT_FOUND_STATUS,
    OK_HTTP,
} from '@common/constants/statusCodes';
import eventService from '../services/eventService';
import {removeUndefinedProps, validateAndParseId} from '@utils/utils';
import {ForbiddenError} from '@casl/ability';
import logger from '../logger/logger';
import eventRepository from '../repositories/eventRepository';
import {handlePaginatedRequest} from '@utils/paginateHelpers';
import {EventFilters} from '../types/EventFilters';

const eventControllers = {
    getAllEvents: async (req: Request, res: Response): Promise<void> => {
        await handlePaginatedRequest<Event, EventFilters>({
            req,
            res,
            fetchAction: eventService.getAllEvents,
            allowedFilters: ['title', 'category', 'location', 'start_date', 'end_date'],
            resourceName: 'event',
        });
    },

    getEventsByUser: async (req: Request, res: Response): Promise<void> => {
        await handlePaginatedRequest<Event, EventFilters>({
            req,
            res,
            fetchAction: eventService.getEventsByUser,
            allowedFilters: ['title', 'category', 'location'],
            resourceName: 'event',
        });
    },

    findEventById: async (req: Request, res: Response): Promise<void> => {
        try {
            const eventId: number | null = validateAndParseId(req, res);
            if (!eventId) return;

            const user = req.user;
            const event: Event | false = await eventService.findEventById(eventId, user!);

            if (!event) {
                apiResponse.error(res, req.t('auth.event.found_by_id_fail'), NOT_FOUND_STATUS);
                return;
            }

            apiResponse.success(res, req.t('auth.event.found_by_id_success'), OK_HTTP, event);
        } catch (error: unknown) {
            if (error instanceof ForbiddenError) {
                apiResponse.error(res, req.t('auth.unauthorized'), FORBIDDEN_STATUS, error);
                return;
            }
            apiResponse.error(
                res,
                req.t('auth.event.found_by_id_fail'),
                INTERNAL_SERVER_ERROR_STATUS,
                error
            );
        }
    },

    create: async (req: Request, res: Response): Promise<void> => {
        try {
            const userId: number = req.user!.id;
            const body = req.body;

            const newEvent: Event | false = await eventService.create(
                body,
                userId,
                body.organization_id
            );

            if (!newEvent) {
                apiResponse.error(res, req.t('auth.event.create_fail'), NOT_FOUND_STATUS);
                return;
            }

            apiResponse.success(res, req.t('auth.event.create_success'), CREATED_HTTP, newEvent);
        } catch (error: unknown) {
            apiResponse.error(
                res,
                req.t('auth.event.create_fail'),
                INTERNAL_SERVER_ERROR_STATUS,
                error
            );
        }
    },

    update: async (req: Request, res: Response): Promise<void> => {
        try {
            const eventId: number | null = validateAndParseId(req, res);
            if (!eventId) return;

            const user = req.user;
            const updateEventData = req.body;

            const dataToUpdate: Partial<Prisma.EventUpdateInput> =
                removeUndefinedProps(updateEventData);
            const updatedEvent: Event | false = await eventService.update(
                eventId,
                user!.id,
                dataToUpdate
            );

            if (!updatedEvent) {
                apiResponse.error(res, req.t('auth.event.update_fail'), NOT_FOUND_STATUS);
                return;
            }

            apiResponse.success(res, req.t('auth.event.update_success'), OK_HTTP, updatedEvent);
        } catch (error: unknown) {
            if (error instanceof ForbiddenError) {
                apiResponse.error(res, req.t('auth.unauthorized'), FORBIDDEN_STATUS, error);
                return;
            }
            apiResponse.error(
                res,
                req.t('auth.event.update_fail'),
                INTERNAL_SERVER_ERROR_STATUS,
                error
            );
        }
    },

    getAllEventCategories: async (req: Request, res: Response): Promise<void> => {
        try {
            const allCategories: string[] = await eventRepository.getAllEventCategories();
            apiResponse.success(res, req.t('general.get_all_categories'), OK_HTTP, allCategories);
        } catch (error: unknown) {
            logger.error('Get all event categories error', {error});
            apiResponse.error(
                res,
                req.t('auth.get_categories_fail'),
                INTERNAL_SERVER_ERROR_STATUS,
                error
            );
        }
    },

    getAllEventLocations: async (req: Request, res: Response): Promise<void> => {
        try {
            const allLocation = await eventRepository.getAllEventsLocations();
            apiResponse.success(res, req.t('general.get_all_location'), OK_HTTP, allLocation);
        } catch (error: unknown) {
            logger.error('Get all event location error', {error});
            apiResponse.error(
                res,
                req.t('auth.get_location_fail'),
                INTERNAL_SERVER_ERROR_STATUS,
                error
            );
        }
    },

    delete: async (req: Request, res: Response): Promise<void> => {
        try {
            const eventId: number | null = validateAndParseId(req, res);
            if (!eventId) return;

            const user = req.user;

            const deletedEvent: Event | false = await eventService.delete(eventId, user!);

            if (!deletedEvent) {
                apiResponse.error(res, req.t('auth.event.delete_fail'), NOT_FOUND_STATUS);
                return;
            }

            apiResponse.success(res, req.t('auth.event.delete_success'), OK_HTTP);
        } catch (error: unknown) {
            if (error instanceof ForbiddenError) {
                apiResponse.error(res, req.t('auth.unauthorized'), FORBIDDEN_STATUS, error);
                return;
            }
            apiResponse.error(
                res,
                req.t('auth.event.delete_fail'),
                INTERNAL_SERVER_ERROR_STATUS,
                error
            );
        }
    },
};

export default eventControllers;
