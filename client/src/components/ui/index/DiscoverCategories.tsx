import {Link} from '@tanstack/react-router';
import sport from '@/client/src/assets/images/event_types/sport.jpg';
import concert from '@/client/src/assets/images/event_types/concert.jpg';
import corporate from '@/client/src/assets/images/event_types/corporate.jpg';
import fundraiser from '@/client/src/assets/images/event_types/fundraiser.png';
import education from '@/client/src/assets/images/event_types/education.jpg';
import entertainment from '@/client/src/assets/images/event_types/entertainment.jpg';
import {useTranslation} from 'react-i18next';
import {EVENT_ROUTE, FUNDRAISER_ROUTE} from '@common/constants/routeNames.ts';

const CATEGORIES = [
    {title: 'ui.page.index.sport', img: sport, link: EVENT_ROUTE},
    {title: 'ui.page.index.concerts', img: concert, link: EVENT_ROUTE},
    {title: 'ui.page.index.corporate', img: corporate, link: EVENT_ROUTE},
    {title: 'ui.page.index.fundraisers', img: fundraiser, link: FUNDRAISER_ROUTE},
    {title: 'ui.page.index.education', img: education, link: EVENT_ROUTE},
    {title: 'ui.page.index.entertainment', img: entertainment, link: EVENT_ROUTE},
];

const DiscoverCategories = () => {
    const {t} = useTranslation();

    return (
        <section className="bg-cyan-500">
            <div>
                <h1 className="text-center text-4xl lg:text-6xl drop-shadow-xl font-sans p-16 text-white">
                    {t('ui.page.index.let_discover')}
                </h1>
            </div>

            <div className="max-w-6xl mx-auto pb-16 px-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {CATEGORIES.map((item, index) => (
                        <Link
                            key={index}
                            to={item.link}
                            className="group relative block aspect-[4/3] overflow-hidden rounded-3xl shadow-lg"
                        >
                            <img
                                src={item.img}
                                alt={item.title}
                                className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                            />
                            <div className="absolute inset-0 bg-black/40 transition-opacity duration-300 group-hover:bg-black/50" />

                            <div className="relative flex h-full items-center justify-center p-6">
                                <h5 className="text-center text-2xl md:text-3xl font-bold text-white tracking-wide">
                                    {t(item.title)}
                                </h5>
                            </div>
                        </Link>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default DiscoverCategories;
