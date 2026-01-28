export type Fundraiser = {
    id: number;
    title: string;
    story: string;
    current_total: number;
    goal_amount: number;
    organization_id: number;
    start_date: string;
    end_date: string;
    status: string;
    currency_code: string;
    image: string;
};
