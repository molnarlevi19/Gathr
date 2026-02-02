import type {Event} from '@/client/src/types/Event.ts';
import {createFileRoute, Link} from '@tanstack/react-router';
import {useQuery} from '@tanstack/react-query';
import EventCard from '@/client/src/components/ui/EventCard.tsx';
import Pagination from '@/client/src/components/Pagination.tsx';
import FilterBar from '@/client/src/components/FilterBar.tsx';
import createEventQueryOptions from '@/client/src/queryOptions/createEventQueryOptions.ts';
import {LoaderCircle} from 'lucide-react';
import {EVENT_ID_ROUTE} from '@common/constants/routeNames.ts';
import {type EventSearch, eventSearchSchema} from '@common/zod/zod.ts';
import {DEFAULT_PER_PAGE} from '@common/constants/constants.ts';
import {useTranslation} from 'react-i18next';
import {useFilterUpdate} from '@/client/src/hooks/useFilterUpdate.ts';
import {eventFilterFields} from '@/client/src/config/SearchFilterConfigs.ts';
import createEventCategoryQueryOptions from '@/client/src/queryOptions/createEventCategoryQueryOptions.ts';
import createEventLocationQueryOptions from '@/client/src/queryOptions/createEventLocationQueryOptions.ts';
import {useMemo} from 'react';
import NoContent from '@/client/src/components/NoContent.tsx';

export const Route = createFileRoute('/event/')({
    validateSearch: (search) => eventSearchSchema.parse(search),
    component: RouteComponent,
});

function RouteComponent() {
    const {t} = useTranslation();
    const searchParams: EventSearch = Route.useSearch();

    const {data, isPending, isError} = useQuery(createEventQueryOptions(searchParams));
    const {data: categories} = useQuery(createEventCategoryQueryOptions());
    const {data: locations} = useQuery(createEventLocationQueryOptions());

    const handleFilterUpdate: (updates: Partial<EventSearch>) => Promise<void> =
        useFilterUpdate<EventSearch>();

    const populatedFilterFields = useMemo(() => {
        return eventFilterFields.map((field) => {
            if (field.name === 'category') {
                return {...field, options: categories || []};
            }
            if (field.name === 'location') {
                return {...field, options: locations || []};
            }
            return field;
        });
    }, [categories, locations]);

    if (isPending) {
        return (
            <div className="flex items-center justify-center h-screen">
                <LoaderCircle className="animate-spin text-cyan-500" size={48} />
            </div>
        );
    }
    if (isError) return <span className="text-black">Error fetching events!</span>;

    const hasEvents: boolean = data && data.data.length > 0;
    return (
        <>
            <div className="bg-gray-200 min-h-screen">
                <div className="flex justify-center items-center text-black bg-linear-to-b from-cyan-500 to-transparent p-8">
                    <FilterBar
                        filters={searchParams}
                        fields={populatedFilterFields}
                        onUpdate={handleFilterUpdate}
                    />
                </div>
                <div className="text-center m-8">
                    <h2 className="text-6xl text-slate-800">{t('label.events_upper')}</h2>
                </div>
                {hasEvents ? (
                    <div className="text-black">
                        <div className="max-w-6xl mx-auto px-8 pb-12">
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                {data.data.map((item: Event) => (
                                    <Link
                                        key={item.id}
                                        to={EVENT_ID_ROUTE}
                                        params={{eventId: item.id.toString()}}
                                        className="text-sm font-medium text-[#4a6fa5] hover:text-cyan-600 transition-colors"
                                    >
                                        <EventCard
                                            image={item.image}
                                            altName={item.title}
                                            eventTitle={item.title}
                                            eventDescription={item.description}
                                            eventCategory={item.category}
                                        />
                                    </Link>
                                ))}
                            </div>

                            <div className="pt-8">
                                <Pagination
                                    perPage={DEFAULT_PER_PAGE}
                                    total={data?.total || 0}
                                    currentPage={searchParams.page}
                                    setCurrentPage={(page: number): Promise<void> =>
                                        handleFilterUpdate({page: page})
                                    }
                                />
                            </div>
                        </div>
                    </div>
                ) : (
                    <NoContent
                        title={'ui.page.event.no_content_title'}
                        description={'ui.page.event.no_content_desc'}
                        onClearFilters={(): Promise<void> =>
                            handleFilterUpdate({
                                title: '',
                                start_date: '',
                                end_date: '',
                            })
                        }
                    />
                )}
            </div>
        </>
    );
}
