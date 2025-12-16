import { useTranslation } from 'react-i18next';
import React from 'react';
import './App.css';

const LANGUAGES = [
    { code: 'en', label: 'English' },
    { code: 'de', label: 'German' },
    { code: 'fr', label: 'French' },
    { code: 'esp', label: 'Spanish' }
];

function App() {
    const { t, i18n } = useTranslation();

    const onChangeLanguage = (e: React.ChangeEvent<HTMLSelectElement>) => {
        const selectedLang = e.target.value;
        i18n.changeLanguage(selectedLang);
        localStorage.setItem('app_language', selectedLang);
    };

    return (
        <div className="app-container">
            <h1>{t('general.app_description')}</h1>

            <div className="language-selector">
                <label htmlFor="lang-select">Choose Language: </label>

                <select
                    id="lang-select"
                    value={i18n.language}
                    onChange={onChangeLanguage}
                >
                    {LANGUAGES.map(({ code, label }) => (
                        <option key={code} value={code}>
                            {label}
                        </option>
                    ))}
                </select>
            </div>
        </div>
    );
}

export default App;
