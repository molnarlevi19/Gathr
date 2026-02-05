import {Link, useNavigate} from '@tanstack/react-router';
import {ROOT} from '@common/constants/routeNames.ts';
import {useAuthStore} from '@/client/src/stores/authStore.ts';
import defaultAvatar from '@/client/src/assets/images/profile/no-avatar.png';
import {useTranslation} from 'react-i18next';

function Avatar() {
    const {t} = useTranslation();
    const navigate = useNavigate();
    const {actions: authActions} = useAuthStore();

    const logout = async (): Promise<void> => {
        try {
            await authActions.logout();

            await navigate({to: ROOT});
        } catch (err: unknown) {
            console.error(err);
        }
    };

    return (
        <>
            <div className="dropdown dropdown-end">
                <div tabIndex={0} role="button" className="avatar m-1">
                    <div className="ring-offset-base-100 w-12 rounded-full ring-1 ring-offset-2 hover:opacity-80 transition-opacity">
                        <img src={defaultAvatar} alt="User Avatar" />
                    </div>
                </div>

                <ul
                    tabIndex={0}
                    className="dropdown-content menu bg-[#4a6fa5] rounded-box z-1 w-52 p-2 shadow mt-3 border border-base-200"
                >
                    <li>
                        <Link to="/profile">{t('label.profile')}</Link>
                    </li>
                    <hr className="my-1 border-base-200" />
                    <li>
                        <button onClick={logout}>{t('label.logout')}</button>
                    </li>
                </ul>
            </div>
        </>
    );
}

export default Avatar;
