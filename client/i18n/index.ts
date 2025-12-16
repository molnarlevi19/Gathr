import resourcesToBackend from 'i18next-resources-to-backend';
import i18n from 'i18next';
import {initReactI18next} from 'react-i18next';
import {APP_LANGUAGE_STORE, DEFAULT_APP_LANGUAGE} from '../../common/constants/constants.ts';

i18n
    .use(initReactI18next)
    .use(
        resourcesToBackend((language: string) => {
            return import(`../../common/lang/${language}.json`);
        })
    )
    .init({
        lng: localStorage.getItem(APP_LANGUAGE_STORE) || DEFAULT_APP_LANGUAGE,
        fallbackLng: DEFAULT_APP_LANGUAGE,
    });
