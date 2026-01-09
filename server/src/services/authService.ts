import userRepository from '../repositories/userRepository';
import {CONFLICT, INTERNAL_SERVER_ERROR_STATUS} from '@common/constants/statusCodes';
import {UserRole, User, AppLanguage} from '@prisma/client';
import bcrypt from 'bcrypt';
import crypto from 'crypto';
import {SafeUser} from '../types/SafeUser';
import {ServiceResult} from '../types/ServiceResult';
import {RegisterInput} from '../types/RegisterInput';
import i18n from '../../i18n';

const PASSWORD_SALT_ROUNDS = 10;
const TOKEN_ENCODING: BufferEncoding = 'hex';
const TOKEN_LENGTH_BYTES = 64;

const authService = {
    register: async (
        data: RegisterInput,
        language: string
    ): Promise<ServiceResult<SafeUser | false>> => {
        const existingUser: SafeUser | null = await userRepository.findByEmail(data.email);

        if (existingUser) {
            return {
                success: false,
                error: i18n.t('auth.user_exists', {lng: language}),
                code: CONFLICT,
            };
        }

        const hashedPassword: string = await bcrypt.hash(data.password, PASSWORD_SALT_ROUNDS);

        const {password_confirmation: password_confirmation, ...createData} = data;
        const newUser: SafeUser | false = await userRepository.create({
            ...createData,
            role: UserRole.USER,
            password: hashedPassword,
            bearer_token: null,
        });

        if (!newUser) {
            return {
                success: false,
                error: i18n.t('auth.user_cant_register', {lng: language}),
                code: INTERNAL_SERVER_ERROR_STATUS,
            };
        }

        return {success: true, data: newUser};
    },

    login: async (
        email: string,
        password: string
    ): Promise<false | {bearer_token: string; app_language: AppLanguage}> => {
        const user: User | null = await userRepository.findByEmailWithAllProperties(email);

        if (!user) {
            return false;
        }

        const isMatch: boolean = await authService.passwordCompare(password, user);
        if (!isMatch) return false;

        const bearerToken: string = await authService.generateBearerToken();
        await userRepository.saveBearerToken(user, bearerToken);

        return {bearer_token: bearerToken, app_language: user.app_language};
    },

    logout: async (userId: number) => {
        await userRepository.logout(userId);
    },

    validateUser: async (usernameOrEmail: string, password: string): Promise<SafeUser | false> => {
        const user: User | null =
            await userRepository.findByEmailWithAllProperties(usernameOrEmail);

        if (user) {
            const isMatch: boolean = await authService.passwordCompare(password, user);

            if (isMatch) {
                const {password: userPassword, bearer_token: userToken, ...safeUser} = user;
                return safeUser;
            }
        }

        return false;
    },

    validateToken: async (token: string): Promise<SafeUser | false> => {
        try {
            const currentUser: SafeUser | null = await userRepository.findByToken(token);

            if (!currentUser) return false;

            return currentUser;
        } catch {
            return false;
        }
    },

    generateBearerToken: async () => {
        return crypto.randomBytes(TOKEN_LENGTH_BYTES).toString(TOKEN_ENCODING);
    },

    passwordCompare: async (password: string, user: User): Promise<boolean> => {
        return await bcrypt.compare(password, user.password);
    },
};

export default authService;
