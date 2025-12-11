import {PrismaClient} from '@prisma/client';

const globalPrisma = globalThis as typeof globalThis & {
    prisma: PrismaClient | undefined;
};

const omitConfig = {
    user: {
        password: true,
        bearer_token: true,
    },
} as const;

const prisma = globalPrisma.prisma ?? new PrismaClient({omit: omitConfig});

export default prisma;
