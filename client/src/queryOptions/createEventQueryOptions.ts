import {fetchData} from '@/client/src/utils/utils.ts';
import {QUERY_KEY_EVENTS} from '@common/constants/constants.ts';
import {queryOptions} from '@tanstack/react-query';
import {EVENT_PAGINATE_API} from '@common/constants/routeNames.ts';
import type {LengthAwarePaginator} from '@/client/src/types/LengthAwarePaginator.ts';
import type {Event} from '@/client/src/types/Event.ts';
import type {EventSearch} from "@common/zod/zod.ts";

export default function createEventQueryOptions(
    filters: EventSearch
) {
    return queryOptions({
        queryKey: [QUERY_KEY_EVENTS, filters],
        queryFn: (): Promise<LengthAwarePaginator<Event>> =>
            fetchEvents(filters),
    });
}

async function fetchEvents(
    filters: EventSearch
): Promise<LengthAwarePaginator<Event>> {
    const params: Record<string, string> = { page: filters.page.toString() };
    if (filters.title) params.title = filters.title;
    if (filters.category) params.category = filters.category;
    if (filters.location) params.location = filters.location;
    if (filters.start_date) params.start_date = filters.start_date;
    if (filters.end_date) params.end_date = filters.end_date;

    const searchParams = new URLSearchParams(params);

    const response: Response = await fetchData(`${EVENT_PAGINATE_API}?${searchParams}`, undefined, {
        method: 'GET',
    });

    const data = await response.json();
    return data.data;
}
