import {
    ABOUT,
    ADVERTISEMENT,
    COMPANY,
    COMPANY_FULL_NAME,
    COMPANY_MAIN_TAG,
    COMPANY_NAME,
    CONTACT,
    COOKIE_POLICY,
    JOBS,
    LEGAL,
    MARKETING,
    PRIVACY_POLICY,
    SERVICES,
    TERMS_OF_USE,
} from '@common/constants/constants.ts';

function Footer() {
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
                        {COMPANY_MAIN_TAG}
                    </p>
                </aside>
                <nav>
                    <h6 className="footer-title">{SERVICES}</h6>
                    <a className="link link-hover">{MARKETING}</a>
                    <a className="link link-hover">{ADVERTISEMENT}</a>
                </nav>
                <nav>
                    <h6 className="footer-title">{COMPANY}</h6>
                    <a className="link link-hover">{ABOUT}</a>
                    <a className="link link-hover">{CONTACT}</a>
                    <a className="link link-hover">{JOBS}</a>
                </nav>
                <nav>
                    <h6 className="footer-title">{LEGAL}</h6>
                    <a className="link link-hover">{TERMS_OF_USE}</a>
                    <a className="link link-hover">{PRIVACY_POLICY}</a>
                    <a className="link link-hover">{COOKIE_POLICY}</a>
                </nav>
            </footer>
        </>
    );
}

export default Footer;
