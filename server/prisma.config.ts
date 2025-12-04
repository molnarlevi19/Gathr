import 'dotenv/config'
import {PrismaConfig} from 'prisma';

export default ({
    schema: 'prisma/schema.prisma',
    migrations: {
        path: 'prisma/migrations',
    },
} satisfies PrismaConfig)
