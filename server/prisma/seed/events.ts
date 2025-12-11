import {TransactionClient} from 'src/types/PrismaTransaction';
import {faker} from '@faker-js/faker/locale/en';
import {getRandomSubset} from './utils';
import {EventCategory, EventStatus, ResponseType} from '@prisma/client';

export async function eventSeed(
    tx: TransactionClient,
    organizationId: number,
    userId: number,
    currencyCode: string
) {
    const createdEvent = await tx.event.create({
        data: {
            title: faker.music.songName() + ' Event',
            description: faker.lorem.paragraph(),
            category: EventCategory.CULTURAL,
            is_public: true,
            organization_id: organizationId,
        },
    });

    const createdEventOccurrence = await tx.eventOccurrences.create({
        data: {
            title: 'Main Stage',
            description: 'The main event happening.',
            price: 100,
            event_id: createdEvent.id,
            status: EventStatus.ACTIVE,
            location: faker.location.city(),
            ticket_quota: 50,
            currency_code: currencyCode,
            purchase_start: new Date(),
            purchase_end: faker.date.future(),
            event_start: faker.date.future(),
            event_end: faker.date.future(),
        },
    });

    await tx.eventUserResponse.create({
        data: {
            user_id: userId,
            event_occurrence_id: createdEventOccurrence.id,
            response_type: ResponseType.INTERESTED,
        },
    });

    return {event: createdEvent, eventOccurrence: createdEventOccurrence};
}

export async function assignTagsToEvent(
    tx: TransactionClient,
    eventId: number,
    allTagIds: number[]
) {
    const count = faker.number.int({min: 2, max: 5});
    const selectedTags = getRandomSubset(allTagIds, count);

    await tx.eventTag.createMany({
        data: selectedTags.map((tagId, index) => ({
            event_id: eventId,
            tag_id: tagId,
            display_order: index,
        })),
        skipDuplicates: true,
    });
}
