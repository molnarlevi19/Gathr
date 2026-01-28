import type {Fundraiser} from '@/client/src/types/Fundraiser.ts';
import {createFileRoute, Link} from '@tanstack/react-router';
import {useQuery} from '@tanstack/react-query';
import Pagination from '@/client/src/components/Pagination.tsx';
import FilterBar from '@/client/src/components/FilterBar.tsx';
import {LoaderCircle} from 'lucide-react';
import {EVENT_ID_ROUTE} from '@common/constants/routeNames.ts';
import {DEFAULT_PER_PAGE} from '@common/constants/constants.ts';
import {useTranslation} from 'react-i18next';
import {type FundraiserSearch, fundraiserSearchSchema} from '@common/zod/zod.ts';
import createFundraiserQueryOptions from '../../queryOptions/fundraiser/createFundraiserQueryOptions';
import FundraiserCard from '@/client/src/components/ui/fundraiser/FundriaserCard.tsx';
import {useFilterUpdate} from '@/client/src/hooks/useFilterUpdate.ts';
import {fundraiserFilterFields} from '@/client/src/config/SearchFilterConfigs.ts';
import NoContent from '../../components/NoContent';

export const Route = createFileRoute('/fundraiser/')({
    validateSearch: (search) => fundraiserSearchSchema.parse(search),
    component: RouteComponent,
});

function RouteComponent() {
    const {t} = useTranslation();
    const searchParams: FundraiserSearch = Route.useSearch();

    const {data, isPending, isError} = useQuery(createFundraiserQueryOptions(searchParams));

    const handleFilterUpdate: (updates: Partial<FundraiserSearch>) => Promise<void> =
        useFilterUpdate<FundraiserSearch>();

    if (isPending) {
        return (
            <div className="flex items-center justify-center h-screen">
                <LoaderCircle className="animate-spin text-cyan-500" size={48} />
            </div>
        );
    }
    if (isError) return <span className="text-black">Error fetching fundraisers!</span>;

    const hasFundraisers: boolean = data && data.data.length > 0;
    return (
        <>
            <div className="bg-gray-200 min-h-screen">
                <div className="flex justify-center items-center text-black bg-linear-to-b from-green-600 to-transparent p-8">
                    <FilterBar
                        filters={searchParams}
                        fields={fundraiserFilterFields}
                        onUpdate={handleFilterUpdate}
                    />
                </div>
                <div className="text-center m-8">
                    <h2 className="text-6xl text-slate-800">{t('label.events_upper')}</h2>
                </div>
                {hasFundraisers ? (
                    <div className="text-black">
                        <div className="max-w-6xl mx-auto px-8 pb-12">
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                {data.data.map((item: Fundraiser) => (
                                    <Link
                                        key={item.id}
                                        to={EVENT_ID_ROUTE}
                                        params={{eventId: item.id.toString()}}
                                        className="text-sm font-medium text-[#4a6fa5] hover:text-cyan-600 transition-colors"
                                    >
                                        <FundraiserCard
                                            image={item.image}
                                            altName={item.title}
                                            eventTitle={item.title}
                                            current_total={item.current_total}
                                            goal_amount={item.goal_amount}
                                            currency_code={item.currency_code}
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
                        title={'ui.page.fundraiser.no_content_title'}
                        description={'ui.page.fundraiser.no_content_desc'}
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
