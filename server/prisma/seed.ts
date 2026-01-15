import prisma from '../src/utils/prisma';
import {TransactionClient} from '../src/types/PrismaTransaction';
import {clearDatabase} from './seed/utils';
import {seedCurrencies, seedOrganizationTypes, seedTags, CurrencyData} from './seed/static';
import {userSeed} from './seed/users';
import {organizationSeed} from './seed/organizations';
import {eventSeed, assignTagsToEvent} from './seed/events';
import {fundraiserSeed, assignTagsToFundraiser} from './seed/fundraisers';
import {financeSeed} from './seed/finance';
import {messageSeed} from './seed/messages';
import {
    CLEARING_DATABASE,
    CREATING_MESSAGES,
    CREATING_USERS,
    GENERATING_ECOSYSTEM,
    SEED_SUCCESS,
    SEEDING_CURRENCIES,
    SEEDING_ORG_TYPES,
    SEEDING_TAGS,
    START_DATABASE_SEED,
} from '@common/constants/seed';
import {getRandomElement} from '@utils/helpers';

async function main() {
    console.log(START_DATABASE_SEED);

    console.log(CLEARING_DATABASE);
    await clearDatabase();

    await prisma.$transaction(async (txInput: any) => {
        const tx = txInput as unknown as TransactionClient;

        console.log(SEEDING_CURRENCIES);
        const currencies = await seedCurrencies(tx);

        console.log(SEEDING_ORG_TYPES);
        const orgTypeIds = await seedOrganizationTypes(tx);

        console.log(SEEDING_TAGS);
        const tagIds = await seedTags(tx);

        console.log(CREATING_USERS);
        const users = await userSeed(tx);

        const adminUser = users[0]!;
        const regularUser = users[1]!;
        const demoUser = users[2]!;

        console.log(
            `${GENERATING_ECOSYSTEM} ${adminUser.last_name + ' ' + adminUser.first_name}...`
        );
        await seedUserContent(tx, adminUser.id, orgTypeIds, tagIds, currencies);

        console.log(
            `${GENERATING_ECOSYSTEM} ${regularUser.last_name + ' ' + regularUser.first_name}...`
        );
        await seedUserContent(tx, regularUser.id, orgTypeIds, tagIds, currencies);

        console.log(`${GENERATING_ECOSYSTEM} ${demoUser.last_name + ' ' + demoUser.first_name}...`);
        for (let i = 0; i < 5; i++) {
            await seedUserContent(tx, demoUser.id, orgTypeIds, tagIds, currencies);
        }

        console.log(CREATING_MESSAGES);
        await messageSeed(tx, adminUser.id, demoUser.id);
    });

    console.log(SEED_SUCCESS);
}

async function seedUserContent(
    tx: TransactionClient,
    userId: number,
    orgTypeIds: number[],
    tagIds: number[],
    currencies: CurrencyData[]
) {
    const selectedCurrency = getRandomElement(currencies);

    const organization = await organizationSeed(tx, userId, orgTypeIds);

    const {event, eventOccurrence} = await eventSeed(
        tx,
        organization.id,
        userId,
        selectedCurrency.code
    );
    await assignTagsToEvent(tx, event.id, tagIds);

    const fundraiser = await fundraiserSeed(tx, organization.id, selectedCurrency.code, event.id);
    await assignTagsToFundraiser(tx, fundraiser.id, tagIds);

    await financeSeed(
        tx,
        fundraiser.id,
        selectedCurrency.code,
        userId,
        eventOccurrence.id,
        selectedCurrency.id
    );
}

main()
    .then(() => prisma.$disconnect())
    .catch((error) => {
        console.error(error);
        prisma.$disconnect();
        process.exit(1);
    });
