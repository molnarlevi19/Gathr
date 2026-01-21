import {StrictMode} from 'react';
import './index.css';
import ReactDOM from 'react-dom/client';
import '../i18n/index';
import {routeTree} from './routeTree.gen';
import {createRouter, RouterProvider} from '@tanstack/react-router';
import {LAST_ROUTE_SESSION} from '@common/constants/constants.ts';
import {LOGIN, REGISTER} from '@common/constants/routeNames.ts';
import {verifyAuthAndLoadUser, initializeLanguages} from '@/client/src/utils/utils.ts';
import {QueryClient, QueryClientProvider} from '@tanstack/react-query';

const router = createRouter({
    routeTree,
});

router.history.subscribe(({location}) => {
    if (location.pathname !== LOGIN && location.pathname !== REGISTER) {
        sessionStorage.setItem(LAST_ROUTE_SESSION, location.href);
    }
});

const queryClient = new QueryClient();
await verifyAuthAndLoadUser();
await initializeLanguages();

declare module '@tanstack/react-router' {
    interface Register {
        router: typeof router;
    }
}
const rootElement = document.getElementById('root')!;
const root = ReactDOM.createRoot(rootElement);

root.render(
    <StrictMode>
        <QueryClientProvider client={queryClient}>
            <RouterProvider router={router} />
        </QueryClientProvider>
    </StrictMode>
);
