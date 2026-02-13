import {useTranslation} from 'react-i18next';
import {Check, MailCheck} from 'lucide-react';
import { useAuthStore } from '../../stores/authStore';
import {fetchData} from '@/client/src/utils/utils.ts';
import {toast} from 'react-toastify';
import {UNKNOWN_ERROR} from '@common/constants/errors.ts';
import {BASE_USER_API, SEND_VERIFY_EMAIL_API} from '@common/constants/routeNames.ts';

function VerifyEmailButton() {
    const {t} = useTranslation();
    const {user} = useAuthStore();
    const emailVerified = user?.email_verified;

    const sendVerifyEmail = async (): Promise<void> => {
        try {
            const response: Response = await fetchData(`${BASE_USER_API}${SEND_VERIFY_EMAIL_API}`, {
                to: user?.email,
            });

            if (!response.ok) {
                const errorJson = await response.json();
                toast.error(errorJson.message || UNKNOWN_ERROR);
                return;
            }

            const json = await response.json();
            toast.success(json.message);
        } catch (error) {
            console.error('Error during verifying email: ', error);
            toast.error(t('ui.page.verify_email.error_send'));
        }
    };

    return (
        <>
            <div className="pb-8">
                {emailVerified ? (
                    <div className="flex items-center gap-2 text-green-600">
                        <Check className="w-8 h-8" />
                        <span className="font-medium text-m">{t('ui.page.verify_email.verified')}</span>
                    </div>
                ) : (
                    <div>
                        <button
                            onClick={sendVerifyEmail}
                            className="cursor-pointer inline-flex items-center px-5 py-2.5 bg-orange-500 hover:bg-green-600 text-white text-sm font-medium rounded-lg transition-colors duration-200 ease-in-out shadow-sm"
                        >
                            <MailCheck />
                            <span className="pl-2">{t('ui.page.verify_email.resend_button')}</span>
                        </button>
                    </div>
                )}
            </div>
        </>
    );
}

export default VerifyEmailButton;
