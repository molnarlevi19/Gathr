import PDFDocument from 'pdfkit';
import {
    ReportDonation,
    ReportDonationInFundraiser,
    ReportFundraiser,
    ReportTicket,
    UserFinancialReportData,
} from '../types/Report';
import {PdfState} from '../types/PdfState';
import {PdfDocument} from '../types/PdfDocument';
import {TranslateFunction} from '../types/TranslateFunction';

const PAGE_BOTTOM = 700;
const MARGIN: number = 50;
const SUB_INDENT = 10;
const NESTED_LIST_INDENT = 20;
const SECTION_SPACING = 20;
const LINE_SPACING = 15;
export function createUserPdf(data: UserFinancialReportData, t: TranslateFunction): PdfDocument {
    const doc = new PDFDocument({margin: MARGIN});

    const yState: PdfState = {y: MARGIN};

    doc.registerFont('NotoSans', 'src/fonts/NotoSans-Regular.ttf');
    doc.registerFont('NotoSans-Bold', 'src/fonts/NotoSans-Bold.ttf');
    doc.font('NotoSans');

    doc.fontSize(25).text(
        `${t('auth.financial_report.report_for')} ${data.last_name} ${data.first_name}`,
        MARGIN,
        yState.y
    );
    yState.y += 30;
    doc.fontSize(12).text(
        t('auth.financial_report.generated_on') + new Date().toLocaleDateString(),
        MARGIN,
        yState.y
    );
    yState.y += 40;

    drawTickets(doc, yState, MARGIN, data.tickets, t);
    drawDonations(doc, yState, MARGIN, data.donations, t);
    drawFundraisers(doc, yState, MARGIN, data.fundraisers, t);

    doc.end();
    return doc;
}

const ensureSpace = (doc: PdfDocument, yState: PdfState, needed: number): void => {
    if (yState.y + needed > PAGE_BOTTOM) {
        doc.addPage();
        yState.y = MARGIN;
    }
};

const drawTickets = (
    doc: PdfDocument,
    yState: PdfState,
    x: number,
    tickets: ReportTicket[],
    t: TranslateFunction
) => {
    ensureSpace(doc, yState, 30);
    doc.fontSize(16)
        .fillColor('blue')
        .text(t('auth.financial_report.tickets_label'), MARGIN, yState.y);
    yState.y += 25;
    doc.fillColor('black');

    tickets.forEach((ticket: ReportTicket) => {
        ensureSpace(doc, yState, 120);
        doc.fontSize(11)
            .font('NotoSans-Bold')
            .text(`${ticket.event_occurrence.title}`, x, yState.y);
        yState.y += LINE_SPACING;

        doc.font('NotoSans').fontSize(10);
        doc.text(
            `${t('auth.financial_report.date')} ${new Date(ticket.purchase_date).toLocaleDateString()}`,
            x + SUB_INDENT,
            yState.y
        );
        yState.y += LINE_SPACING;
        doc.text(
            `${t('auth.financial_report.price')} ${ticket.price} ${ticket.currency_code}`,
            x + SUB_INDENT,
            yState.y
        );
        yState.y += LINE_SPACING;
        doc.text(t('auth.financial_report.ticket_code'), x + SUB_INDENT, yState.y, {
            continued: true,
        });
        doc.font('Courier').fontSize(9).text(` ${ticket.ticket_code}`);

        const codeHeight: number = doc.heightOfString(ticket.ticket_code, {width: 400});
        yState.y += codeHeight + LINE_SPACING;
    });
};

const drawDonations = (
    doc: PdfDocument,
    yState: PdfState,
    x: number,
    donations: ReportDonation[],
    t: TranslateFunction
) => {
    yState.y += SECTION_SPACING;
    ensureSpace(doc, yState, 30);
    doc.fontSize(16)
        .fillColor('blue')
        .text(t('auth.financial_report.donation_label'), MARGIN, yState.y);
    yState.y += 25;
    doc.fillColor('black');

    donations.forEach((donation: ReportDonation) => {
        ensureSpace(doc, yState, 60);
        doc.fontSize(11).text(
            `${t('auth.financial_report.donated')} ${donation.amount} ${donation.currency_code} \
 ${t('auth.financial_report.to')} ${donation.fundraiser.title}`,
            x,
            yState.y
        );
        yState.y += LINE_SPACING;
        doc.fontSize(10).fillColor('grey').text(`"${donation.message}"`, x, yState.y);
        yState.y += LINE_SPACING;
        doc.fillColor('black');
    });
};

const drawFundraisers = (
    doc: PdfDocument,
    yState: PdfState,
    x: number,
    fundraisers: ReportFundraiser[],
    t: TranslateFunction
) => {
    yState.y += SECTION_SPACING;
    ensureSpace(doc, yState, 30);
    doc.font('NotoSans-Bold')
        .fontSize(16)
        .fillColor('orange')
        .text(t('auth.financial_report.fundraiser_label'), MARGIN, yState.y);

    yState.y += 25;
    doc.fillColor('black');

    fundraisers.forEach((fundraiser: ReportFundraiser) => {
        ensureSpace(doc, yState, 120);
        doc.fontSize(12).font('NotoSans-Bold').text(fundraiser.title, x, yState.y);
        yState.y += LINE_SPACING;

        const progress: string = Math.min(
            (fundraiser.current_total / fundraiser.goal_amount) * 100,
            100
        ).toFixed(1);
        doc.font('NotoSans')
            .fontSize(10)
            .text(
                `${t('auth.financial_report.goal')} ${fundraiser.goal_amount} | \
 ${t('auth.financial_report.raised')} ${fundraiser.current_total} (${progress}%)`,
                x + SUB_INDENT,
                yState.y
            );
        yState.y += 20;

        if (fundraiser.donations && fundraiser.donations.length > 0) {
            doc.fontSize(9).text(
                t('auth.financial_report.recent_donations'),
                x + NESTED_LIST_INDENT,
                yState.y
            );
            yState.y += 12;
            fundraiser.donations.forEach((fd: ReportDonationInFundraiser) => {
                ensureSpace(doc, yState, 25);
                doc.text(
                    `- ${fd.amount} ${fd.currency_code} - ${new Date(fd.donated_at).toLocaleDateString()}`,
                    x + NESTED_LIST_INDENT,
                    yState.y
                );
                yState.y += LINE_SPACING;
            });
        }
        yState.y += 20;
    });
};
