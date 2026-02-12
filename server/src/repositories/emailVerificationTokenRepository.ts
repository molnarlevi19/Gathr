import {Prisma, EmailVerificationToken, User} from '@prisma/client';
import prisma from '../utils/prisma';
import {createGenericRepository} from './genericRepository';
import {VerifyResult} from '../types/VerifyResult';
import {
    EMAIL_ALREADY_VERIFIED,
    EMAIL_EXPIRED_TOKEN,
    EMAIL_INVALID_TOKEN,
    EMAIL_SUCCESS,
    EMAIL_USER_NOT_FOUND,
} from '@common/constants/constants';

const organizationModel = prisma.emailVerificationToken;

const genericEmailVerificationTokenRepository = createGenericRepository<
    EmailVerificationToken,
    Prisma.EmailVerificationTokenCreateInput,
    Prisma.EmailVerificationTokenUpdateInput
>(organizationModel);

const emailVerificationTokenRepository = {
    ...genericEmailVerificationTokenRepository,

    createVerificationToken: async (
        userId: number,
        token: string
    ): Promise<EmailVerificationToken> => {
        const TWO_HOURS = 2 * 60 * 60 * 1000;

        return prisma.emailVerificationToken.create({
            data: {
                user_id: userId,
                token: token,
                expire_date: new Date(Date.now() + TWO_HOURS),
            },
        });
    },

    verifyAndConsumeToken: async (token: string, userId: number): Promise<VerifyResult> => {
        return await prisma.$transaction(async (tx): Promise<VerifyResult> => {
            const user: User | null = await tx.user.findUnique({
                where: {id: userId},
            });

            if (!user) return EMAIL_USER_NOT_FOUND;
            if (user.email_verified) return EMAIL_ALREADY_VERIFIED;

            const verificationToken: EmailVerificationToken | null =
                await tx.emailVerificationToken.findUnique({
                    where: {token, user_id: userId},
                });

            if (!verificationToken) return EMAIL_INVALID_TOKEN;
            if (new Date() > verificationToken.expire_date) return EMAIL_EXPIRED_TOKEN;

            await tx.emailVerificationToken.deleteMany({
                where: {user_id: userId},
            });

            await tx.user.update({
                where: {id: userId},
                data: {email_verified: new Date()},
            });

            return EMAIL_SUCCESS;
        });
    },
};

export default emailVerificationTokenRepository;

type EmailVerificationTokenRepository = typeof emailVerificationTokenRepository;
export type {EmailVerificationTokenRepository};
