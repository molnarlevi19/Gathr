import userRepository from '../repositories/userRepository';
import {AppLanguage} from '@prisma/client';
import logger from '../logger/logger';
import {Response} from 'express';
import {createUserPdf} from '../generators/userPdfCreation';
import {UserFinancialReportData} from '../types/Report';
import {requestContext, RequestStore} from '../config/requestContext';
import {PdfDocument} from '../types/PdfDocument';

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

        const store: RequestStore | undefined = requestContext.getStore();
        const translate: ((key: string) => string) | undefined = store?.translate;
        if (!translate) return false;

        res.setHeader('Content-Type', 'application/pdf');
        res.setHeader('Content-Disposition', `attachment; filename=financial-report.pdf`);

        const pdfDoc: PdfDocument = createUserPdf(financialUserInformation, translate);
        pdfDoc.pipe(res);

        return true;
    },
};

export default userService;
