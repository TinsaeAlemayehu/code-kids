import React, { createContext, useContext, useState, useEffect } from 'react';
import { translations } from '../data/translations';

const LanguageContext = createContext();

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(() => {
    const saved = localStorage.getItem('codekids_lang');
    return saved || 'en';
  });

  const t = translations[lang];
  const isAr = lang === 'ar';

  useEffect(() => {
    localStorage.setItem('codekids_lang', lang);
    document.documentElement.dir = isAr ? 'rtl' : 'ltr';
    document.documentElement.lang = lang;
    document.title = isAr 
      ? "كود كيدز الإمارات | أكاديمية البرمجة والذكاء الاصطناعي والتميز الأكاديمي"
      : "CodeKids UAE | Kids Coding, AI & Academic Academy";
  }, [lang, isAr]);

  const toggleLang = () => {
    setLang(prev => prev === 'en' ? 'ar' : 'en');
  };

  return (
    <LanguageContext.Provider value={{ lang, setLang, toggleLang, t, isAr }}>
      <div className={isAr ? 'font-tajawal' : 'font-nunito'}>
        {children}
      </div>
    </LanguageContext.Provider>
  );
}

export const useLang = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLang must be used within a LanguageProvider');
  }
  return context;
};
