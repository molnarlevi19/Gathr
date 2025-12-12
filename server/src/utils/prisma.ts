import {PrismaClient} from '@prisma/client';
import logger from '../logger/logger';

const globalPrisma = globalThis as typeof globalThis & {
    prisma: PrismaClient | undefined;
};

const omitConfig = {
    user: {
        password: true,
        bearer_token: true,
    },
} as const;

const createPrismaClient = () => {
    const client = new PrismaClient({
        omit: omitConfig,
        log: [
            {emit: 'event', level: 'query'},
            {emit: 'event', level: 'error'},
            {emit: 'event', level: 'warn'},
        ],
    });

    client.$on('error', (e) => {
        logger.error('Prisma Error', {message: e.message, target: e.target});
    });

    return client;
};

const prisma = globalPrisma.prisma ?? createPrismaClient();

export default prisma;
