import {fetchData} from '@/client/src/utils/utils.ts';
import {QUERY_KEY_EVENT_LOCATIONS} from '@common/constants/constants.ts';
import {queryOptions} from '@tanstack/react-query';
import {EVENT_LOCATIONS_API} from '@common/constants/routeNames.ts';

export default function createEventLocationQueryOptions() {
    return queryOptions({
        queryKey: [QUERY_KEY_EVENT_LOCATIONS],
        queryFn: (): Promise<string[]> => fetchEventLocations(),
    });
}

async function fetchEventLocations(): Promise<string[]> {
    const response: Response = await fetchData(EVENT_LOCATIONS_API, undefined, {method: 'GET'});

    const data = await response.json();
    return data.data;
}
