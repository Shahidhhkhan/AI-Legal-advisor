
"use client";

import { useState, useMemo, useCallback } from 'react';
import { PageHeader } from "@/components/page-header";
import { useTranslation } from "@/hooks/use-translation";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Loader2, Mic, Bot, AlertTriangle, Search, Send } from "lucide-react";
import { legalAdvisor, LegalAdvisorOutput } from '@/ai/flows/legal-advisor';
import { getFromCache, setInCache } from '@/ai/cache';
import { Skeleton } from '@/components/ui/skeleton';

// Speech recognition setup
const SpeechRecognition =
  (typeof window !== 'undefined' && (window.SpeechRecognition || window.webkitSpeechRecognition));

function AILookupResults({ result, isLoading }: { result: LegalAdvisorOutput | null, isLoading: boolean }) {
  const { t } = useTranslation();
  
  if (isLoading) {
    return (
      <Card>
        <CardHeader>
          <Skeleton className="h-8 w-1/2" />
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-2">
            <Skeleton className="h-6 w-1/4" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-4/5" />
          </div>
          <div className="space-y-2">
            <Skeleton className="h-6 w-1/4" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-4/5" />
          </div>
           <div className="space-y-2">
            <Skeleton className="h-6 w-1/4" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-4/5" />
          </div>
        </CardContent>
      </Card>
    )
  }

  if (!result) return null;

  const hasContent = result.applicable_laws?.length > 0 || result.legal_actions?.length > 0 || result.how_to_act?.length > 0 || result.required_documents?.length > 0 || result.legal_rights?.length > 0;

  if (!hasContent) return null;

  return (
    <Card>
        <CardHeader>
            <CardTitle>{t('ai_advisor.results_title')}</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
            {result.applicable_laws && result.applicable_laws.length > 0 && (
                <div>
                    <h3 className="text-lg font-semibold mb-2">Applicable Laws</h3>
                    <ul className="list-disc list-inside space-y-2 text-muted-foreground">
                        {result.applicable_laws.map((law, index) => (
                            <li key={index}>{law}</li>
                        ))}
                    </ul>
                </div>
            )}
            
            {result.legal_actions && result.legal_actions.length > 0 && (
                <div>
                    <h3 className="text-lg font-semibold mb-2">Legal Actions to Take</h3>
                    <ol className="list-decimal list-inside space-y-2 text-muted-foreground">
                        {result.legal_actions.map((action, index) => (
                            <li key={index}>{action}</li>
                        ))}
                    </ol>
                </div>
            )}
            
            {result.how_to_act && result.how_to_act.length > 0 && (
                <div>_
                    <h3 className="text-lg font-semibold mb-2">How to Take Action</h3>
                     <ul className="list-disc list-inside space-y-2 text-muted-foreground">
                        {result.how_to_act.map((item, index) => (
                            <li key={index}>{item}</li>
                        ))}
                    </ul>
                </div>
            )}

            {result.required_documents && result.required_documents.length > 0 && (
                <div>
                    <h3 className="text-lg font-semibold mb-2">Required Documents/Proof</h3>
                     <ul className="list-disc list-inside space-y-2 text-muted-foreground">
                        {result.required_documents.map((doc, index) => (
                            <li key={index}>{doc}</li>
                        ))}
                    </ul>
                </div>
            )}

            {result.legal_rights && result.legal_rights.length > 0 && (
                <div>
                    <h3 className="text-lg font-semibold mb-2">Legal Rights and Protections</h3>
                     <ul className="list-disc list-inside space-y-2 text-muted-foreground">
                        {result.legal_rights.map((right, index) => (
                            <li key={index}>{right}</li>
                        ))}
                    </ul>
                </div>
            )}
        </CardContent>
    </Card>
  );
}


export default function DashboardPage() {
  const { t, currentLang } = useTranslation();
  const [query, setQuery] = useState('');
  const [result, setResult] = useState<LegalAdvisorOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isListening, setIsListening] = useState(false);

  const recognition = useMemo(() => {
    if (!SpeechRecognition) return null;
    const instance = new SpeechRecognition();
    instance.continuous = false;
    instance.interimResults = false;
    instance.lang = {
        'English': 'en-US',
        'Hindi': 'hi-IN',
        'Kannada': 'kn-IN',
    }[currentLang] || 'en-US';
    return instance;
  }, [currentLang]);

  const performSearch = useCallback(async (searchQuery: string) => {
    if (!searchQuery) return;

    setIsLoading(true);
    setResult(null);
    setError(null);

    const cacheKey = `${currentLang}:legal:${searchQuery.toLowerCase()}`;
    const cachedResult = getFromCache<LegalAdvisorOutput>(cacheKey);

    if (cachedResult) {
      setResult(cachedResult);
      setIsLoading(false);
      return;
    }

    try {
      const response = await legalAdvisor({ question: searchQuery, language: currentLang });
      setResult(response);
      setInCache(cacheKey, response);
    } catch (err) {
      setError(t('ai_advisor.error_description'));
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  }, [currentLang, t]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    performSearch(query);
  };
  
  const handleVoiceSearch = () => {
    if (!recognition) return;

    if (isListening) {
      recognition.stop();
      setIsListening(false);
      return;
    }

    recognition.start();
    setIsListening(true);

    recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript;
      setQuery(transcript);
      performSearch(transcript);
      setIsListening(false);
    };

    recognition.onerror = (event) => {
      setError(t('ai_advisor.recognition_error'));
      console.error('Speech recognition error', event.error);
      setIsListening(false);
    };
  };

  return (
    <>
      <PageHeader
        title={t('ai_advisor.title')}
        description={t('ai_advisor.description')}
      />
      <div className="space-y-8 pt-4">
        <Card>
            <CardHeader>
                <CardTitle>{t('ai_advisor.label')}</CardTitle>
            </CardHeader>
            <CardContent>
                <form onSubmit={handleSubmit} className="flex gap-2">
                    <div className="relative flex-grow">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                        <Input
                            id="legal-question"
                            placeholder={t('ai_advisor.placeholder')}
                            value={query}
                            onChange={(e) => setQuery(e.target.value)}
                            disabled={isLoading || isListening}
                            className="pl-10"
                        />
                    </div>
                     <Button type="button" size="icon" variant={isListening ? "default" : "outline"} onClick={handleVoiceSearch} disabled={!recognition || isLoading}>
                        <Mic className="h-5 w-5" />
                    </Button>
                    <Button type="submit" size="icon" disabled={isLoading || !query || isListening}>
                        {isLoading ? (
                            <Loader2 className="h-5 w-5 animate-spin" />
                        ) : (
                            <Send className="h-5 w-5" />
                        )}
                        <span className="sr-only">{t('ai_advisor.search_button')}</span>
                    </Button>
                </form>
            </CardContent>
        </Card>

        
        {error && (
            <Alert variant="destructive">
                <AlertTitle>{t('ai_advisor.error_title')}</AlertTitle>
                <AlertDescription>{error}</AlertDescription>
            </Alert>
        )}

        {result ? (
            <AILookupResults result={result} isLoading={isLoading} />
        ) : !isLoading && !error ? (
            <div className="text-center py-16">
                <div className="inline-block bg-yellow-500/10 p-4 rounded-lg">
                    <AlertTriangle className="h-10 w-10 text-yellow-500" />
                </div>
                <p className="mt-6 text-muted-foreground max-w-md mx-auto">{t('ai_advisor.welcome_message_alt')}</p>
            </div>
        ) : null}

        {isLoading && !result && <AILookupResults result={null} isLoading={true} />}

      </div>
    </>
  );
}
