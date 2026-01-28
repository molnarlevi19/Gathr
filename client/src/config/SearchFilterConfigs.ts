import type {FilterFieldConfig} from '@/client/src/types/FilterSearchConfig.ts';

export const eventFilterFields: FilterFieldConfig[] = [
    {
        name: 'title',
        type: 'text',
        placeholder: 'ui.page.event.event_name',
    },
    {
        name: 'category',
        type: 'select',
        placeholder: 'ui.page.event.all_categories',
        options: [],
    },
    {
        name: 'location',
        type: 'select',
        placeholder: 'ui.page.event.all_location',
        options: [],
    },
    {
        name: 'start_date',
        type: 'date',
    },
    {
        name: 'end_date',
        type: 'date',
    },
];

export const fundraiserFilterFields: FilterFieldConfig[] = [
    {
        name: 'title',
        type: 'text',
        placeholder: 'ui.page.fundraiser.fundraiser_name',
    },
    {
        name: 'start_date',
        type: 'date',
    },
    {
        name: 'end_date',
        type: 'date',
    },
];
