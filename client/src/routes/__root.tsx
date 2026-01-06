import {createRootRoute, Outlet} from '@tanstack/react-router';
import {TanStackRouterDevtools} from '@tanstack/react-router-devtools';
import {ToastContainer} from 'react-toastify';
import NavBar from '@/client/src/components/ui/NavBar.tsx';
import Footer from '@/client/src/components/ui/Footer.tsx';

const RootLayout = () => (
    <div className="flex flex-col min-h-screen">
        <ToastContainer
            position="top-right"
            autoClose={5000}
            hideProgressBar={false}
            newestOnTop={false}
            closeOnClick
            rtl={false}
            pauseOnFocusLoss
            draggable
            pauseOnHover
            theme="light"
        />
        <NavBar />
        <hr />
        <main className="flex-1 bg-slate-50">
            <Outlet />
        </main>
        <Footer />
        <TanStackRouterDevtools />
    </div>
);

export const Route = createRootRoute({component: RootLayout});
