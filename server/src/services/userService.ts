import userRepository from '../repositories/userRepository';
import {AppLanguage} from '@prisma/client';
import logger from '../logger/logger';

const userService = {
    selectLanguage: async (userId: number, language: AppLanguage) => {
        try {
            const setLanguage = await userRepository.selectLanguage(userId, language);

            if (!setLanguage) return false;

            return setLanguage;
        } catch (error: unknown) {
            logger.error('Error selecting language', {error});
            return false;
        }
    },
};

export default userService;
