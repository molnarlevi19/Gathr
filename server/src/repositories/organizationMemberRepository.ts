import {Prisma, OrganizationMember} from '@prisma/client';
import prisma from '../utils/prisma';
import {createGenericRepository} from './genericRepository';

const organizationMemberModel = prisma.organizationMember;

const genericOrganizationMemberRepository = createGenericRepository<
    OrganizationMember,
    Prisma.OrganizationMemberCreateInput,
    Prisma.OrganizationMemberUpdateInput
>(organizationMemberModel);

const organizationMemberRepository = {
    ...genericOrganizationMemberRepository,
};

export default organizationMemberRepository;

type OrganizationMemberRepository = typeof organizationMemberRepository;
export type {OrganizationMemberRepository};
