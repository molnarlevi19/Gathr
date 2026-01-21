import {LengthAwarePaginator} from '../types/LengthAwarePaginator';
import {DEFAULT_PER_PAGE, DEFAULT_START_PAGE} from '@common/constants/constants';

export type PaginateOptions = {
    page: number;
    perPage: number;
    where?: Record<string, unknown>;
};

export type Repository<T, TCreateInput, TUpdateInput> = {
    findById: (id: number) => Promise<T | null>;
    create: (data: TCreateInput) => Promise<T | false>;
    update: (id: number, data: TUpdateInput) => Promise<T>;
    delete: (id: number) => Promise<T | false>;
    paginate: (options: PaginateOptions) => Promise<LengthAwarePaginator<T>>;
};

type PrismaDelegate<T, TCreateInput, TUpdateInput> = {
    findUnique: (args: {where: {id: number}}) => Promise<T | null>;
    create: (args: {data: TCreateInput}) => Promise<T | false>;
    update: (args: {where: {id: number}; data: TUpdateInput}) => Promise<T>;
    delete: (args: {where: {id: number}}) => Promise<T>;
    count: (args?: {where?: Record<string, unknown>}) => Promise<number>;
    findMany: (args?: {
        where?: Record<string, unknown>;
        skip?: number;
        take?: number;
        orderBy?: Record<string, 'asc' | 'desc'>;
    }) => Promise<T[]>;
};

export const createGenericRepository = <T, TCreateInput, TUpdateInput>(
    prismaModel: PrismaDelegate<T, TCreateInput, TUpdateInput>
): Repository<T, TCreateInput, TUpdateInput> => {
    return {
        findById: async (id: number): Promise<T | null> => {
            return prismaModel.findUnique({where: {id}});
        },

        create: async (data: TCreateInput): Promise<T | false> => {
            return prismaModel.create({data});
        },

        update: async (id: number, data: TUpdateInput): Promise<T> => {
            return prismaModel.update({where: {id}, data});
        },

        delete: async (id: number): Promise<T | false> => {
            return prismaModel.delete({where: {id}});
        },

        paginate: async ({
            page = DEFAULT_START_PAGE,
            perPage = DEFAULT_PER_PAGE,
            where = {},
        }): Promise<LengthAwarePaginator<T>> => {
            const offset: number = Math.max(0, (page - 1) * perPage);
            const total: number = await prismaModel.count({where});
            const lastPage: number = Math.ceil(total / perPage);

            const paginatedRecords: T[] = await prismaModel.findMany({
                where,
                skip: offset,
                take: perPage,
                orderBy: {created_at: 'asc'},
            });

            return {
                total: total,
                per_page: perPage,
                current_page: page,
                last_page: lastPage,
                data: paginatedRecords,
            };
        },
    };
};
