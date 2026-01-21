import type {Event} from '@/client/src/types/Event.ts';
import {createFileRoute, Link, useNavigate} from '@tanstack/react-router';
import {useQuery} from '@tanstack/react-query';
import EventCard from '@/client/src/components/ui/EventCard.tsx';
import Pagination from '@/client/src/components/Pagination.tsx';
import FilterBar from '@/client/src/components/FilterBar.tsx';
import createEventQueryOptions from '@/client/src/queryOptions/createEventQueryOptions.ts';
import {LoaderCircle} from 'lucide-react';
import {EVENT_ID_ROUTE} from '@common/constants/routeNames.ts';
import {eventSearchSchema} from "@common/zod/zod.ts";
import NoContentEvents from "@/client/src/components/ui/NoContentEvents.tsx";
import {DEFAULT_PER_PAGE, DEFAULT_START_PAGE} from "@common/constants/constants.ts";
import {useTranslation} from "react-i18next";

export const Route = createFileRoute('/event/')({
    validateSearch: (search) => eventSearchSchema.parse(search),
    component: RouteComponent,
});

function RouteComponent() {
    const {t} = useTranslation();
    const searchParams = Route.useSearch();
    const navigate = useNavigate({from: Route.fullPath});

    const {data, isPending, isError} = useQuery(createEventQueryOptions(searchParams));

    const handleFilterUpdate = async (updates: Partial<typeof searchParams>) => {
        await navigate({
            search: (prev) => ({
                ...prev,
                ...updates,
                page: updates.page ?? DEFAULT_START_PAGE
            }),
            replace: true,
        });
    };

    if (isPending) {
        return (
            <div className="flex items-center justify-center h-screen">
                <LoaderCircle className="animate-spin text-cyan-500" size={48}/>
            </div>
        );
    }
    if (isError) return <span className="text-black">Error fetching events!</span>;

    const hasEvents = data && data.data.length > 0;
    return (
        <>
            <div className="bg-gray-200 min-h-screen">
                <div
                    className="flex justify-center items-center text-black bg-linear-to-b from-cyan-500 to-transparent p-8">
                    <FilterBar
                        filters={searchParams}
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
                                    setCurrentPage={(p: number) => handleFilterUpdate({page: p})}
                                />
                            </div>
                        </div>
                    </div>
                ) : (
                    <NoContentEvents
                        onClearFilters={() => handleFilterUpdate({
                            title: '',
                            category: '',
                            location: '',
                            start_date: '',
                            end_date: ''
                        })}
                    />
                )}
            </div>
        </>
    );
}
