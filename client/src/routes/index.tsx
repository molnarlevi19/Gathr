import {createFileRoute} from '@tanstack/react-router';
import {
    EVENT_CREATE_ROUTE,
    EVENT_ROUTE,
    FUNDRAISER_ROUTE,
    MEMBERSHIP_ROUTE,
    ROOT,
} from '@common/constants/routeNames.ts';
import AutoPlay from '@/client/src/components/ui/index/AutoplaySlider.tsx';
import noImage from '@/client/src/assets/images/no-image.png';
import EventCard from '@/client/src/components/ui/EventCard.tsx';
import DiscoverCategories from '@/client/src/components/ui/index/DiscoverCategories.tsx';
import NavigateButton from '@/client/src/components/NavigateButton.tsx';
import {useTranslation} from 'react-i18next';

export const Route = createFileRoute(ROOT)({
    component: RouteComponent,
});

function RouteComponent() {
    const {t} = useTranslation();

    const topEvents = [
        {
            image: noImage,
            altName: 'top-event',
            eventTitle: 'Top event title',
            eventDescription: 'Top event description',
            eventCategory: 'Cultural',
        },
        {
            image: noImage,
            altName: 'top-event',
            eventTitle: 'Top event title',
            eventDescription: 'Top event description',
            eventCategory: 'Cultural',
        },
        {
            image: noImage,
            altName: 'top-event',
            eventTitle: 'Top event title',
            eventDescription: 'Top event description',
            eventCategory: 'Cultural',
        },
    ];

    return (
        <div className="min-h-screen">
            <div className="bg-cyan-500">
                <div>
                    <h1 className="text-center text-4xl lg:text-6xl drop-shadow-xl font-sans pt-16">
                        {t('ui.page.index.main')}
                    </h1>
                </div>
                <div className="w-xl mx-auto">
                    <p className="text-center text-2xl w-xl p-12">{t('ui.page.index.tag')}</p>
                </div>
                <div className="flex flex-wrap justify-center gap-4 max-w-6xl mx-auto pb-12 px-4">
                    <NavigateButton title="ui.page.index.find_event" to={EVENT_ROUTE} />
                    <NavigateButton title="ui.page.index.create_event" to={EVENT_CREATE_ROUTE} />
                    <NavigateButton title="ui.page.index.fundraiser" to={FUNDRAISER_ROUTE} />
                    <NavigateButton title="ui.page.index.membership" to={MEMBERSHIP_ROUTE} />
                </div>
            </div>

            <div className="bg-cyan-800 pt-2">
                <div>
                    <AutoPlay />
                </div>
            </div>

            <div className="p-2">
                <div>
                    <h1 className="text-center text-4xl lg:text-6xl text-black drop-shadow-xl font-sans pt-16">
                        {t('ui.page.index.top_events')}
                    </h1>
                </div>

                <div className="flex flex-wrap justify-center gap-4 p-32">
                    {topEvents.map((item, index) => (
                        <EventCard
                            key={index}
                            image={item.image}
                            altName={item.altName}
                            eventTitle={item.eventTitle}
                            eventDescription={item.eventDescription}
                            eventCategory={item.eventCategory}
                        />
                    ))}
                </div>
            </div>

            <div className="bg-cyan-500">
                <DiscoverCategories />
            </div>
        </div>
    );
}
