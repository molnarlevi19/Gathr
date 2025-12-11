import prisma from '@utils/prisma';

export async function clearDatabase() {
    const tableNames = [
        'EventUserResponse',
        'FundraiserSupportingEvent',
        'Ticket',
        'Donation',
        'UserImage',
        'EventImage',
        'FundraiserImage',
        'OrganizationImage',
        'EventTag',
        'FundraiserTag',
        'EventOccurrences',
        'Event',
        'Fundraiser',
        'OrganizationMember',
        'Organization',
        'OrganizationType',
        'Message',
        'Currency',
        'Image',
        'Tag',
        'User',
    ];

    await prisma.$executeRawUnsafe(`SET FOREIGN_KEY_CHECKS = 0;`);
    for (const tableName of tableNames) {
        await prisma.$executeRawUnsafe(`TRUNCATE TABLE \`${tableName}\`;`);
    }
    await prisma.$executeRawUnsafe(`SET FOREIGN_KEY_CHECKS = 1;`);
}

export function getRandomSubset(ids: number[], count: number) {
    const shuffled = [...ids].sort(() => 0.5 - Math.random());
    return shuffled.slice(0, count);
}
