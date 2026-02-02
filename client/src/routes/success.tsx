import {createFileRoute, Link, redirect} from '@tanstack/react-router';
import {Check} from 'lucide-react';
import {fetchData} from '@/client/src/utils/utils.ts';
import {ROOT, VERIFY_SESSION_API_ROUTE} from '@common/constants/routeNames.ts';
import {useTranslation} from 'react-i18next';
import {toast} from 'react-toastify';
import i18n from 'i18next';

type SuccessSearch = {
    session_id?: string;
};

export const Route = createFileRoute('/success')({
    validateSearch: (search: Record<string, unknown>): SuccessSearch => {
        return {
            session_id: search.session_id as string | undefined,
        };
    },

    loader: async ({location}) => {
        const search: SuccessSearch = location.search;
        if (!search.session_id) {
            throw redirect({to: ROOT});
        }

        try {
            const response = await fetchData(
                `${VERIFY_SESSION_API_ROUTE}?session_id=${search.session_id}`,
                undefined,
                {method: 'GET'}
            );

            if (!response.ok) {
                toast.error(i18n.t('general.payment_fail'));
            }
            const data = await response.json();
            if (data.valid !== true) {
                toast.error(i18n.t('general.payment_fail'));
            }

            return {valid: true};
        } catch (err: unknown) {
            console.error('Success Page Loader Error:', err);
            throw redirect({
                to: ROOT,
            });
        }
    },
    component: SuccessPage,
});

function SuccessPage() {
    const {t} = useTranslation();

    return (
        <div className="flex items-center justify-center bg-gray-50 p-16">
            <div className="max-w-md w-full bg-white rounded-xl shadow-lg p-8 text-center">
                <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-green-100">
                    <Check size={36} className="text-green-600" />
                </div>

                <h1 className="text-2xl font-bold text-gray-900 mb-2">
                    {t('general.payment_success')}
                </h1>

                <p className="text-gray-600 mb-6">{t('ui.page.membership.upgrade')}</p>

                <div className="space-y-3">
                    <Link
                        to={ROOT}
                        className="block w-full py-3 px-4 bg-indigo-600 hover:bg-indigo-700 text-white font-medium rounded-lg transition-colors duration-200"
                    >
                        {t('ui.page.membership.go_main_page')}
                    </Link>
                </div>
            </div>
        </div>
    );
}
