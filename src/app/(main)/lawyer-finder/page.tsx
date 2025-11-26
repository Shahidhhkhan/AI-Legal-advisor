
"use client";

import { useState, useEffect, useMemo } from "react";
import { PageHeader } from "@/components/page-header";
import { useTranslation } from "@/hooks/use-translation";
import { lawyers as allLawyers, Lawyer } from "@/lib/lawyers";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Mail, Phone, MapPin, Search } from "lucide-react";
import { useDebounce } from "@/hooks/use-debounce";

function LawyerCard({ lawyer, t }: { lawyer: Lawyer; t: (key: string) => string; }) {
    const name = t(`lawyer_finder.lawyers.${lawyer.id}.name`);
    const specialization = t(`lawyer_finder.lawyers.${lawyer.id}.specialization`);
    const address = t(`lawyer_finder.lawyers.${lawyer.id}.address`);
    const city = t(`lawyer_finder.lawyers.${lawyer.id}.city`);
    const state = t(`lawyer_finder.lawyers.${lawyer.id}.state`);

    return (
        <Card>
            <CardHeader>
                <div className="flex justify-between items-start">
                    <div>
                        <CardTitle className="text-xl font-headline">{name}</CardTitle>
                        <p className="text-sm text-muted-foreground">{specialization}</p>
                    </div>
                </div>
            </CardHeader>
            <CardContent className="space-y-4">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <MapPin className="h-4 w-4" />
                    <span>{address}, {city}, {state}</span>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                    <Button variant="outline" size="sm" asChild>
                        <a href={`tel:${lawyer.phone}`}>
                            <Phone className="mr-2 h-4 w-4" />
                            {lawyer.phone}
                        </a>
                    </Button>
                    <Button variant="outline" size="sm" asChild>
                        <a href={`mailto:${lawyer.email}`}>
                            <Mail className="mr-2 h-4 w-4" />
                            {lawyer.email}
                        </a>
                    </Button>
                </div>
            </CardContent>
        </Card>
    );
}

export default function LawyerFinderPage() {
  const { t, currentLang } = useTranslation();
  const [searchQuery, setSearchQuery] = useState("");
  const debouncedSearchQuery = useDebounce(searchQuery, 300);

  const filteredLawyers = useMemo(() => {
    const lowercasedQuery = debouncedSearchQuery.toLowerCase();
    
    if (!lowercasedQuery) {
        return allLawyers;
    }

    const translate = (key: string) => {
        const langFile = { English: 'en', Hindi: 'hi', Kannada: 'kn' }[currentLang] || 'en';
        try {
            const locales = require(`@/lib/locales/${langFile}.json`);
            const keys = key.split('.');
            let result: any = locales;
            for (const k of keys) {
                result = result?.[k];
                if (result === undefined) return key;
            }
            return result;
        } catch (e) {
            return key;
        }
    };
    
    return allLawyers.filter((lawyer) => {
        const name = t(`lawyer_finder.lawyers.${lawyer.id}.name`).toLowerCase();
        const specialization = t(`lawyer_finder.lawyers.${lawyer.id}.specialization`).toLowerCase();
        const city = t(`lawyer_finder.lawyers.${lawyer.id}.city`).toLowerCase();
        const state = t(`lawyer_finder.lawyers.${lawyer.id}.state`).toLowerCase();
        
        return name.includes(lowercasedQuery) ||
               specialization.includes(lowercasedQuery) ||
               city.includes(lowercasedQuery) ||
               state.includes(lowercasedQuery);
    });
  }, [debouncedSearchQuery, t, currentLang]);
  
  return (
    <>
      <PageHeader
        title={t('lawyer_finder.title')}
        description={t('lawyer_finder.description')}
      />
       <div className="space-y-8 pt-8">
        <Card>
            <CardHeader>
                <div className="w-full max-w-md flex gap-2">
                    <div className="relative flex-grow">
                        <Input 
                            type="search"
                            placeholder={t('lawyer_finder.search_placeholder')}
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="pr-10"
                        />
                         <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
                            <Search className="h-5 w-5 text-muted-foreground" />
                        </div>
                    </div>
                </div>
            </CardHeader>
            <CardContent>
                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {filteredLawyers.map(lawyer => (
                        <LawyerCard key={lawyer.id} lawyer={lawyer as Lawyer} t={t} />
                    ))}
                </div>
                 {filteredLawyers.length === 0 && (
                    <div className="text-center py-12 text-muted-foreground">
                        <p>{t('lawyer_finder.no_results')}</p>
                    </div>
                )}
            </CardContent>
        </Card>
       </div>
    </>
  );
}
