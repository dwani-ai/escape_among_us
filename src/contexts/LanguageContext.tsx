'use client';

import React, { createContext, useContext, useState, useCallback, ReactNode } from 'react';
import { Language, translations, UITranslation, RoomTranslation } from '@/lib/translations';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: UITranslation;
  getRoom: (roomId: string) => RoomTranslation | undefined;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>('en');

  const setLanguage = useCallback((lang: Language) => {
    setLanguageState(lang);
    // Persist preference
    if (typeof window !== 'undefined') {
      localStorage.setItem('escape-among-us-lang', lang);
    }
  }, []);

  // Load saved preference on mount
  React.useEffect(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('escape-among-us-lang') as Language;
      if (saved && (saved === 'en' || saved === 'de')) {
        setLanguageState(saved);
      }
    }
  }, []);

  const t = translations[language].ui;
  
  const getRoom = useCallback((roomId: string): RoomTranslation | undefined => {
    return translations[language].rooms[roomId];
  }, [language]);

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t, getRoom }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}
