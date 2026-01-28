import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

import cs from './locales/cs.json';
import en from './locales/en.json';

const STORAGE_KEY = 'spicegarden-language';

// Get saved language or default to Czech
const getSavedLanguage = (): string => {
  const saved = localStorage.getItem(STORAGE_KEY);
  return saved || 'cs';
};

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources: {
      cs: { translation: cs },
      en: { translation: en },
    },
    lng: getSavedLanguage(),
    fallbackLng: 'cs',
    interpolation: {
      escapeValue: false,
    },
    detection: {
      order: ['localStorage'],
      lookupLocalStorage: STORAGE_KEY,
      caches: ['localStorage'],
    },
  });

// Save language preference when it changes
i18n.on('languageChanged', (lng) => {
  localStorage.setItem(STORAGE_KEY, lng);
  document.documentElement.lang = lng;
});

// Set initial html lang attribute
document.documentElement.lang = getSavedLanguage();

export default i18n;
export { STORAGE_KEY };
