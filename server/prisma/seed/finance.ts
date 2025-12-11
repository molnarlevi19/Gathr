import {TransactionClient} from 'src/types/PrismaTransaction';
import {faker} from '@faker-js/faker/locale/en';
import {DonationStatus, TicketStatus} from '@prisma/client';

export async function financeSeed(
    tx: TransactionClient,
    fundraiserId: number,
    currencyCode: string,
    userId: number,
    eventOccurrenceId: number,
    currencyId: number
) {
    await tx.donation.create({
        data: {
            fundraiser_id: fundraiserId,
            donor_user_id: userId,
            donor_organization_id: null,
            amount: 100,
            message: 'Happy to support!',
            is_anonymous: false,
            payment_method: 'Stripe',
            transaction_id: faker.string.alphanumeric(20),
            currency_code: currencyCode,
            status: DonationStatus.COMPLETED,
            donated_at: new Date(),
        },
    });

    await tx.ticket.create({
        data: {
            price: 100,
            ticket_code: faker.string.alphanumeric(50),
            event_occurrences_id: eventOccurrenceId,
            purchase_date: new Date(),
            user_id: userId,
            status: TicketStatus.AVAILABLE,
            currency_id: currencyId,
        },
    });
}
