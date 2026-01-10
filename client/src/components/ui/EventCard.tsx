import {useTranslation} from 'react-i18next';

interface EventCardProps {
    image: string;
    altName: string;
    eventTitle: string;
    eventDescription: string;
}

function EventCard({image, altName, eventTitle, eventDescription}: EventCardProps) {
    const {t} = useTranslation();

    return (
        <div className="flex flex-col bg-white border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 m-4 rounded-2xl overflow-hidden hover:-translate-y-1">
            <figure className="relative aspect-video overflow-hidden">
                <img
                    className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-100"
                    src={image}
                    alt={altName}
                />
            </figure>

            <div className="p-6 flex flex-col flex-1">
                <h2 className="text-xl font-bold text-gray-800 mb-2 group-hover:text-orange-600 transition-colors">
                    {eventTitle}
                </h2>
                <p className="text-gray-500 text-sm leading-relaxed mb-6 flex-1">
                    {eventDescription}
                </p>

                <div className="mt-auto pt-4 border-t border-gray-50">
                    <button className="w-full bg-orange-600 hover:bg-orange-700 text-white font-semibold py-3 px-6 rounded-xl transition-colors shadow-lg shadow-orange-200 active:scale-95">
                        {t('ui.page.index.get_ticket')}
                    </button>
                </div>
            </div>
        </div>
    );
}

export default EventCard;
