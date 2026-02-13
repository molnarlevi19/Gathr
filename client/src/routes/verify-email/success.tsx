import {createFileRoute, Link, redirect} from '@tanstack/react-router';
import {CheckCircle2} from 'lucide-react';
import {LOGIN, ROOT} from '@common/constants/routeNames.ts';
import Cookies from 'js-cookie';
import {useEffect, useState} from 'react';
import {
    BROADCAST_NAME,
    BROADCAST_UPDATE,
    EMAIL_COOKIE_NAME,
    EMAIL_SUCCESS,
    LOCALSTORAGE_BEARER_NAME
} from "@common/constants/constants.ts";
import {useTranslation} from "react-i18next";

export const Route = createFileRoute('/verify-email/success')({
    loader: () => {
        const status: string | undefined = Cookies.get(EMAIL_COOKIE_NAME);
        if (status !== EMAIL_SUCCESS) {
            throw redirect({to: ROOT});
        }
        Cookies.remove(EMAIL_COOKIE_NAME);
    },
    component: SuccessPage,
});

function SuccessPage() {
    const {t} = useTranslation();
    const [isLoggedIn, setIsLoggedIn] = useState(false);

    useEffect(() => {
        const token: string | null = localStorage.getItem(LOCALSTORAGE_BEARER_NAME);
        if (token) setIsLoggedIn(true);

        const channel = new BroadcastChannel(BROADCAST_NAME);
        channel.postMessage({
            action: BROADCAST_UPDATE,
            content: t('ui.page.verify_email.success.email_verified'),
        });

        return () => {
            channel.close();
        };
    }, []);

    return (
        <div className="flex flex-col items-center justify-center pt-8 bg-gray-50 px-4">
            <div className="max-w-md w-full bg-white p-8 rounded-xl shadow-lg text-center space-y-6">
                <div className="flex justify-center">
                    <CheckCircle2 className="w-16 h-16 text-green-500" />
                </div>

                <div className="space-y-2">
                    <h1 className="text-2xl font-bold text-gray-900">{t('ui.page.verify_email.success.title')}</h1>
                    <p className="text-gray-600">
                        {t('ui.page.verify_email.success.desc')}
                    </p>
                </div>

                <div className="pt-4">
                    {isLoggedIn ? (
                        <Link to={ROOT}>{t('ui.page.verify_email.success.go_dashboard')}</Link>
                    ) : (
                        <Link to={LOGIN}>{t('ui.page.verify_email.success.go_login')}</Link>
                    )}
                    <p className="text-m text-gray-400">
                        {t('ui.page.verify_email.success.other_tab')}
                    </p>
                </div>
            </div>
        </div>
    );
}
