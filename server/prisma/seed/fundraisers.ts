import {TransactionClient} from 'src/types/PrismaTransaction';
import {faker} from '@faker-js/faker/locale/en';
import {getRandomSubset} from './utils';
import {FundraiserStatus} from '@prisma/client';

export async function fundraiserSeed(
    tx: TransactionClient,
    organizationId: number,
    currencyCode: string,
    eventId: number,
    userId: number
) {
    const createdFundraiser = await tx.fundraiser.create({
        data: {
            title: faker.commerce.productName() + ' Fundraiser',
            story: faker.lorem.paragraph(),
            current_total: faker.number.int({min: 100, max: 500}),
            goal_amount: faker.number.int({min: 1000, max: 5000}),
            start_date: new Date(),
            end_date: faker.date.future(),
            status: FundraiserStatus.ACTIVE,
            user_id: userId,
            organization_id: organizationId,
            currency_code: currencyCode,
        },
    });

    await tx.fundraiserSupportingEvent.create({
        data: {
            event_id: eventId,
            fundraiser_id: createdFundraiser.id,
        },
    });

    return createdFundraiser;
}

export async function assignTagsToFundraiser(
    tx: TransactionClient,
    fundraiserId: number,
    allTagIds: number[]
) {
    const count = faker.number.int({min: 2, max: 5});
    const selectedTags = getRandomSubset(allTagIds, count);

    await tx.fundraiserTag.createMany({
        data: selectedTags.map((tagId, index) => ({
            fundraiser_id: fundraiserId,
            tag_id: tagId,
            display_order: index,
        })),
        skipDuplicates: true,
    });
}
