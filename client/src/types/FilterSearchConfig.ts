export type FilterType = 'text' | 'select' | 'date';

export interface FilterFieldConfig {
    name: string;
    type: FilterType;
    label?: string;
    placeholder?: string;
    options?: string[] | undefined;
}

export interface FilterBarConfig {
    fields: FilterFieldConfig[];
    onFetchOptions?: (fieldName: string) => string[] | undefined;
}
