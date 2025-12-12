export type LengthAwarePaginator<T> = {
    total: number;
    per_page: number;
    current_page: number;
    last_page: number;
    data: T[];
};
