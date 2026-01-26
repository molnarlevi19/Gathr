import {Prisma, Fundraiser, FundraiserStatus} from '@prisma/client';
import prisma from '../utils/prisma';
import {createGenericRepository} from './genericRepository';
import {FundraiserWithRelations} from '../types/FundraiserWithRelations';

const fundraiserModel = prisma.fundraiser;

const genericFundraiserRepository = createGenericRepository<
    Fundraiser,
    Prisma.FundraiserCreateInput,
    Prisma.FundraiserUpdateInput
>(fundraiserModel);

const fundraiserRepository = {
    ...genericFundraiserRepository,

    findByIdWithRelations: async (id: number): Promise<FundraiserWithRelations | null> => {
        return prisma.fundraiser.findUnique({
            where: {id},
            include: {
                organization_creator: true,
            },
        });
    },

    getAllFundraisersStatuses: async (): Promise<string[]> => {
        return Object.values(FundraiserStatus);
    },
};

export default fundraiserRepository;

type FundraiserRepository = typeof fundraiserRepository;
export type {FundraiserRepository};
