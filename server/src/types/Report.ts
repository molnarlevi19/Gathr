export interface ReportTicket {
    price: number;
    ticket_code: string;
    purchase_date: Date;
    currency_code: string;
    event_occurrence: {
        title: string;
        location: string;
        event_start: Date;
        event_end: Date;
    };
}

export interface ReportDonation {
    amount: number;
    message: string;
    is_anonymous: boolean;
    currency_code: string;
    donated_at: Date;
    fundraiser: {
        title: string;
    };
}

export interface ReportFundraiser {
    title: string;
    current_total: number;
    goal_amount: number;
    status: string;
    start_date: Date;
    end_date: Date;
    currency_code: string;
    donations: {
        amount: number;
        donated_at: Date;
        currency_code: string;
        message: string;
    }[];
}

export interface ReportDonationInFundraiser {
    amount: number;
    currency_code: string;
    donated_at: Date;
}

export interface UserFinancialReportData {
    last_name: string | null;
    first_name: string | null;
    tickets: ReportTicket[];
    donations: ReportDonation[];
    fundraisers: ReportFundraiser[];
}
