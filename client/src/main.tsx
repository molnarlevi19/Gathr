import {StrictMode} from 'react';
import './index.css';
import ReactDOM from 'react-dom/client';
import '../i18n/index';
import {routeTree} from './routeTree.gen';
import {createRouter, RouterProvider} from '@tanstack/react-router';

const router = createRouter({routeTree});

declare module '@tanstack/react-router' {
    interface Register {
        router: typeof router;
    }
}
const rootElement = document.getElementById('root')!;
const root = ReactDOM.createRoot(rootElement);

root.render(
    <StrictMode>
        <RouterProvider router={router}/>
    </StrictMode>
);
