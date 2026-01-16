import {Prisma, Event, EventCategory} from '@prisma/client';
import prisma from '../utils/prisma';
import {createGenericRepository} from './genericRepository';

const organizationModel = prisma.event;

const genericEventRepository = createGenericRepository<
    Event,
    Prisma.EventCreateInput,
    Prisma.EventUpdateInput
>(organizationModel);

const eventRepository = {
    ...genericEventRepository,

    findEventById: (eventId: number) => {
        return prisma.event.findUnique({
            where: {id: eventId},
            include: {
                organization: true,
            },
        });
    },

    getAllEventCategories: (): string[] => {
        return Object.values(EventCategory);
    },

    getAllEventsLocations: async (): Promise<string[]> => {
        const locations = await prisma.eventOccurrences.findMany({
            select: {
                location: true,
            },
            distinct: ['location'],
            orderBy: {
                location: 'asc',
            },
        });

        return locations.map((item) => item.location);
    },
};

export default eventRepository;

type EventRepository = typeof eventRepository;
export type {EventRepository};
