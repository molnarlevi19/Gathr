import {
    FAIL_GET_USER,
    FAIL_LOGIN,
    FAIL_LOGOUT,
    FAIL_REGISTER,
    LOGIN_SUCCESS,
    LOGOUT_SUCCESS,
    REGISTER_SUCCESS,
    SUCCESS_GET_USER,
} from '@common/constants/responses';
import apiResponse from '../utils/apiResponse';
import authService from '../services/authService';
import {CREATED_HTTP, INTERNAL_SERVER_ERROR_STATUS, OK_HTTP} from '@common/constants/statusCodes';
import {SafeUser} from '../types/SafeUser';
import {RegisterInput} from '../types/RegisterInput';
import {ServiceResult} from '../types/ServiceResult';
import {Request, Response} from 'express';

const authControllers = {
    register: async (req: Request, res: Response): Promise<void> => {
        try {
            const userData: RegisterInput = req.body;

            const newUser: ServiceResult<SafeUser | false> = await authService.register(userData);

            if (!newUser.success) {
                apiResponse.error(res, newUser.error, newUser.code);
                return;
            }

            apiResponse.success(res, REGISTER_SUCCESS, CREATED_HTTP, {newUser});
        } catch (error: unknown) {
            apiResponse.error(res, FAIL_REGISTER, INTERNAL_SERVER_ERROR_STATUS, error);
        }
    },

    login: async (req: Request, res: Response): Promise<void> => {
        try {
            const {email, password} = req.body;

            const bearer_token: string | false = await authService.login(email, password);

            if (!bearer_token) {
                apiResponse.error(res, FAIL_LOGIN, INTERNAL_SERVER_ERROR_STATUS);
            }

            apiResponse.success(res, LOGIN_SUCCESS, OK_HTTP, {bearer_token});
        } catch (error: unknown) {
            apiResponse.error(res, FAIL_LOGIN, INTERNAL_SERVER_ERROR_STATUS, error);
        }
    },

    logout: async (req: Request, res: Response): Promise<void> => {
        try {
            const user = req.user;
            await authService.logout(user!.id);

            apiResponse.success(res, LOGOUT_SUCCESS, OK_HTTP);
        } catch (error: unknown) {
            apiResponse.error(res, FAIL_LOGOUT, INTERNAL_SERVER_ERROR_STATUS, error);
        }
    },

    getProfile: async (req: Request, res: Response): Promise<void> => {
        try {
            const userData = req.user;

            apiResponse.success(res, SUCCESS_GET_USER, OK_HTTP, userData);
        } catch (error: unknown) {
            apiResponse.error(res, FAIL_GET_USER, INTERNAL_SERVER_ERROR_STATUS, error);
        }
    },
};

export default authControllers;
