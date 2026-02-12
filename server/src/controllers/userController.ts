import logger from '../logger/logger';
import apiResponse from '../utils/apiResponse';
import {INTERNAL_SERVER_ERROR_STATUS, OK_HTTP} from '@common/constants/statusCodes';
import userRepository from '../repositories/userRepository';
import userService from 'src/services/userService';
import transporter from 'src/config/nodemailer';
import {Request, Response} from 'express';
import {SafeUser} from '../types/SafeUser';
import config from '../config/config';
import {VerifyResult} from '../types/VerifyResult';
import {match} from 'ts-pattern';
import {
    EMAIL_ALREADY_VERIFIED,
    EMAIL_COOKIE_NAME,
    EMAIL_EXPIRED_TOKEN,
    EMAIL_INVALID_TOKEN,
    EMAIL_SERVER_ERROR,
    EMAIL_SUCCESS,
    EMAIL_USER_NOT_FOUND,
} from '@common/constants/constants';
import {
    ALREADY_VERIFIED_ROUTE,
    EXPIRED_TOKEN_ROUTE,
    FRONTEND_URL,
    INVALID_TOKEN_ROUTE,
    SERVER_ERROR_ROUTE,
    UNKNOWN_ROUTE,
    USER_NOT_FOUND_ROUTE,
    VERIFY_EMAIL_ROUTE,
    VERIFY_EMAIL_SUCCESS_ROUTE,
} from '@common/constants/routeNames';

const userControllers = {
    getAllLanguages: async (req: Request, res: Response): Promise<void> => {
        try {
            const allLanguages: string[] = userRepository.getAllLanguages();
            apiResponse.success(res, req.t('general.get_all_languages'), OK_HTTP, allLanguages);
        } catch (error: unknown) {
            logger.error('Get all languages error', {error});
            apiResponse.error(
                res,
                req.t('auth.get_language_fail'),
                INTERNAL_SERVER_ERROR_STATUS,
                error
            );
        }
    },

    selectLanguage: async (req: Request, res: Response): Promise<void> => {
        try {
            const userData = req.user;
            const {app_language} = req.body;
            const setLanguage: SafeUser | false = await userService.selectLanguage(
                userData!.id,
                app_language
            );

            if (!setLanguage) {
                apiResponse.error(
                    res,
                    req.t('auth.user.set_language_fail'),
                    INTERNAL_SERVER_ERROR_STATUS
                );
                return;
            }

            apiResponse.success(res, req.t('auth.user.set_language'), OK_HTTP, setLanguage);
        } catch (error: unknown) {
            logger.error('Set language for user error', {error});
            apiResponse.error(
                res,
                req.t('auth.user.set_language_fail'),
                INTERNAL_SERVER_ERROR_STATUS,
                error
            );
        }
    },

    getUserInfoPdf: async (req: Request, res: Response): Promise<void> => {
        try {
            const user = req.user;
            const reportData: boolean = await userService.getUserInfoPdf(res, user!.id);
            if (!reportData) {
                apiResponse.error(
                    res,
                    req.t('auth.user.download_report_fail'),
                    INTERNAL_SERVER_ERROR_STATUS
                );
                return;
            }

            return;
        } catch (error: unknown) {
            if (!res.headersSent) {
                logger.error('Download financial report for user error', {error});
                apiResponse.error(
                    res,
                    req.t('auth.user.download_report_fail'),
                    INTERNAL_SERVER_ERROR_STATUS,
                    error
                );
            }
        }
    },

    sendVerificationEmail: async (req: Request, res: Response) => {
        try {
            await transporter.verify();

            const user = req.user;

            if (user!.email_verified) {
                return apiResponse.error(res, req.t('ui.page.verify_email.already_verified'), 400);
            }

            const emailTo: string = user!.email;
            await userService.sendVerificationEmail(emailTo, user!);

            apiResponse.success(res, req.t('auth.user.verify_email_sent', {to: emailTo}), OK_HTTP);
        } catch (error: unknown) {
            logger.error('Sending email error', {error});
            apiResponse.error(
                res,
                req.t('auth.user.send_email_fail'),
                INTERNAL_SERVER_ERROR_STATUS,
                error
            );
        }
    },

    confirmEmailVerification: async (req: Request, res: Response): Promise<void> => {
        const frontendUrl: string = config.baseUrl || FRONTEND_URL;
        const cookieOptions = {
            maxAge: 10000,
            httpOnly: false,
            sameSite: 'lax' as const,
        };
        let status: VerifyResult;

        try {
            const token = req.query.token as string;
            const userId: number = Number(req.query.userId as string);

            if (!token || isNaN(userId)) {
                status = EMAIL_INVALID_TOKEN;
            } else {
                const user: SafeUser | null = await userRepository.findById(userId);

                status = user
                    ? await userService.confirmEmailVerification(token, user)
                    : EMAIL_USER_NOT_FOUND;
            }

            const redirectPath: string = match(status)
                .with(
                    EMAIL_SUCCESS,
                    (): string => `${VERIFY_EMAIL_ROUTE}${VERIFY_EMAIL_SUCCESS_ROUTE}`
                )
                .with(
                    EMAIL_ALREADY_VERIFIED,
                    (): string => `${VERIFY_EMAIL_ROUTE}${ALREADY_VERIFIED_ROUTE}`
                )
                .with(
                    EMAIL_INVALID_TOKEN,
                    (): string => `${VERIFY_EMAIL_ROUTE}${INVALID_TOKEN_ROUTE}`
                )
                .with(
                    EMAIL_USER_NOT_FOUND,
                    (): string => `${VERIFY_EMAIL_ROUTE}${USER_NOT_FOUND_ROUTE}`
                )
                .with(
                    EMAIL_EXPIRED_TOKEN,
                    (): string => `${VERIFY_EMAIL_ROUTE}${EXPIRED_TOKEN_ROUTE}`
                )
                .otherwise((): string => `${VERIFY_EMAIL_ROUTE}${UNKNOWN_ROUTE}`);

            res.cookie(EMAIL_COOKIE_NAME, status, cookieOptions);

            return res.redirect(`${frontendUrl}${redirectPath}`);
        } catch (error: unknown) {
            logger.error('Sending email error', {error});
            res.cookie(EMAIL_COOKIE_NAME, EMAIL_SERVER_ERROR, cookieOptions);
            return res.redirect(`${frontendUrl}${VERIFY_EMAIL_ROUTE}${SERVER_ERROR_ROUTE}`);
        }
    },
};

export default userControllers;
