import {fetchData} from '@/client/src/utils/utils.ts';
import {QUERY_KEY_EVENT_CATEGORIES} from '@common/constants/constants.ts';
import {queryOptions} from '@tanstack/react-query';
import {EVENT_CATEGORIES_API} from '@common/constants/routeNames.ts';

export default function createEventCategoryQueryOptions() {
    return queryOptions({
        queryKey: [QUERY_KEY_EVENT_CATEGORIES],
        queryFn: (): Promise<string[]> => fetchEventCategories(),
    });
}

async function fetchEventCategories(): Promise<string[]> {
    const response: Response = await fetchData(EVENT_CATEGORIES_API, undefined, {method: 'GET'});

    const data = await response.json();
    return data.data;
}
