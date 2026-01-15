import {Prisma, Organization} from '@prisma/client';
import prisma from '../utils/prisma';
import {createGenericRepository} from './genericRepository';

const organizationModel = prisma.organization;

const genericOrganizationRepository = createGenericRepository<
    Organization,
    Prisma.OrganizationCreateInput,
    Prisma.OrganizationUpdateInput
>(organizationModel);

const organizationRepository = {
    ...genericOrganizationRepository,
};

export default organizationRepository;

type OrganizationRepository = typeof organizationRepository;
export type {OrganizationRepository};
