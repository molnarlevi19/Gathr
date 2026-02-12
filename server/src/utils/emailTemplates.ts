import {TranslateFunction} from '../types/TranslateFunction';

export function getVerificationHtml(username: string, link: string, t: TranslateFunction): string {
    return `
        <div style="font-family: Arial, sans-serif; max-width: 600px; 
        margin: 0 auto; padding: 20px; border: 1px solid #e1e1e1; border-radius: 10px;">
            <h2 style="color: #333;">Hello ${username},</h2>
            <p style="color: #555; line-height: 1.5;">
                ${t('ui.page.verify_email.email_welcome')}
                </p>
            
            <div style="text-align: center; margin: 30px 0;">
                <a href="${link}" 
                   style="background-color: #4A90E2; color: white; padding: 14px 28px; 
                   text-decoration: none; border-radius: 5px; font-weight: bold; display: inline-block;">
                    ${t('ui.page.verify_email.verify_button')}
                </a>
            </div>

            <hr style="border: 0; border-top: 1px solid #eee; margin: 20px 0;">
            <p style="color: #999; font-size: 12px;">${t('ui.page.verify_email.security_disclaimer')}</p>
        </div>
    `;
}
