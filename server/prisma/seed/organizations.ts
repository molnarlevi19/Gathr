import {TransactionClient} from 'src/types/PrismaTransaction';
import {faker} from '@faker-js/faker/locale/en';
import {getRandomElement} from '@utils/utils';
import {MemberRole} from '@prisma/client';

export async function organizationSeed(tx: TransactionClient, userId: number, typeIds: number[]) {
    const randomTypeId = getRandomElement(typeIds);

    const createdOrganization = await tx.organization.create({
        data: {
            name: `${faker.company.name()} ${faker.number.int({min: 1, max: 9999})}`,
            organization_type_id: randomTypeId,
            contact_name: faker.person.fullName(),
            contact_number: faker.phone.number(),
            address: faker.location.streetAddress(true),
            story: faker.lorem.paragraph(),
            website: faker.internet.url(),
            creator_id: userId,
        },
    });

    await tx.organizationMember.create({
        data: {
            organization_id: createdOrganization.id,
            user_id: userId,
            role: MemberRole.OWNER,
            joined_at: new Date(),
        },
    });

    return createdOrganization;
}
