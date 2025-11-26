"use client";

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Sparkles } from 'lucide-react';
import { useTranslation } from '@/hooks/use-translation';
import { useEffect, useState, useMemo } from 'react';
import { Skeleton } from './ui/skeleton';
import { legalQuotes } from '@/lib/quotes';

type LanguageKey = 'English' | 'Hindi' | 'Kannada';

export function LawOfTheDay({ language = 'English' }: { language?: LanguageKey }) {
  const { t } = useTranslation();
  const [lawOfTheDay, setLawOfTheDay] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const todaysQuote = useMemo(() => {
    const quotesForLanguage = legalQuotes[language] || legalQuotes['English'];
    const dayOfYear = Math.floor((Date.now() - new Date(new Date().getFullYear(), 0, 0).getTime()) / 86400000);
    const quoteIndex = dayOfYear % quotesForLanguage.length;
    return quotesForLanguage[quoteIndex];
  }, [language]);

  useEffect(() => {
    setIsLoading(true);
    // Simulate a small delay for a smoother loading experience
    const timer = setTimeout(() => {
      setLawOfTheDay(todaysQuote);
      setIsLoading(false);
    }, 250);

    return () => clearTimeout(timer);
  }, [todaysQuote]);

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium font-headline">{t('law_of_the_day.title')}</CardTitle>
        <Sparkles className="h-4 w-4 text-muted-foreground" />
      </CardHeader>
      <CardContent>
        {isLoading ? (
          <div className="space-y-2">
            <Skeleton className="h-4 w-[250px]" />
            <Skeleton className="h-4 w-[200px]" />
          </div>
        ) : (
          <p className="text-sm text-muted-foreground">
            {lawOfTheDay}
          </p>
        )}
      </CardContent>
    </Card>
  );
}
