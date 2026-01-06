import {createFileRoute, redirect, Outlet} from '@tanstack/react-router';
import {type AuthStore, useAuthStore} from '@/client/src/stores/authStore.ts';
import {LOGIN} from '@common/constants/routeNames.ts';

export const Route = createFileRoute('/_authenticated')({
    beforeLoad: async ({location}) => {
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
    component: () => <Outlet />,
});
