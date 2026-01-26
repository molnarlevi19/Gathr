import {FundraiserStatus} from '@prisma/client';

export type FundraiserUpdate = {
    title?: string;
    story?: string;
    goal_amount?: number;
    start_date?: Date;
    end_date?: Date;
    status?: FundraiserStatus;
    currency_code?: string;
};
