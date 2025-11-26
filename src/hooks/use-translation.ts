
"use client";

import { useSearchParams } from 'next/navigation';
import en from '@/lib/locales/en.json';
import hi from '@/lib/locales/hi.json';
import kn from '@/lib/locales/kn.json';
import { useCallback } from 'react';

type Translations = typeof en;

const translations = {
  English: en,
  Hindi: hi,
  Kannada: kn,
};

type Language = keyof typeof translations;

function getTranslation(lang: Language): Translations {
  return translations[lang] || en;
}

export function useTranslation() {
  const searchParams = useSearchParams();
  const lang = (searchParams.get('lang') as Language) || 'English';

  const t = useCallback((key: string): string => {
    const keys = key.split('.');
    let result: any = getTranslation(lang);
    for (const k of keys) {
      result = result?.[k];
      if (result === undefined) {
        // Fallback to English if translation is missing
        let fallbackResult: any = en;
        for (const fbKey of keys) {
            fallbackResult = fallbackResult?.[fbKey];
            if (fallbackResult === undefined) {
                return key;
            }
        }
        return fallbackResult as string;
      }
    }
    return result as string;
  }, [lang]);
  
  const currentLang = lang;

  return { t, currentLang };
}
