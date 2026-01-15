import organizationRepository from '../repositories/organizationRepository';
import {MemberRole, Organization, Prisma} from '@prisma/client';
import {LengthAwarePaginator} from '../types/LengthAwarePaginator';
import {accessibleBy} from '@casl/prisma';
import {AppAbility} from '../types/AppAbility';
import {createAbilityForUser} from '../abilities/abilityUserBuilder';
import {SafeUser} from '../types/SafeUser';
import {ForbiddenError, subject} from '@casl/ability';
import userRepository from '../repositories/userRepository';
import {CreateOrganization} from '../types/CreateOrganization';
import {buildOrganizationWhereClause} from '@utils/paginateHelpers';
import organizationMemberRepository from '../repositories/organizationMemberRepository';
import {
    CASL_CREATE,
    CASL_DELETE,
    CASL_ORGANIZATION,
    CASL_READ,
    CASL_UPDATE,
} from '@common/constants/constants';

const organizationService = {
    index: async (
        page: number,
        perPage: number,
        filters: Record<string, unknown>,
        user: SafeUser
    ): Promise<LengthAwarePaginator<Organization>> => {
        const ability: AppAbility = createAbilityForUser(user);
        const abilityFilters = accessibleBy(ability).Organization;

        const businessFilters = buildOrganizationWhereClause(filters);

        const finalWhere: Prisma.OrganizationWhereInput = {
            AND: [abilityFilters, businessFilters],
        };

        return await organizationRepository.paginate({
            page,
            perPage,
            where: finalWhere,
        });
    },

    findOrganizationById: async (
        organizationId: number,
        user: SafeUser
    ): Promise<Organization | false> => {
        const organization: Organization | null =
            await organizationRepository.findById(organizationId);
        if (!organization) {
            return false;
        }

        const ability: AppAbility = createAbilityForUser(user);

        ForbiddenError.from(ability).throwUnlessCan(
            CASL_READ,
            subject(CASL_ORGANIZATION, organization)
        );

        return organization;
    },

    create: async (data: CreateOrganization, userId: number): Promise<Organization | false> => {
        try {
            const user = await userRepository.findById(userId);
            const ability: AppAbility = createAbilityForUser(user);
            ForbiddenError.from(ability).throwUnlessCan(CASL_CREATE, CASL_ORGANIZATION);

            const organizationData: Prisma.OrganizationCreateInput = {
                name: data.name,
                address: data.address,
                contact_name: data.contact_name,
                contact_number: data.contact_number,
                story: data.story,
                website: data.website,
                organization_type: {
                    connect: {id: data.organization_type},
                },
                created_by: {
                    connect: {id: userId},
                },
            };

            const createdOrganization: Organization | false =
                await organizationRepository.create(organizationData);

            if (!createdOrganization) {
                return false;
            }

            const organizationMemberData: Prisma.OrganizationMemberCreateInput = {
                organization: {connect: {id: createdOrganization.id}},
                user: {connect: {id: userId}},
                role: MemberRole.OWNER,
                joined_at: new Date(),
            };
            await organizationMemberRepository.create(organizationMemberData);

            return createdOrganization;
        } catch (error: unknown) {
            throw error;
        }
    },

    update: async (
        organizationId: number,
        user: SafeUser,
        data: Partial<Prisma.OrganizationUpdateInput>
    ): Promise<Organization | false> => {
        try {
            const ability: AppAbility = createAbilityForUser(user);
            const updatedOrganization: Organization | null =
                await organizationRepository.findById(organizationId);

            if (!updatedOrganization) {
                return false;
            }

            ForbiddenError.from(ability).throwUnlessCan(
                CASL_UPDATE,
                subject(CASL_ORGANIZATION, updatedOrganization)
            );

            return await organizationRepository.update(updatedOrganization.id, data);
        } catch (error) {
            throw error;
        }
    },

    delete: async (organizationId: number, user: SafeUser): Promise<Organization | false> => {
        const ability: AppAbility = createAbilityForUser(user);
        const organization: Organization | null =
            await organizationRepository.findById(organizationId);

        if (!organization) {
            return false;
        }

        ForbiddenError.from(ability).throwUnlessCan(
            CASL_DELETE,
            subject(CASL_ORGANIZATION, organization)
        );

        return await organizationRepository.delete(organizationId);
    },
};

export default organizationService;
