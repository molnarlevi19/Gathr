import middleware from 'i18next-http-middleware';
import Backend from 'i18next-fs-backend';
import i18next from 'i18next';
import path from 'path';
import {APP_LANGUAGE_HEADER, DEFAULT_APP_LANGUAGE} from '@common/constants/constants';

i18next
    .use(Backend)
    .use(middleware.LanguageDetector)
    .init({
        backend: {
            loadPath: path.join(__dirname, '../../common/lang/{{lng}}.json'),
        },
        detection: {
            order: ['header', 'querystring', 'cookie'],
            lookupHeader: APP_LANGUAGE_HEADER,
            caches: ['cookie'],
        },
        fallbackLng: DEFAULT_APP_LANGUAGE,
        preload: [DEFAULT_APP_LANGUAGE],
    });

export default i18next;
