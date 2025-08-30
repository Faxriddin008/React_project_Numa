import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import LanguageDetector from "i18next-browser-languagedetector";

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    fallbackLng: "uz",
    resources: {
      uz: {
        translation: {
          welcome: "Numa Diagnostika klinikasiga xush kelibsiz",
          services: "Xizmatlar bilan tanishish",
        },
      },
      ru: {
        translation: {
          welcome: "Добро пожаловать в клинику Numa Diagnostika",
          services: "Ознакомиться с услугами",
        },
      },
    },
    interpolation: {
      escapeValue: false,
    },
  });

export default i18n;
