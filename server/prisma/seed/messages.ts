import {TransactionClient} from 'src/types/PrismaTransaction';
import {faker} from '@faker-js/faker/locale/en';

export async function messageSeed(tx: TransactionClient, senderId: number, receiverId: number) {
    await tx.message.create({
        data: {
            subject: 'Welcome to the platform',
            message: faker.lorem.paragraph(),
            sender_id: senderId,
            recipient_id: receiverId,
            read_at: null,
        },
    });

    await tx.message.create({
        data: {
            subject: 'Re: Welcome',
            message: faker.lorem.paragraph(),
            sender_id: receiverId,
            recipient_id: senderId,
            read_at: new Date(),
        },
    });
}
