import {toast} from 'react-toastify';
import {
    APP_LANGUAGE_STORE,
    DEFAULT_APP_LANGUAGE,
    LANGUAGES_STORAGE_NAME,
    LAST_ROUTE_SESSION,
    LOCALSTORAGE_BEARER_NAME,
    RES_STATUS,
} from '@common/constants/constants.ts';
import type {User} from '../types/User.ts';
import type ApiResponse from '../types/ApiResponse';
import {useAuthStore} from '../stores/authStore';
import {ERROR, UNKNOWN_ERROR} from '@common/constants/errors.ts';
import {GET_CURRENT_PROFILE_API, LANGUAGE_API, ROOT} from '@common/constants/routeNames.ts';
import type {AnyRouter} from '@tanstack/react-router';

export function fetchData<T>(route: string, body: T, params: Partial<RequestInit> = {}) {
    const token: string = localStorage.getItem(LOCALSTORAGE_BEARER_NAME) ?? '';
    const appLanguage: string = localStorage.getItem(APP_LANGUAGE_STORE) ?? DEFAULT_APP_LANGUAGE;

    return fetch(route, {
        method: params?.method ?? 'POST',
        headers: {
            'X-Requested-With': 'XMLHttpRequest',
            Accept: 'application/json, text/plain, */*',
            'x-lang': appLanguage,
            Authorization: `Bearer ${token}`,
            ...(body instanceof FormData ? {} : {'Content-Type': 'application/json'}),
            ...params?.headers,
        },
        body: body instanceof FormData ? body : JSON.stringify(body),
        cache: params?.cache,
        credentials: params.credentials ?? 'include',
        integrity: params.integrity,
        keepalive: params.keepalive,
        mode: params?.mode,
        priority: params.priority,
        redirect: params.redirect,
        referrer: params.referrer,
        referrerPolicy: params.referrerPolicy,
        signal: params.signal,
        window: params.window,
    });
}

export async function verifyAuthAndLoadUser() {
    const token: string | null = localStorage.getItem(LOCALSTORAGE_BEARER_NAME);
    const isVerificationPage = window.location.pathname.includes('/verify-email');

    if (!token) {
        useAuthStore.getState().setIsAuthenticated(false);
        return;
    }

    try {
        const response = await fetchData(GET_CURRENT_PROFILE_API, undefined, {method: 'GET'});

        if (!response.ok) {
            if (!isVerificationPage) {
                localStorage.removeItem(LOCALSTORAGE_BEARER_NAME);
                useAuthStore.getState().setIsAuthenticated(false);
            } else {
                useAuthStore.getState().setIsAuthenticated(false);
            }
            return;
        }

        const data: ApiResponse<User> = await response.json();
        useAuthStore.getState().setUser(data.data ?? null);
        useAuthStore.getState().setIsAuthenticated(true);
    } catch (err) {
        if (!isVerificationPage) {
            localStorage.removeItem(LOCALSTORAGE_BEARER_NAME);
        }
        useAuthStore.getState().setIsAuthenticated(false);
    }
}

export async function initializeLanguages() {
    try {
        const response = await fetchData(LANGUAGE_API, undefined, {method: 'GET'});
        const result: ApiResponse<string[]> = await response.json();

        if (!response.ok) {
            throw new Error(result.message || `${RES_STATUS} ${response.status}`);
        }

        const languages = JSON.stringify(result.data);
        localStorage.setItem(LANGUAGES_STORAGE_NAME, languages);

        return true;
    } catch (err: unknown) {
        console.error(err);

        return false;
    }
}

export function catchHandler(err: unknown): void {
    if (err instanceof Error) {
        toast.error(err.message);
    } else {
        toast.error(UNKNOWN_ERROR);
    }
    console.error(ERROR, err);
    throw err;
}

export function cleanFormData<T extends Record<string, any>>(data: T): Partial<T> {
    return Object.entries(data).reduce((acc, [key, value]) => {
        if (value !== '' && value !== null && value !== undefined) {
            acc[key as keyof T] = value;
        }
        return acc;
    }, {} as Partial<T>);
}

export async function redirect(router: AnyRouter) {
    const lastRoute: string | null = sessionStorage.getItem(LAST_ROUTE_SESSION);

    await router.navigate({
        to: lastRoute ?? ROOT,
    });
}

export async function handleApiResponse<T>(
    response: Response
): Promise<{success: boolean; response?: ApiResponse<T>}> {
    const result: ApiResponse<T> = await response.json();

    if (!response.ok) {
        return {success: false, response: result};
    }

    return {success: true, response: result};
}
