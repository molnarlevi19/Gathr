import {useTranslation} from 'react-i18next';

interface PriceCardProps {
    title: string;
    description: string;
    price: number | string;
}

function PriceCard({title, description, price}: PriceCardProps) {
    const {t} = useTranslation();
    const isTextPrice: boolean = typeof price === 'string' && isNaN(Number(price));

    return (
        <>
            <div className="flex-1 border-2 border-dotted border-black bg-sky-200 p-8 lg:p-12 hover:shadow-xl transition-all duration-300 overflow-hidden hover:-translate-y-1 flex flex-col items-center text-center hover:shadow-2xl transition-shadow">
                <h3 className="text-2xl font-bold mb-4 text-black">{t(title)}</h3>
                <p className="mb-6 text-black">{t(description)}</p>
                <div className="mt-auto pt-6">
                    <div className="text-4xl font-extrabold tracking-tight text-slate-900">
                        {isTextPrice ? (
                            <span>{price}</span>
                        ) : (
                            <>
                                <span className="text-2xl mr-1">$</span>
                                <span>{price}</span>
                            </>
                        )}
                    </div>
                </div>
            </div>
        </>
    );
}

export default PriceCard;
