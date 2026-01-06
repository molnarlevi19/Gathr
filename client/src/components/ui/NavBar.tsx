import {Link} from '@tanstack/react-router';
import {useAuthStore} from '@/client/src/stores/authStore.ts';
import {Route} from '@/client/src/routes/_guest/register.tsx';
import {
    LOGIN,
    ROOT,
    MEMBERSHIP_ROUTE,
    ABOUT_ROUTE,
    FUNDRAISER_ROUTE,
    EVENT_ROUTE,
} from '@common/constants/routeNames.ts';
import {
    ABOUT_NAVBAR,
    LOGIN_BUTTON,
    COMPANY_NAME,
    EVENTS,
    FUNDRAISING,
    LOGOUT,
    LOGOUT_LOADING,
    MEMBERSHIP,
} from '@common/constants/constants.ts';

function NavBar() {
    const navigate = Route.useNavigate();
    const {isAuthenticated, actions: authActions} = useAuthStore();

    const logout = async (): Promise<void> => {
        try {
            await authActions.logout();

            await navigate({to: ROOT});
        } catch (err: unknown) {
            console.error(err);
        }
    };

    return (
        <div className="navbar bg-[#4a6fa5] text-white shadow-md h-28 px-8 lg:px-12 items-center">
            <div className="flex-1">
                <Link
                    to={ROOT}
                    className="text-5xl font-sans font-normal text-white tracking-wide hover:opacity-90"
                >
                    {COMPANY_NAME}
                </Link>
            </div>
            <div className="flex items-center gap-8">
                <div className="hidden md:flex gap-8 text-xl font-medium text-white">
                    <Link to={EVENT_ROUTE} className="hover:text-cyan-200 transition-colors">
                        {EVENTS}
                    </Link>
                    <Link to={FUNDRAISER_ROUTE} className="hover:text-cyan-200 transition-colors">
                        {FUNDRAISING}
                    </Link>
                    <Link to={MEMBERSHIP_ROUTE} className="hover:text-cyan-200 transition-colors">
                        {MEMBERSHIP}
                    </Link>
                    <Link to={ABOUT_ROUTE} className="hover:text-cyan-200 transition-colors">
                        {ABOUT_NAVBAR}
                    </Link>
                </div>
                {isAuthenticated ? (
                    <button
                        onClick={logout}
                        disabled={!isAuthenticated}
                        className="btn bg-cyan-400 hover:bg-cyan-500 border-none text-white text-lg font-normal px-8 h-12 min-h-[3rem] rounded shadow-sm ml-4"
                    >
                        {isAuthenticated ? LOGOUT : LOGOUT_LOADING}
                    </button>
                ) : (
                    <Link
                        to={LOGIN}
                        className="btn bg-cyan-400 hover:bg-cyan-500 border-none text-white text-lg font-normal px-8 h-12 min-h-[3rem] rounded shadow-sm ml-4"
                    >
                        {LOGIN_BUTTON}
                    </Link>
                )}
            </div>
        </div>
    );
}

export default NavBar;
