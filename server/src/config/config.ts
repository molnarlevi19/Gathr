import dotenv from 'dotenv';
import path from 'path';

dotenv.config({path: path.resolve(process.cwd(), '..', '.env')});

interface Config {
    serverPort: number;
    nodeEnv: string | undefined;
    stripeSecretKey: string;
    stripePremium: string;
    signingSecret: string | undefined;
    baseUrl: string | undefined;
    serverBaseUrl: string | undefined;
    smtpHost: string | undefined;
    smtpPort: string | undefined;
    smtpUser: string | undefined;
    smtpPassword: string | undefined;
    fromEmail: string | undefined;
}

const config: Config = {
    serverPort: Number(process.env.SERVER_PORT),
    nodeEnv: process.env.NODE_ENV,
    stripeSecretKey: process.env.STRIPE_SECRET_KEY || '',
    stripePremium: process.env.STRIPE_PRICE_PREMIUM || '',
    signingSecret: process.env.STRIPE_SIGNING_SECRET,
    baseUrl: process.env.BASE_URL,
    serverBaseUrl: process.env.SERVER_BASE_URL,
    smtpHost: process.env.SMTP_HOST,
    smtpPort: process.env.SMTP_PORT,
    smtpUser: process.env.SMTP_USER,
    smtpPassword: process.env.SMTP_PASS,
    fromEmail: process.env.FROM_EMAIL,
};

export default config;
