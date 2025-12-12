import {LengthAwarePaginator} from '../types/LengthAwarePaginator';

export type Repository<T, TCreateInput, TUpdateInput> = {
    findById: (id: number) => Promise<T | null>;
    create: (data: TCreateInput) => Promise<T | false>;
    update: (id: number, data: TUpdateInput) => Promise<T>;
    delete: (id: number) => Promise<T | false>;
    paginate: (
        page: number,
        perPage: number,
        filters: Record<string, unknown>
    ) => Promise<LengthAwarePaginator<T>>;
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

        paginate: async (
            page: number = 1,
            perPage: number = 9,
            filters: Record<string, unknown> = {}
        ): Promise<LengthAwarePaginator<T>> => {
            const offset: number = Math.max(0, (page - 1) * perPage);
            const rawFilters: Record<string, unknown> = filters;
            const whereClause: Record<string, unknown> = {};

            for (const [key, value] of Object.entries(rawFilters)) {
                if (typeof value === 'string' && value.length > 0) {
                    whereClause[key] = {
                        contains: value,
                    };
                } else if (typeof value === 'number' || typeof value === 'boolean') {
                    whereClause[key] = value;
                }
            }

            const total: number = await prismaModel.count({where: whereClause});
            const lastPage: number = Math.ceil(total / perPage);

            const paginatedRecords: T[] = await prismaModel.findMany({
                where: whereClause,
                skip: offset,
                take: perPage,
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
