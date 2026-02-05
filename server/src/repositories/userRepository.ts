import {AppLanguage, OrganizationMember, Prisma, User} from '@prisma/client';
import prisma from '../utils/prisma';
import {createGenericRepository} from './genericRepository';
import {SafeUser} from '../types/SafeUser';

const userModel = prisma.user;

const genericUserRepository = createGenericRepository<
    Omit<User, 'password' | 'bearer_token'>,
    Prisma.UserCreateInput,
    Prisma.UserUpdateInput
>(userModel);

const userRepository = {
    ...genericUserRepository,

    findByEmail: (email: string): Promise<SafeUser | null> => {
        return prisma.user.findUnique({
            where: {email},
        });
    },

    findByEmailWithAllProperties: (email: string): Promise<User | null> => {
        return prisma.user.findFirst({
            where: {email: email},
            select: {
                id: true,
                last_name: true,
                first_name: true,
                email: true,
                password: true,
                role: true,
                bearer_token: true,
                theme: true,
                premium: true,
                stripe_customer_id: true,
                subscription_cancel_at: true,
                email_verified: true,
                app_language: true,
                created_at: true,
                updated_at: true,
            },
        });
    },

    findByToken: (token: string) => {
        return prisma.user.findFirst({
            where: {bearer_token: token},
        });
    },

    saveBearerToken: (user: User, token: string) => {
        return prisma.user.update({
            where: {id: user.id},
            data: {bearer_token: token},
        });
    },

    logout: (userId: number) => {
        return prisma.user.update({
            where: {id: userId},
            data: {bearer_token: null},
        });
    },

    getAllLanguages: (): string[] => {
        return Object.values(AppLanguage);
    },

    selectLanguage: (userId: number, language: AppLanguage) => {
        return prisma.user.update({
            where: {id: userId},
            data: {app_language: language},
        });
    },

    checkOrganizationMembership: async (
        userId: number,
        organizationId: number
    ): Promise<OrganizationMember | null> => {
        return prisma.organizationMember.findUnique({
            where: {
                organization_id_user_id: {
                    organization_id: organizationId,
                    user_id: userId,
                },
            },
        });
    },

    updateUserMembership: async (userId: number, stripedCustomerId: string) => {
        return prisma.user.update({
            where: {id: userId},
            data: {
                premium: true,
                stripe_customer_id: stripedCustomerId,
            },
        });
    },

    revokeUserMembership: async (stripeCustomerId: string, cancelAt: Date) => {
        return prisma.user.update({
            where: {stripe_customer_id: stripeCustomerId},
            data: {
                premium: false,
                subscription_cancel_at: cancelAt,
            },
        });
    },

    scheduleCancellation: async (stripeCustomerId: string, cancelDate: Date) => {
        return prisma.user.update({
            where: {stripe_customer_id: stripeCustomerId},
            data: {
                subscription_cancel_at: cancelDate,
            },
        });
    },

    getUserFinancialReport: async (userId: number) => {
        return prisma.user.findUnique({
            where: {id: userId},
            select: {
                last_name: true,
                first_name: true,

                tickets: {
                    select: {
                        price: true,
                        ticket_code: true,
                        purchase_date: true,
                        currency_code: true,
                        event_occurrence: {
                            select: {
                                title: true,
                                location: true,
                                event_start: true,
                                event_end: true,
                            },
                        },
                    },
                },

                donations: {
                    select: {
                        amount: true,
                        message: true,
                        is_anonymous: true,
                        currency_code: true,
                        donated_at: true,
                        fundraiser: {
                            select: {
                                title: true,
                            },
                        },
                    },
                },

                fundraisers: {
                    select: {
                        title: true,
                        current_total: true,
                        goal_amount: true,
                        status: true,
                        start_date: true,
                        end_date: true,
                        currency_code: true,
                        donations: {
                            where: {status: 'COMPLETED'},
                            select: {
                                amount: true,
                                donated_at: true,
                                currency_code: true,
                                message: true,
                            },
                        },
                    },
                },
            },
        });
    },
};

export default userRepository;

type UserRepository = typeof userRepository;
export type {UserRepository};
