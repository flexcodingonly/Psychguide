import React, { createContext, useContext } from 'react';
import { AppLanguage } from '../types';

interface LanguageContextValue {
  lang: AppLanguage;
  isEn: boolean;
  setLanguage: (nextLang: AppLanguage) => void;
  toggleLanguage: () => void;
}

const LanguageContext = createContext<LanguageContextValue>({
  lang: 'tr',
  isEn: false,
  setLanguage: () => {},
  toggleLanguage: () => {}
});

interface LanguageProviderProps {
  lang: AppLanguage;
  setLanguage: (nextLang: AppLanguage) => void;
  children: React.ReactNode;
}

export const LanguageProvider: React.FC<LanguageProviderProps> = ({
  lang,
  setLanguage,
  children
}) => {
  const toggleLanguage = () => {
    setLanguage(lang === 'tr' ? 'en' : 'tr');
  };

  return (
    <LanguageContext.Provider
      value={{
        lang,
        isEn: lang === 'en',
        setLanguage,
        toggleLanguage
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
};

export function useLanguage(): LanguageContextValue {
  return useContext(LanguageContext);
}
