import {useTranslation} from 'react-i18next';
import {fetchData} from '@/client/src/utils/utils.ts';
import {useAuthStore} from '@/client/src/stores/authStore.ts';
import {useNavigate} from '@tanstack/react-router';
import {RES_STATUS} from '@common/constants/constants.ts';
import * as React from 'react';
import {toast} from 'react-toastify';
import {LOGIN} from '@common/constants/routeNames.ts';

interface PriceCardProps {
    title: string;
    description: string;
    price: number | string;
    isPushed?: boolean;
    isFree?: boolean;
}

function PriceCard({title, description, price, isPushed = false, isFree = false}: PriceCardProps) {
    const {t} = useTranslation();
    const isTextPrice: boolean = typeof price === 'string' && isNaN(Number(price));
    const {isAuthenticated, user, setUser} = useAuthStore();
    const navigate = useNavigate();
    const formattedCancelDate = user?.subscription_cancel_at
        ? new Date(user.subscription_cancel_at).toLocaleDateString()
        : null;

    const handleCheckout = async (): Promise<void> => {
        if (isPushed) return;

        if (!isAuthenticated) {
            return navigate({
                to: LOGIN,
                search: {
                    redirect: window.location.pathname,
                },
            });
        }

        try {
            const response: Response = await fetchData('/api/checkout-premium', undefined, {
                method: 'GET',
            });

            const json = await response.json();
            const targetUrl = json.data?.url || json.url;
            if (!targetUrl) {
                console.error('No URL found in response:', json);
            }
            window.location.href = targetUrl;
        } catch (err) {
            toast.error(t('general.unexpected_error'));
            console.error('Checkout error:', err);
        }
    };

    const handleCancel = async (e: React.MouseEvent<HTMLButtonElement>): Promise<void> => {
        e.stopPropagation();

        try {
            const response: Response = await fetchData(`/api/cancel-subscription`, undefined, {
                method: 'POST',
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || `${RES_STATUS} ${response.status}`);
            }

            if (user) {
                setUser({
                    ...user,
                    subscription_cancel_at: data.ends_at,
                });
            }
            const dateStr = new Date(data.ends_at).toLocaleDateString();
            toast.success(t('ui.page.membership.cancel_success', {dateStr: dateStr}));
        } catch (err: unknown) {
            toast.error(t('ui.page.membership.cancel_fail'));
            console.error('Cancellation failed:', err);
        }
    };

    const containerClasses = `
        flex-1 p-8 lg:p-12 flex flex-col items-center text-center transition-all duration-300 overflow-hidden
        ${
            isPushed
                ? 'bg-sky-300 border-2 border-solid border-black/20 shadow-inner translate-y-2 scale-[0.98]'
                : 'bg-sky-200 border-2 border-dotted border-black shadow-lg hover:shadow-2xl hover:-translate-y-1 cursor-pointer'
        }
    `;

    return (
        <div onClick={handleCheckout} className={containerClasses}>
            <h3 className={`text-2xl font-bold mb-4 ${isPushed ? 'text-black/60' : 'text-black'}`}>
                {t(title)}
            </h3>
            <p className={`mb-6 ${isPushed ? 'text-black/60' : 'text-black'}`}>{t(description)}</p>

            <div className="mt-auto pt-6">
                <div
                    className={`text-4xl font-extrabold tracking-tight ${isPushed ? 'text-slate-600' : 'text-slate-900'}`}
                >
                    {isTextPrice ? (
                        <span>{price}</span>
                    ) : (
                        <>
                            <span className="text-2xl mr-1">$</span>
                            <span>{price}</span>
                        </>
                    )}
                </div>
                {isPushed && !isFree && (
                    <div>
                        <span className="text-xs font-black uppercase mt-2 block text-black/40">
                            {t('ui.page.membership.current_selection')}
                        </span>
                        <div className="pt-4">
                            {formattedCancelDate ? (
                                <div className="p-2 bg-red-100/50 rounded-lg border border-red-200 text-red-700 text-sm font-semibold">
                                    {t('ui.page.membership.subscription_end', {
                                        cancelDate: formattedCancelDate,
                                    })}
                                </div>
                            ) : (
                                <button className="btn btn-soft btn-error" onClick={handleCancel}>
                                    {t('ui.page.membership.cancel_button')}
                                </button>
                            )}
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}

export default PriceCard;
