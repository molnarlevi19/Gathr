import {createFileRoute} from '@tanstack/react-router';
import PriceCard from '@/client/src/components/PriceCard.tsx';
import {MEMBERSHIP_ROUTE} from '@common/constants/routeNames.ts';
import {useTranslation} from 'react-i18next';
import {PREMIUM_PRICE} from '@common/constants/constants.ts';
import {type AuthStore, useAuthStore} from '@/client/src/stores/authStore.ts';
import type {User} from '@/client/src/types/User.ts';

export const Route = createFileRoute(MEMBERSHIP_ROUTE)({
    component: RouteComponent,
});

function RouteComponent() {
    const {t} = useTranslation();
    const premium: boolean | undefined = useAuthStore(
        (state: AuthStore): User | null => state.user
    )?.premium;

    return (
        <div className="max-w-7xl mx-auto px-6 py-12 lg:py-24 font-sans">
            <div className="text-center mb-16">
                <h1 className="text-4xl lg:text-6xl font-black text-black drop-shadow-xl mb-6">
                    {t('ui.page.membership.main_tag')}
                </h1>
                <h5 className="text-xl lg:text-2xl text-gray-700 max-w-3xl mx-auto">
                    {t('ui.page.membership.secondary_tag')}
                </h5>
            </div>
            <div className="flex flex-col lg:flex-row gap-8 justify-center items-stretch">
                <PriceCard
                    title="ui.page.membership.starter_title"
                    description="ui.page.membership.starter_desc"
                    price="FREE"
                    isPushed={true}
                    isFree={true}
                />
                <PriceCard
                    title="ui.page.membership.premium_title"
                    description="ui.page.membership.pro_desc"
                    price={PREMIUM_PRICE}
                    isPushed={premium}
                    isFree={false}
                />
            </div>
        </div>
    );
}
