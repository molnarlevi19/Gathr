import {Prisma} from '@prisma/client';

export type FundraiserWithRelations = Prisma.FundraiserGetPayload<{
    include: {organization_creator: true};
}>;
