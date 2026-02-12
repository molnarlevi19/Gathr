import nodemailer from 'nodemailer';
import config from './config';
import SMTPTransport from 'nodemailer/lib/smtp-transport';

const transportOptions: SMTPTransport.Options = {
    host: config.smtpHost,
    port: Number(config.smtpPort),
    secure: false,
    auth: {
        user: config.smtpUser,
        pass: config.smtpPassword,
    },
};
const transporter = nodemailer.createTransport(transportOptions);

export default transporter;
