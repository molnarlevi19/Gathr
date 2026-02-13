import {createFileRoute, redirect} from '@tanstack/react-router';
import {XCircle, AlertCircle, CheckCircle2, Clock} from 'lucide-react';
import Cookies from 'js-cookie';
import {ROOT} from '@common/constants/routeNames.ts';
import {EMAIL_COOKIE_NAME, EMAIL_SUCCESS} from '@common/constants/constants.ts';
import {useTranslation} from 'react-i18next';

export const Route = createFileRoute('/verify-email/error')({
    loader: () => {
        const status: string | undefined = Cookies.get(EMAIL_COOKIE_NAME);
        if (!status || status === EMAIL_SUCCESS) {
            throw redirect({to: ROOT});
        }
        Cookies.remove(EMAIL_COOKIE_NAME);
        return {status};
    },
    component: ErrorPage,
});

function ErrorPage() {
    const {t} = useTranslation();
    const {status} = Route.useLoaderData();

    const errorDetails = {
        ALREADY_VERIFIED: {
            title: t('ui.page.verify_email.error.verified_title'),
            message: t('ui.page.verify_email.error.verified_desc'),
            icon: <CheckCircle2 className="w-16 h-16 text-blue-500"/>,
            borderColor: 'border-blue-500',
        },
        INVALID_TOKEN: {
            title: t('ui.page.verify_email.error.link_expired_title'),
            message: t('ui.page.verify_email.error.link_expired_desc'),
            icon: <XCircle className="w-16 h-16 text-red-500"/>,
            borderColor: 'border-red-500',
        },
        USER_NOT_FOUND: {
            title: t('ui.page.verify_email.error.not_found_title'),
            message: t('ui.page.verify_email.error.not_found_desc'),
            icon: <AlertCircle className="w-16 h-16 text-amber-500"/>,
            borderColor: 'border-amber-500',
        },
        SERVER_ERROR: {
            title: t('ui.page.verify_email.error.system_error_title'),
            message: t('ui.page.verify_email.error.system_error_desc'),
            icon: <AlertCircle className="w-16 h-16 text-gray-500"/>,
            borderColor: 'border-gray-500',
        },
        EXPIRED_TOKEN: {
            title: t('ui.page.verify_email.error.token_exp_title'),
            message: t('ui.page.verify_email.error.token_exp_desc'),
            icon: <Clock className="w-16 h-16 text-orange-500"/>,
            borderColor: 'border-orange-500',
        },
        default: {
            title: t('ui.page.verify_email.error.verification_fail_title'),
            message: t('ui.page.verify_email.error.verification_fail_desc'),
            icon: <XCircle className="w-16 h-16 text-red-500"/>,
            borderColor: 'border-red-500',
        },
    };

    const content = errorDetails[status as keyof typeof errorDetails] || errorDetails.default;

    return (
        <div className="flex flex-col items-center justify-center bg-gray-50 px-4 pt-8">
            <div
                className="max-w-md w-full bg-white p-8 rounded-xl shadow-lg text-center space-y-6 border-t-4 border-red-500">
                <div className="flex justify-center">{content.icon}</div>

                <div className="space-y-2">
                    <h1 className="text-2xl font-bold text-gray-900">{content.title}</h1>
                    <p className="text-gray-600">{content.message}</p>
                </div>
            </div>
        </div>
    );
}
