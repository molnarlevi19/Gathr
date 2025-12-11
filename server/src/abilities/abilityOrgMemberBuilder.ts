import {AbilityBuilder} from '@casl/ability';
import {AppAbility} from '../types/AppAbility';
import {createPrismaAbility} from '@casl/prisma';

export function createAbilityForOrganizationMember(
    memberRole: 'OWNER' | 'MEMBER' | 'VOLUNTEER',
    organizationId: number
) {
    const {can, build} = new AbilityBuilder<AppAbility>(createPrismaAbility);
    const CRUD = ['create', 'read', 'update', 'delete'];
    const CRU = ['create', 'read', 'update'];
    const RU = ['read', 'update'];

    if (memberRole === 'OWNER') {
        can(RU, 'Organization', {id: organizationId});
        can(CRUD, 'OrganizationMember', {
            organization_id: organizationId,
        });
        can(CRUD, 'Event', {
            organization_id: organizationId,
        });
        can(CRUD, 'Fundraiser', {
            organization_id: organizationId,
        });
    } else if (memberRole === 'MEMBER') {
        can('read', 'Organization', {id: organizationId});
        can('read', 'OrganizationMember', {organization_id: organizationId});
        can(CRU, 'Event', {
            organization_id: organizationId,
        });
        can(CRU, 'Fundraiser', {
            organization_id: organizationId,
        });
    } else if (memberRole === 'VOLUNTEER') {
        can('read', 'Organization', {id: organizationId});
        can('read', 'OrganizationMember', {organization_id: organizationId});
        can('read', ['Event', 'Fundraiser'], {organization_id: organizationId});
        can(RU, 'EventOccurrences', {
            event: {organization_id: organizationId},
        });
    }

    return build();
}
