import {useNavigate} from '@tanstack/react-router';
import {DEFAULT_START_PAGE} from '@common/constants/constants.ts';

export const useFilterUpdate = <T extends Record<string, unknown>>() => {
    const navigate = useNavigate();

    return async (updates: Partial<T>): Promise<void> => {
        await navigate({
            search: (prev: T): T => ({
                ...prev,
                ...updates,
                page: updates.page ?? DEFAULT_START_PAGE,
            }),
            replace: true,
        } as any);
    };
};
