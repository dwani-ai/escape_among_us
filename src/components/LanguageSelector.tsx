'use client';

import React from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { Language } from '@/lib/translations';

interface LanguageSelectorProps {
  variant?: 'full' | 'compact';
}

const languages: { code: Language; name: string; flag: string }[] = [
  { code: 'en', name: 'English', flag: '🇬🇧' },
  { code: 'de', name: 'Deutsch', flag: '🇩🇪' },
];

export const LanguageSelector: React.FC<LanguageSelectorProps> = ({ variant = 'full' }) => {
  const { language, setLanguage } = useLanguage();

  if (variant === 'compact') {
    return (
      <div className="flex items-center gap-1">
        {languages.map((lang) => (
          <button
            key={lang.code}
            onClick={() => setLanguage(lang.code)}
            className={`w-10 h-10 rounded-lg flex items-center justify-center text-xl transition-all ${
              language === lang.code
                ? 'bg-white/20 scale-110 ring-2 ring-white/50'
                : 'bg-slate-700/50 hover:bg-slate-600/50'
            }`}
            title={lang.name}
          >
            {lang.flag}
          </button>
        ))}
      </div>
    );
  }

  return (
    <div className="flex items-center gap-2 bg-slate-800/50 rounded-xl p-2">
      {languages.map((lang) => (
        <button
          key={lang.code}
          onClick={() => setLanguage(lang.code)}
          className={`flex items-center gap-2 px-3 py-2 rounded-lg transition-all ${
            language === lang.code
              ? 'bg-white/20 text-white'
              : 'text-slate-400 hover:text-white hover:bg-white/10'
          }`}
        >
          <span className="text-xl">{lang.flag}</span>
          <span className="text-sm font-medium">{lang.name}</span>
        </button>
      ))}
    </div>
  );
};

export default LanguageSelector;
