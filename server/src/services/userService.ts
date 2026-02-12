import userRepository from '../repositories/userRepository';
import {AppLanguage} from '@prisma/client';
import logger from '../logger/logger';
import {Response} from 'express';
import {createUserPdf} from '../generators/userPdfCreation';
import {UserFinancialReportData} from '../types/Report';
import {PdfDocument} from '../types/PdfDocument';
import config from '../config/config';
import transporter from '../config/nodemailer';
import {SentMessageInfo} from 'nodemailer';
import {SafeUser} from '../types/SafeUser';
import crypto from 'crypto';
import {getVerificationHtml} from '@utils/emailTemplates';
import emailVerificationTokenRepository from '../repositories/emailVerificationTokenRepository';
import {VerifyResult} from '../types/VerifyResult';
import {getTranslate} from '@utils/utils';
import {VERIFICATION_URL_API} from '@common/constants/routeNames';
import {
    VERIFICATION_TOKEN_PARAMETER,
    VERIFICATION_USER_ID_PARAMETER,
} from '@common/constants/constants';
import {TranslateFunction} from '../types/TranslateFunction';

const TOKEN_ENCODING: BufferEncoding = 'hex';
const TOKEN_LENGTH_BYTES = 64;
const userService = {
    selectLanguage: async (userId: number, language: AppLanguage) => {
        try {
            const setLanguage = await userRepository.selectLanguage(userId, language);

            if (!setLanguage) return false;

            return setLanguage;
        } catch (error: unknown) {
            logger.error('Error selecting language', {error});
            return false;
        }
    },

    getUserInfoPdf: async (res: Response, userId: number): Promise<boolean> => {
        const financialUserInformation: UserFinancialReportData | null =
            await userRepository.getUserFinancialReport(userId);
        if (!financialUserInformation) return false;

        const translate: ((key: string) => string) | undefined = getTranslate();
        if (!translate) return false;

        res.setHeader('Content-Type', 'application/pdf');
        res.setHeader('Content-Disposition', `attachment; filename=financial-report.pdf`);

        const pdfDoc: PdfDocument = createUserPdf(financialUserInformation, translate);
        pdfDoc.pipe(res);

        return true;
    },

    sendVerificationEmail: async (to: string, user: SafeUser): Promise<SentMessageInfo> => {
        const t: TranslateFunction = getTranslate();
        if (!t) return false;

        const verifyToken: string = crypto.randomBytes(TOKEN_LENGTH_BYTES).toString(TOKEN_ENCODING);
        const url = new URL(VERIFICATION_URL_API, config.serverBaseUrl);
        url.searchParams.append(VERIFICATION_TOKEN_PARAMETER, verifyToken);
        url.searchParams.append(VERIFICATION_USER_ID_PARAMETER, user!.id.toString());
        const verificationUrl: string = url.toString();

        await emailVerificationTokenRepository.createVerificationToken(user.id, verifyToken);

        const emailPrefix: string =
            user.email.split('@')[0] ?? t('ui.page.verify_email.placeholder');
        const emailHtmlContent: string = getVerificationHtml(emailPrefix, verificationUrl, t);

        return await transporter.sendMail({
            from: config.fromEmail,
            to,
            subject: t('ui.page.verify_email.subject'),
            text: t('ui.page.verify_email.email_text'),
            html: emailHtmlContent,
        });
    },

    confirmEmailVerification: async (token: string, user: SafeUser): Promise<VerifyResult> => {
        return await emailVerificationTokenRepository.verifyAndConsumeToken(token, user.id);
    },
};

export default userService;
