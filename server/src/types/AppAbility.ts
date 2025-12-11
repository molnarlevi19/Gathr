import {PureAbility} from '@casl/ability';
import {PrismaQuery, Subjects} from '@casl/prisma';
import {
    Fundraiser,
    Event,
    Organization,
    User,
    Ticket,
    Message,
    EventOccurrences,
    OrganizationMember,
    Tag,
    OrganizationType,
    Currency,
    Image,
    EventImage,
    FundraiserImage,
    OrganizationImage,
    UserImage,
    FundraiserTag,
    FundraiserSupportingEvent,
    Donation,
    EventTag,
    EventUserResponse,
} from '@prisma/client';

export type AppAbility = PureAbility<
    [
        string,
        Subjects<{
            User: User;
            Organization: Organization;
            Event: Event;
            Fundraiser: Fundraiser;
            Ticket: Ticket;
            Message: Message;
            EventOccurrences: EventOccurrences;
            OrganizationMember: OrganizationMember;
            Tag: Tag;
            Donation: Donation;
            EventTag: EventTag;
            OrganizationType: OrganizationType;
            Currency: Currency;
            Image: Image;
            EventImage: EventImage;
            FundraiserImage: FundraiserImage;
            EventUserResponse: EventUserResponse;
            OrganizationImage: OrganizationImage;
            UserImage: UserImage;
            FundraiserTag: FundraiserTag;
            FundraiserSupportingEvent: FundraiserSupportingEvent;
        }>,
    ],
    PrismaQuery
>;
