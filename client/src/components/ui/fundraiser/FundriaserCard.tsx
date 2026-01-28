import {useTranslation} from 'react-i18next';
import noImage from '@/client/src/assets/images/no-image.png';

interface FundraiserCardProps {
    image: string;
    altName: string;
    eventTitle: string;
    current_total: number;
    goal_amount: number;
    currency_code: string;
}

function FundraiserCard({
    image,
    altName,
    eventTitle,
    current_total,
    goal_amount,
    currency_code,
}: FundraiserCardProps) {
    const {t} = useTranslation();

    const progressPercentage =
        goal_amount > 0 ? Math.min((current_total / goal_amount) * 100, 100) : 0;

    return (
        <div className="flex flex-col h-full bg-white border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 m-4 rounded-2xl overflow-hidden hover:-translate-y-1">
            <figure className="relative aspect-video overflow-hidden shrink-0">
                <img
                    className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-100"
                    src={image || noImage}
                    alt={altName}
                />
            </figure>

            <div className="p-6 flex flex-col flex-1">
                <h2 className="text-xl font-bold text-gray-800 mb-2 group-hover:text-orange-600 transition-colors">
                    {eventTitle}
                </h2>

                <div className="mt-auto pt-4 border-t border-gray-50">
                    <div className="mb-4">
                        <div className="flex justify-between items-end mb-1">
                            <span className="text-sm font-medium text-orange-600">
                                {progressPercentage.toFixed(0)}% {t('ui.page.fundraiser.reached')}
                            </span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2.5 overflow-hidden">
                            <div
                                className="bg-orange-600 h-full rounded-full transition-all duration-1000 ease-out"
                                style={{width: `${progressPercentage}%`}}
                            ></div>
                        </div>
                    </div>

                    <div className="flex justify-between">
                        <div>
                            <h3 className="text-lg">{t('ui.page.fundraiser.current_total')}</h3>
                            <div className="font-bold text-3xl">
                                {`${current_total} ${currency_code}`}
                            </div>
                        </div>
                        <div>
                            <h3 className="text-lg">{t('ui.page.fundraiser.goal_amount')}</h3>
                            <div className="font-bold text-xl">
                                {`${goal_amount} ${currency_code}`}
                            </div>
                        </div>
                    </div>
                    <button className="w-full bg-orange-600 hover:bg-orange-700 text-white font-semibold py-3 px-6 rounded-xl transition-colors shadow-lg shadow-orange-200 active:scale-95 mt-8">
                        {t('ui.page.fundraiser.donate')}
                    </button>
                </div>
            </div>
        </div>
    );
}

export default FundraiserCard;
