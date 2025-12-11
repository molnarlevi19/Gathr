import {TransactionClient} from 'src/types/PrismaTransaction';

export interface CurrencyData {
    id: number;
    code: string;
}

export async function seedCurrencies(tx: TransactionClient) {
    const currenciesData = [
        {code: 'USD', name: 'US Dollar', symbol: '$', decimal_places: 2},
        {code: 'EUR', name: 'Euro', symbol: '€', decimal_places: 2},
        {code: 'HUF', name: 'Hungarian Forint', symbol: 'Ft', decimal_places: 0},
    ];

    await tx.currency.createMany({
        data: currenciesData,
        skipDuplicates: true,
    });

    return tx.currency.findMany({
        select: {id: true, code: true},
    });
}

export async function seedTags(tx: TransactionClient) {
    const tagNames = [
        'Charity',
        'Education',
        'Health',
        'Sports',
        'Music',
        'Art',
        'Technology',
        'Environment',
        'Animals',
        'Community',
        'Relief',
        'Crisis',
        'Youth',
        'Seniors',
        'Culture',
        'Food',
        'Water',
        'Housing',
        'Equality',
        'Peace',
    ];

    await tx.tag.createMany({
        data: tagNames.map((name) => ({name})),
        skipDuplicates: true,
    });

    const tags = await tx.tag.findMany({select: {id: true}});
    return tags.map((t: any) => t.id);
}

export async function seedOrganizationTypes(tx: TransactionClient) {
    const organizationTypesData = [
        {name: 'Non-Profit'},
        {name: 'For-Profit Company'},
        {name: 'Government Agency'},
        {name: 'Educational Institution'},
    ];

    await tx.organizationType.createMany({
        data: organizationTypesData,
        skipDuplicates: true,
    });

    const types = await tx.organizationType.findMany({select: {id: true}});
    return types.map((t: any) => t.id);
}
