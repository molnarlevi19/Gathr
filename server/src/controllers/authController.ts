import logger from '../logger/logger';
import apiResponse from '../utils/apiResponse';
import authService from '../services/authService';
import {CREATED_HTTP, INTERNAL_SERVER_ERROR_STATUS, OK_HTTP} from '@common/constants/statusCodes';
import {AppLanguage} from '@prisma/client';
import {SafeUser} from '../types/SafeUser';
import {RegisterInput} from '../types/RegisterInput';
import {ServiceResult} from '../types/ServiceResult';
import {Request, Response} from 'express';

const authControllers = {
    register: async (req: Request, res: Response): Promise<void> => {
        try {
            const userData: RegisterInput = req.body;

            const newUser: ServiceResult<SafeUser | false> = await authService.register(
                userData,
                req.language
            );

            if (!newUser.success) {
                logger.warn(`Register failed for ${req.body.email}: ${newUser.error}`);
                apiResponse.error(res, newUser.error, newUser.code);
                return;
            }

            logger.info(`User registered successfully: ${newUser.data}`);
            apiResponse.success(res, req.t('auth.register_success'), CREATED_HTTP, {newUser});
        } catch (error: unknown) {
            logger.error('Register system error', {error});
            apiResponse.error(
                res,
                req.t('auth.register_fail'),
                INTERNAL_SERVER_ERROR_STATUS,
                error
            );
        }
    },

    login: async (req: Request, res: Response): Promise<void> => {
        try {
            const {email, password} = req.body;

            const result:
                | false
                | {
                      bearer_token: string;
                      app_language: AppLanguage;
                  } = await authService.login(email, password);

            if (!result) {
                logger.warn(`Login failed for ${email}`);
                apiResponse.error(res, req.t('auth.login_fail'), INTERNAL_SERVER_ERROR_STATUS);
                return;
            }

            logger.info(`User logged in successfully: Email ${email}`);
            apiResponse.success(res, req.t('auth.login_success'), OK_HTTP, {
                bearer_token: result.bearer_token,
                app_language: result.app_language,
            });
        } catch (error: unknown) {
            logger.error('Login system error', {error});
            apiResponse.error(res, req.t('auth.login_error'), INTERNAL_SERVER_ERROR_STATUS, error);
        }
    },

    logout: async (req: Request, res: Response): Promise<void> => {
        try {
            const user = req.user;
            await authService.logout(user!.id);

            logger.info(`Logout successfully: ID ${user!.id}`);
            apiResponse.success(res, req.t('auth.logout_success'), OK_HTTP);
        } catch (error: unknown) {
            logger.error('Logout system error', {error});
            apiResponse.error(res, req.t('auth.logout_fail'), INTERNAL_SERVER_ERROR_STATUS, error);
        }
    },

    getProfile: async (req: Request, res: Response): Promise<void> => {
        try {
            const userData = req.user;

            logger.info(`Get current user successfully: ID ${userData!.id}`);
            apiResponse.success(res, req.t('auth.get_user_success'), OK_HTTP, userData);
        } catch (error: unknown) {
            logger.error('Get current user system error', {error});
            apiResponse.error(
                res,
                req.t('auth.get_user_fail'),
                INTERNAL_SERVER_ERROR_STATUS,
                error
            );
        }
    },
};

export default authControllers;
