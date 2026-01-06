import {createFileRoute, Outlet, redirect} from '@tanstack/react-router';
import {type AuthStore, useAuthStore} from '@/client/src/stores/authStore.ts';
import {ROOT} from '@common/constants/routeNames.ts';

export const Route = createFileRoute('/_guest')({
    beforeLoad: async () => {
        const authStore: AuthStore = useAuthStore.getState();

        if (authStore.isAuthenticated) {
            throw redirect({
                to: ROOT,
            });
        }
    },
    component: () => <Outlet />,
});
