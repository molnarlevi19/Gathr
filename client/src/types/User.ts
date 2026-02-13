export type User = {
    id: number;
    last_name: string;
    first_name: string;
    email: string;
    role: string;
    bearer_token?: string;
    app_language?: string;
    premium?: boolean;
    subscription_cancel_at?: Date | null;
    email_verified: Date | null;
};
