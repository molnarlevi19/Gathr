import logger from '../logger/logger';
import apiResponse from '../utils/apiResponse';
import {INTERNAL_SERVER_ERROR_STATUS, OK_HTTP} from '@common/constants/statusCodes';
import {Request, Response} from 'express';
import userRepository from '../repositories/userRepository';
import userService from 'src/services/userService';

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
            const setLanguage = await userService.selectLanguage(userData!.id, app_language);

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
};

export default userControllers;
