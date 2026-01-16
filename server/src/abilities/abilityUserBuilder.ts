import {EventStatus, FundraiserStatus, UserRole} from '@prisma/client';
import {AbilityBuilder} from '@casl/ability';
import {AppAbility} from '../types/AppAbility';
import {createPrismaAbility} from '@casl/prisma';
import {SafeUser} from '../types/SafeUser';

export function createAbilityForUser(user: SafeUser | null) {
    const {can, cannot, build} = new AbilityBuilder<AppAbility>(createPrismaAbility);
    const CRUD = ['create', 'read', 'update', 'delete'];
    const RUD = ['read', 'update', 'delete'];
    const RU = ['read', 'update'];
    const UD = ['update', 'delete'];
    const CD = ['create', 'delete'];
    const RD = ['read', 'delete'];

    can('read', 'Event', {is_public: true});
    can('read', 'EventOccurrences', {status: {in: [EventStatus.ACTIVE, EventStatus.COMPLETED]}});
    can('read', 'Fundraiser', {
        status: {in: [FundraiserStatus.ACTIVE, FundraiserStatus.COMPLETED]},
    });
    can('read', 'OrganizationType');
    can('read', 'Tag');
    can('read', 'Currency');
    can('read', ['Image', 'EventImage', 'FundraiserImage', 'OrganizationImage', 'UserImage']);

    if (!user) {
        return build();
    }

    if (user.role === UserRole.USER) {
        can('create', 'Organization');
        can(RUD, 'Organization', {creator_id: user.id});
        can(CRUD, 'OrganizationImage', {
            organization: {creator_id: user.id},
        });

        can(CRUD, 'OrganizationMember', {
            organization: {creator_id: user.id},
        });
        can('read', 'OrganizationMember', {user_id: user.id});

        can('create', 'Fundraiser');
        can(RUD, 'Fundraiser', {user_id: user.id});
        can(RUD, 'Fundraiser', {
            organization_creator: {creator_id: user.id},
        });
        cannot('update', 'Fundraiser', ['current_total']);

        can(CD, 'FundraiserImage', {
            fundraiser: {user_id: user.id},
        });
        can(CD, 'FundraiserTag', {
            fundraiser: {user_id: user.id},
        });
        can(CD, 'FundraiserSupportingEvent', {
            fundraiser: {user_id: user.id},
        });

        can('read', 'Event', {is_public: true});
        can('create', 'Event');
        can(UD, 'Event', {
            organization: {creator_id: user.id},
        });

        can('create', 'EventOccurrences', {
            event: {organization: {creator_id: user.id}},
        });
        can(RUD, 'EventOccurrences', {
            event: {organization: {creator_id: user.id}},
        });

        can(CD, 'EventImage', {
            event: {organization: {creator_id: user.id}},
        });
        can(CD, 'EventTag', {
            event: {organization: {creator_id: user.id}},
        });

        can('create', 'Tag');

        can('read', 'Donation', {
            fundraiser: {user_id: user.id},
        });
        can('read', 'Donation', {
            fundraiser: {organization_creator: {creator_id: user.id}},
        });

        can('read', 'Ticket', {
            event_occurrence: {event: {organization: {creator_id: user.id}}},
        });
    }

    if (user.role === UserRole.ADMIN) {
        can(RU, 'User');
        can('update', 'User', ['role', 'premium', 'email_verified']);
        cannot('delete', 'User');

        can(RUD, 'Organization');
        can(RUD, 'OrganizationType');
        can(RUD, 'OrganizationMember');
        can(RD, 'OrganizationImage');

        can(RUD, 'Event');
        can(RUD, 'EventOccurrences');
        can(RD, 'EventImage');
        can(RD, 'EventTag');
        can(RD, 'EventUserResponse');

        can(RUD, 'Fundraiser');
        cannot('update', 'Fundraiser', ['current_total']);
        can(RD, 'FundraiserImage');
        can(RD, 'FundraiserTag');
        can(RD, 'FundraiserSupportingEvent');

        can('read', 'Donation');
        cannot(UD, 'Donation');

        can('read', 'Ticket');
        cannot(UD, 'Ticket');

        can(RD, 'Message');
        cannot('update', 'Message');

        can(CRUD, 'Tag');

        can(RD, 'Image');
        can(RD, 'UserImage');

        can(CRUD, 'Currency');
    }

    return build();
}
