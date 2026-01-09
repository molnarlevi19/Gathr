import {COMPANY_FULL_NAME, COMPANY_NAME} from '@common/constants/constants.ts';
import {useTranslation} from 'react-i18next';

function Footer() {
    const {t} = useTranslation();

    return (
        <>
            <footer className="footer sm:footer-horizontal bg-base-200 text-base-content p-10">
                <aside>
                    <h1 className="text-5xl lg:text-6xl font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-white via-cyan-50 to-cyan-200 drop-shadow-xl select-none font-sans">
                        {COMPANY_NAME}
                    </h1>
                    <p>
                        {COMPANY_FULL_NAME}
                        <br />
                        {t('auth.register.company_tag')}
                    </p>
                </aside>
                <nav>
                    <h6 className="footer-title">{t('footer.services')}</h6>
                    <a className="link link-hover">{t('footer.marketing')}</a>
                    <a className="link link-hover">{t('footer.advertisement')}</a>
                </nav>
                <nav>
                    <h6 className="footer-title">{t('footer.company')}</h6>
                    <a className="link link-hover">{t('footer.about')}</a>
                    <a className="link link-hover">{t('footer.contact')}</a>
                    <a className="link link-hover">{t('footer.jobs')}</a>
                </nav>
                <nav>
                    <h6 className="footer-title">{t('footer.legal')}</h6>
                    <a className="link link-hover">{t('footer.terms_of_use')}</a>
                    <a className="link link-hover">{t('footer.privacy_policy')}</a>
                    <a className="link link-hover">{t('footer.cookie_policy')}</a>
                </nav>
            </footer>
        </>
    );
}

export default Footer;
