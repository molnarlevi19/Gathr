import {createFileRoute} from '@tanstack/react-router';
import {type AuthStore, useAuthStore} from '@/client/src/stores/authStore.ts';
import {redirect} from '@tanstack/react-router';
import {LOGIN} from '@common/constants/routeNames.ts';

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
    return <div>Hello "/profile"!</div>;
}
