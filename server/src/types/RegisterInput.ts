import {User} from '@prisma/client';

export type RegisterInput = User & {password_confirmation: string};
