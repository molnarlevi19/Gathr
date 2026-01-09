import {create} from 'zustand';
import {devtools} from 'zustand/middleware';
import type {User} from '../types/User';
import {toast} from 'react-toastify';
import type ApiResponse from '../types/ApiResponse';
import {
    catchHandler,
    cleanFormData,
    fetchData,
    handleApiResponse,
    verifyAuthAndLoadUser,
} from '../utils/utils';
import {
    EMPTY_CREDENTIALS_VALIDATION,
    LOGIN_FAIL,
    REGISTRATION_FAIL,
} from '@common/constants/errors';
import {
    LANGUAGE_STORAGE_NAME,
    LOCALSTORAGE_BEARER_NAME,
    RES_STATUS,
} from '@common/constants/constants';
import {
    LANGUAGE_API,
    LOGIN_PROFILE_API,
    LOGOUT_PROFILE_API,
    REGISTER_PROFILE_API,
} from '@common/constants/routeNames.ts';

interface AuthStore {
    isAuthenticated: boolean;
    setIsAuthenticated: (value: boolean) => void;
    user: User | null;
    setUser: (user: User | null) => void;

    actions: {
        register: (registerData: {
            email: string;
            password: string;
            password_confirmation: string;
        }) => Promise<{success: boolean; response?: ApiResponse<User>}>;
        login: (loginCredentials: {
            email: string;
            password: string;
        }) => Promise<{success: boolean; response?: ApiResponse<User>}>;
        saveLanguageToUser: (
            app_language: string
        ) => Promise<{success: boolean; response?: ApiResponse<string>}>;
        logout: () => Promise<void>;
    };
}

const useAuthStore = create<AuthStore>()(
    devtools(
        (set) => ({
            isAuthenticated: false,
            setIsAuthenticated: (value: boolean) => set({isAuthenticated: value}),
            user: null,
            setUser: (user: User | null): void => set({user: user}),

            actions: {
                register: async (data: {
                    email: string;
                    first_name?: string;
                    last_name?: string;
                    password: string;
                    password_confirmation: string;
                }): Promise<{success: boolean; response?: ApiResponse<User>}> => {
                    const cleanedData = cleanFormData(data);

                    try {
                        if (!data.email.trim() || !data.password || !data.password_confirmation) {
                            toast.error(EMPTY_CREDENTIALS_VALIDATION);
                        }

                        const response: Response = await fetchData(
                            REGISTER_PROFILE_API,
                            cleanedData
                        );
                        const {success, response: result} = await handleApiResponse<User>(response);

                        if (!success) {
                            toast.error(result?.message || REGISTRATION_FAIL);
                            return {success: false, response: result};
                        }

                        toast.success(result!.message);
                        return {success: true, response: result};
                    } catch (err: unknown) {
                        catchHandler(err);
                        return {success: false};
                    }
                },

                login: async (data: {
                    email: string;
                    password: string;
                }): Promise<{success: boolean; response?: ApiResponse<User>}> => {
                    try {
                        if (!data.email.trim() || !data.password.trim()) {
                            toast.error(EMPTY_CREDENTIALS_VALIDATION);
                        }

                        const response: Response = await fetchData(LOGIN_PROFILE_API, data);
                        const {success, response: result} = await handleApiResponse<User>(response);

                        if (!success) {
                            toast.error(result?.message || LOGIN_FAIL);
                            return {success: false, response: result};
                        }

                        if (!result!.data?.bearer_token) {
                            return {success: false};
                        }

                        localStorage.setItem(LOCALSTORAGE_BEARER_NAME, result!.data.bearer_token);

                        const language: string = String(result!.data.app_language).toLowerCase();
                        localStorage.setItem(LANGUAGE_STORAGE_NAME, language);
                        toast.success(result!.message);
                        await verifyAuthAndLoadUser();
                        return {success: true, response: result};
                    } catch (err: unknown) {
                        catchHandler(err);
                        return {success: false};
                    }
                },

                saveLanguageToUser: async (app_language: string) => {
                    try {
                        const language = app_language.toUpperCase();
                        const response = await fetchData(LANGUAGE_API, {app_language: language});

                        return await handleApiResponse<User>(response);
                    } catch (error) {
                        catchHandler(error);
                        return {success: false};
                    }
                },

                logout: async (): Promise<boolean> => {
                    try {
                        const response = await fetchData(LOGOUT_PROFILE_API, undefined);
                        const data: ApiResponse<User> = await response.json();

                        if (!response.ok) {
                            throw new Error(data.message || `${RES_STATUS} ${response.status}`);
                        }

                        toast.success(data.message);
                        localStorage.removeItem(LOCALSTORAGE_BEARER_NAME);
                        useAuthStore.getState().setIsAuthenticated(false);
                        useAuthStore.getState().setUser(null);

                        return true;
                    } catch (err: unknown) {
                        catchHandler(err);

                        return false;
                    }
                },
            },
        }),
        {
            name: 'AuthStore',
        }
    )
);

export type {AuthStore};
export {useAuthStore};
