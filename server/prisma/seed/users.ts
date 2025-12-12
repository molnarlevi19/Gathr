import {TransactionClient} from 'src/types/PrismaTransaction';
import bcrypt from 'bcrypt';
import {UserRole} from '@prisma/client';

export async function userSeed(tx: TransactionClient) {
    const HASH_ROUNDS = 10;
    const defaultPassword = await bcrypt.hash('Password123!', HASH_ROUNDS);

    const admin = await tx.user.create({
        data: {
            first_name: 'User',
            last_name: 'Admin',
            email: 'admin@admin.com',
            password: defaultPassword,
            role: UserRole.ADMIN,
        },
    });

    const user = await tx.user.create({
        data: {
            first_name: 'User',
            last_name: 'Regular',
            email: 'user@user.com',
            password: defaultPassword,
            role: UserRole.USER,
        },
    });

    const demo = await tx.user.create({
        data: {
            first_name: 'User',
            last_name: 'Demo',
            email: 'demo@demo.com',
            password: defaultPassword,
            role: UserRole.USER,
        },
    });

    return [admin, user, demo];
}
