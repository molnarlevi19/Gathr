import {Link, useNavigate} from '@tanstack/react-router';
import {useAuthStore} from '@/client/src/stores/authStore.ts';
import {
    LOGIN,
    ROOT,
    MEMBERSHIP_ROUTE,
    ABOUT_ROUTE,
    FUNDRAISER_ROUTE,
    EVENT_ROUTE,
} from '@common/constants/routeNames.ts';
import {
    COMPANY_NAME,
    LANGUAGE_STORAGE_NAME,
    LANGUAGES_STORAGE_NAME,
} from '@common/constants/constants.ts';
import {useTranslation} from 'react-i18next';
import * as React from 'react';
import {useEffect, useMemo} from 'react';
import {toast} from 'react-toastify';

function NavBar() {
    const {t, i18n} = useTranslation();
    const navigate = useNavigate();
    const {isAuthenticated, user, actions: authActions} = useAuthStore();
    const currentLang: string = i18n.language?.toLowerCase();

    useEffect(() => {
        if (user?.app_language) {
            const userLang: string = user.app_language.toLowerCase();
            if (userLang !== currentLang) {
                i18n.changeLanguage(userLang);
            }
        }
    }, [user?.id]);

    const logout = async (): Promise<void> => {
        try {
            await authActions.logout();

            await navigate({to: ROOT});
        } catch (err: unknown) {
            console.error(err);
        }
    };

    const availableLanguages = useMemo(() => {
        const rawData = localStorage.getItem(LANGUAGES_STORAGE_NAME);
        if (!rawData) return [];

        try {
            const parsed = JSON.parse(rawData);
            const languages = parsed?.state?.languages || parsed?.data || parsed || [];
            return Array.isArray(languages) ? languages : [];
        } catch (e) {
            console.error('Error parsing languages:', e);
            return [];
        }
    }, []);

    const selectLanguage = async (e: React.ChangeEvent<HTMLSelectElement>) => {
        const selected: string = e.target.value;
        const normalized: string = selected.toLowerCase();
        localStorage.setItem(LANGUAGE_STORAGE_NAME, normalized);
        await i18n.changeLanguage(normalized);

        if (isAuthenticated) {
            await handleLanguageUpdate(normalized);
        }
    };

    const handleLanguageUpdate = async (app_language: string) => {
        try {
            const result = await authActions.saveLanguageToUser(app_language);

            if (result && result.success) {
                toast.success(t('auth.user.update_language_success'));
            } else {
                toast.error(t('auth.user.update_language_fail'));
            }
        } catch (error) {
            console.error(error);
            toast.error(t('general.unexpected_error'));
        }
    };

    return (
        <div className="navbar bg-[#4a6fa5] text-white shadow-md h-28 px-8 lg:px-12 items-center">
            <div className="flex-1">
                <Link
                    to={ROOT}
                    className="text-5xl font-sans font-normal text-white tracking-wide hover:opacity-90"
                >
                    {COMPANY_NAME}
                </Link>
            </div>
            <div className="flex items-center gap-8">
                <div className="hidden md:flex gap-8 text-xl font-medium text-white">
                    <Link
                        to={EVENT_ROUTE}
                        search={{page: 1}}
                        className="hover:text-cyan-200 transition-colors"
                    >
                        {t('label.events')}
                    </Link>
                    <Link
                        to={FUNDRAISER_ROUTE}
                        search={{page: 1}}
                        className="hover:text-cyan-200 transition-colors"
                    >
                        {t('label.fundraising')}
                    </Link>
                    <Link to={MEMBERSHIP_ROUTE} className="hover:text-cyan-200 transition-colors">
                        {t('label.membership')}
                    </Link>
                    <Link to={ABOUT_ROUTE} className="hover:text-cyan-200 transition-colors">
                        {t('label.about_us')}
                    </Link>
                </div>
                {isAuthenticated ? (
                    <button
                        onClick={logout}
                        disabled={!isAuthenticated}
                        className="btn bg-cyan-400 hover:bg-cyan-500 border-none text-white text-lg font-normal px-8 h-12 min-h-12 rounded shadow-sm ml-4"
                    >
                        {isAuthenticated ? t('label.logout') : t('label.logout_loading')}
                    </button>
                ) : (
                    <Link
                        to={LOGIN}
                        className="btn bg-cyan-400 hover:bg-cyan-500 border-none text-white text-lg font-normal px-8 h-12 min-h-12 rounded shadow-sm ml-4"
                    >
                        {t('label.login')}
                    </Link>
                )}
                <div>
                    <select
                        value={currentLang}
                        className="select bg-cyan-700"
                        onChange={selectLanguage}
                    >
                        {availableLanguages.map((language, index) => (
                            <option key={language || index} value={language.toLowerCase()}>
                                {language}
                            </option>
                        ))}
                    </select>
                </div>
            </div>
        </div>
    );
}

export default NavBar;
