import eventRepository from '../repositories/eventRepository';
import {Event, OrganizationMember, Prisma} from '@prisma/client';
import {LengthAwarePaginator} from '../types/LengthAwarePaginator';
import {accessibleBy} from '@casl/prisma';
import {AppAbility} from '../types/AppAbility';
import {createAbilityForUser} from '../abilities/abilityUserBuilder';
import {SafeUser} from '../types/SafeUser';
import {ForbiddenError, subject} from '@casl/ability';
import userRepository from '../repositories/userRepository';
import {
    CASL_CREATE,
    CASL_DELETE,
    CASL_EVENT,
    CASL_ORGANIZATION,
    CASL_READ,
    CASL_UPDATE,
} from '@common/constants/constants';
import {buildEventWhereClause} from '@utils/paginateHelpers';
import {createAbilityForOrganizationMember} from '../abilities/abilityOrgMemberBuilder';

const eventService = {
    getAllEvents: async (
        page: number,
        perPage: number,
        filters: Record<string, unknown>,
        user: SafeUser
    ): Promise<LengthAwarePaginator<Event>> => {
        const ability: AppAbility = createAbilityForUser(user);
        const abilityFilters: Prisma.EventWhereInput = accessibleBy(ability).Event;

        const businessFilters = buildEventWhereClause(filters);

        const finalWhere: Prisma.EventWhereInput = {
            AND: [abilityFilters, businessFilters],
        };

        return await eventRepository.paginate({
            page,
            perPage,
            where: finalWhere,
        });
    },

    getEventsByUser: async (
        page: number,
        perPage: number,
        filters: Record<string, unknown>,
        user: SafeUser
    ): Promise<LengthAwarePaginator<Event>> => {
        const ability: AppAbility = createAbilityForUser(user);
        const abilityFilters: Prisma.EventWhereInput = accessibleBy(ability).Event;

        const userScope: Prisma.EventWhereInput = {
            organization: {
                creator_id: user.id,
            },
        };

        const businessFilters = buildEventWhereClause(filters);

        const finalWhere: Prisma.EventWhereInput = {
            AND: [abilityFilters, userScope, businessFilters],
        };

        return await eventRepository.paginate({
            page,
            perPage,
            where: finalWhere,
        });
    },

    findEventById: async (eventId: number, user: SafeUser): Promise<Event | false> => {
        const event = await eventRepository.findEventById(eventId);

        if (!event) {
            return false;
        }

        const ability: AppAbility = createAbilityForUser(user);
        ForbiddenError.from(ability).throwUnlessCan(CASL_READ, subject(CASL_EVENT, event));

        return event;
    },

    create: async (
        data: Prisma.EventUncheckedCreateInput,
        userId: number,
        organizationId: number
    ): Promise<Event | false> => {
        try {
            const membership: OrganizationMember | null =
                await userRepository.checkOrganizationMembership(userId, organizationId);

            if (!membership || !membership.is_active) {
                return false;
            }

            const user: SafeUser | null = await userRepository.findById(userId);
            if (!user) return false;

            const ability: AppAbility = createAbilityForOrganizationMember(
                membership.role,
                organizationId
            );
            ForbiddenError.from(ability).throwUnlessCan(CASL_CREATE, CASL_EVENT);

            const {organization_id, ...eventData} = data;

            return await eventRepository.create({
                ...eventData,
                organization: {
                    connect: {id: organizationId},
                },
            });
        } catch (error: unknown) {
            throw error;
        }
    },

    update: async (
        eventId: number,
        userId: number,
        data: Partial<Prisma.EventUpdateInput>
    ): Promise<Event | false> => {
        try {
            const event = await eventRepository.findById(eventId);
            if (!event) return false;
            const membership = await userRepository.checkOrganizationMembership(
                userId,
                event.organization_id
            );

            if (!membership || !membership.is_active) {
                return false;
            }
            const ability: AppAbility = createAbilityForOrganizationMember(
                membership.role,
                event.organization_id
            );
            ForbiddenError.from(ability).throwUnlessCan(CASL_UPDATE, CASL_EVENT);

            return await eventRepository.update(eventId, data);
        } catch (error) {
            throw error;
        }
    },

    delete: async (eventId: number, user: SafeUser): Promise<Event | false> => {
        const event = await eventRepository.findEventById(eventId);

        if (!event) {
            return false;
        }

        const ability: AppAbility = createAbilityForUser(user);
        ForbiddenError.from(ability).throwUnlessCan(
            CASL_DELETE,
            subject(CASL_ORGANIZATION, event.organization)
        );

        return await eventRepository.delete(eventId);
    },
};

export default eventService;
