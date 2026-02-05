import {createFileRoute, Link, Outlet} from '@tanstack/react-router';
import {type AuthStore, useAuthStore} from '@/client/src/stores/authStore.ts';
import {redirect} from '@tanstack/react-router';
import {
    GET_CURRENT_PROFILE,
    LOGIN,
    ROUTE_PROFILE_DONATED,
    ROUTE_PROFILE_EVENTS,
    ROUTE_PROFILE_FUNDRAISERS,
    ROUTE_PROFILE_MARKED,
    ROUTE_PROFILE_TICKETS,
} from '@common/constants/routeNames.ts';
import {useTranslation} from 'react-i18next';

export const Route = createFileRoute('/_authenticated/profile')({
    beforeLoad: async ({location}): Promise<void> => {
        const authStore: AuthStore = useAuthStore.getState();

        if (!authStore.isAuthenticated) {
            throw redirect({
                to: LOGIN,
                search: {
                    redirect: location.href,
                },
            });
        }
    },
    component: RouteComponent,
});

function RouteComponent() {
    const {t} = useTranslation();

    const sideBar: {url: string; title: string}[] = [
        {url: GET_CURRENT_PROFILE, title: 'ui.page.profile.profile_info'},
        {url: ROUTE_PROFILE_TICKETS, title: 'ui.page.profile.tickets'},
        {url: ROUTE_PROFILE_DONATED, title: 'ui.page.profile.donations'},
        {url: ROUTE_PROFILE_MARKED, title: 'ui.page.profile.marked'},
        {url: ROUTE_PROFILE_EVENTS, title: 'ui.page.profile.events'},
        {url: ROUTE_PROFILE_FUNDRAISERS, title: 'ui.page.profile.fundraisers'},
    ];

    return (
        <div className="flex min-h-screen">
            <div className="w-64 bg-gray-500 p-4 flex flex-col gap-2">
                <h2 className="text-xl font-bold mb-4">{t('ui.page.profile.account')}</h2>
                {sideBar.map((item) => (
                    <Link
                        key={item.url}
                        to={item.url}
                        className="btn btn-ghost justify-start"
                        activeProps={{
                            className:
                                'underline decoration-2 underline-offset-4 bg-gray-600 text-white',
                        }}
                        activeOptions={{exact: true}}
                    >
                        {t(item.title)}
                    </Link>
                ))}
            </div>

            <div className="flex-1 p-8 bg-gray-300">
                <Outlet />
            </div>
        </div>
    );
}
