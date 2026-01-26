import fundraiserRepository from '../repositories/fundraiserRepository';
import {Fundraiser, Prisma} from '@prisma/client';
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
    CASL_FUNDRAISER,
    CASL_ORGANIZATION,
    CASL_READ,
    CASL_UPDATE,
} from '@common/constants/constants';
import {buildFundraiserWhereClause} from '@utils/paginateHelpers';
import {FundraiserWithRelations} from '../types/FundraiserWithRelations';

const fundraiserService = {
    getAllFundraisers: async (
        page: number,
        perPage: number,
        filters: Record<string, unknown>,
        user: SafeUser
    ): Promise<LengthAwarePaginator<Fundraiser>> => {
        const ability: AppAbility = createAbilityForUser(user);
        const abilityFilters: Prisma.FundraiserWhereInput = accessibleBy(ability).Fundraiser;

        const businessFilters = buildFundraiserWhereClause(filters);

        const finalWhere: Prisma.FundraiserWhereInput = {
            AND: [abilityFilters, businessFilters],
        };

        return await fundraiserRepository.paginate({
            page,
            perPage,
            where: finalWhere,
        });
    },

    getFundraisersByUser: async (
        page: number,
        perPage: number,
        filters: Record<string, unknown>,
        user: SafeUser
    ): Promise<LengthAwarePaginator<Fundraiser>> => {
        const ability: AppAbility = createAbilityForUser(user);
        const abilityFilters: Prisma.FundraiserWhereInput = accessibleBy(ability).Fundraiser;

        const userScope: Prisma.FundraiserWhereInput = {
            user_id: user.id,
        };

        const businessFilters = buildFundraiserWhereClause(filters);

        const finalWhere: Prisma.FundraiserWhereInput = {
            AND: [abilityFilters, userScope, businessFilters],
        };

        return await fundraiserRepository.paginate({
            page,
            perPage,
            where: finalWhere,
        });
    },

    findFundraiserById: async (
        fundraiserId: number,
        user: SafeUser
    ): Promise<Fundraiser | false> => {
        const fundraiser: Fundraiser | null = await fundraiserRepository.findById(fundraiserId);

        if (!fundraiser) {
            return false;
        }

        const ability: AppAbility = createAbilityForUser(user);
        ForbiddenError.from(ability).throwUnlessCan(
            CASL_READ,
            subject(CASL_FUNDRAISER, fundraiser)
        );

        return fundraiser;
    },

    create: async (
        data: Prisma.FundraiserUncheckedCreateInput,
        userId: number
    ): Promise<Fundraiser | false> => {
        const user = await userRepository.findById(userId);
        if (!user) return false;

        const ability: AppAbility = createAbilityForUser(user);
        ForbiddenError.from(ability).throwUnlessCan(CASL_CREATE, CASL_FUNDRAISER);

        const {currency_code, organization_id, ...rest} = data;

        if (organization_id) {
            const membership = await userRepository.checkOrganizationMembership(
                userId,
                organization_id
            );

            if (!membership) {
                return false;
            }
        }

        const createPayload = {
            ...rest,
            creator: {
                connect: {id: userId},
            },
            currency: {
                connect: {code: currency_code},
            },
            ...(organization_id && {
                organization_creator: {
                    connect: {id: organization_id},
                },
            }),
        };

        return await fundraiserRepository.create(createPayload);
    },

    update: async (
        fundraiserId: number,
        user: SafeUser,
        data: Prisma.FundraiserUpdateInput
    ): Promise<Fundraiser | false> => {
        const updatedFundraiser: FundraiserWithRelations | null =
            await fundraiserRepository.findByIdWithRelations(fundraiserId);

        if (!updatedFundraiser) {
            return false;
        }

        const ability: AppAbility = createAbilityForUser(user);
        verifyFundraiserAccess(ability, updatedFundraiser, user, CASL_UPDATE);

        return await fundraiserRepository.update(updatedFundraiser.id, data);
    },

    delete: async (fundraiserId: number, user: SafeUser): Promise<Fundraiser | false> => {
        const fundraiser: FundraiserWithRelations | null =
            await fundraiserRepository.findByIdWithRelations(fundraiserId);

        if (!fundraiser) {
            return false;
        }

        const ability: AppAbility = createAbilityForUser(user);
        verifyFundraiserAccess(ability, fundraiser, user, CASL_DELETE);

        return await fundraiserRepository.delete(fundraiserId);
    },
};

const verifyFundraiserAccess = (
    ability: AppAbility,
    fundraiser: FundraiserWithRelations,
    user: SafeUser,
    action: string
) => {
    const isDirectOwner: boolean = fundraiser.user_id === user.id;
    let isOrgOwner: boolean = false;
    if (fundraiser.organization_creator) {
        isOrgOwner = ability.can(
            CASL_UPDATE,
            subject(CASL_ORGANIZATION, fundraiser.organization_creator)
        );
    }
    if (!isDirectOwner && !isOrgOwner) {
        ForbiddenError.from(ability).throwUnlessCan(action, subject(CASL_FUNDRAISER, fundraiser));
    }
};

export default fundraiserService;
