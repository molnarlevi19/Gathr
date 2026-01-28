import {fetchData} from '@/client/src/utils/utils.ts';
import {QUERY_KEY_FUNDRAISERS} from '@common/constants/constants.ts';
import {queryOptions} from '@tanstack/react-query';
import {FUNDRAISER_PAGINATE_API} from '@common/constants/routeNames.ts';
import type {LengthAwarePaginator} from '@/client/src/types/LengthAwarePaginator.ts';
import type {Fundraiser} from '@/client/src/types/Fundraiser.ts';
import type {FundraiserSearch} from '@common/zod/zod.ts';

export default function createFundraiserQueryOptions(filters: FundraiserSearch) {
    return queryOptions({
        queryKey: [QUERY_KEY_FUNDRAISERS, filters],
        queryFn: (): Promise<LengthAwarePaginator<Fundraiser>> => fetchFundraisers(filters),
    });
}

async function fetchFundraisers(
    filters: FundraiserSearch
): Promise<LengthAwarePaginator<Fundraiser>> {
    const params: Record<string, string> = {page: filters.page.toString()};
    if (filters.title) params.title = filters.title;
    if (filters.start_date) params.start_date = filters.start_date;
    if (filters.end_date) params.end_date = filters.end_date;

    const searchParams = new URLSearchParams(params);

    const response: Response = await fetchData(
        `${FUNDRAISER_PAGINATE_API}?${searchParams}`,
        undefined,
        {
            method: 'GET',
        }
    );

    const data = await response.json();
    return data.data;
}
