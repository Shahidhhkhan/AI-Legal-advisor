
"use client";

import { PageHeader } from "@/components/page-header";
import { ExternalLink } from "lucide-react";
import React from "react";
import { useTranslation } from "@/hooks/use-translation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function LegalDatabasePage() {
  const { t } = useTranslation();

  return (
    <>
      <PageHeader
        title={t('legal_database.title')}
        description={t('legal_database.description')}
      />
      <div className="flex justify-center pt-8">
        <Card className="w-full max-w-2xl">
            <CardHeader>
                <CardTitle className="font-headline text-xl">{t('legal_database.full_code_title')}</CardTitle>
                <CardDescription>{t('legal_database.full_code_description')}</CardDescription>
            </CardHeader>
            <CardContent>
                <p className="mb-4 text-sm text-muted-foreground">
                    {t('legal_database.full_code_intro')}
                </p>
                <ul className="mb-6 list-disc pl-5 space-y-2 text-sm text-muted-foreground">
                    <li>{t('legal_database.point_1')}</li>
                    <li>{t('legal_database.point_2')}</li>
                    <li>{t('legal_database.point_3')}</li>
                </ul>
                <Button asChild className="w-full">
                    <a href="https://www.indiacode.nic.in/" target="_blank" rel="noopener noreferrer">
                        {t('legal_database.visit_website')} <ExternalLink className="ml-2 h-4 w-4" />
                    </a>
                </Button>
            </CardContent>
        </Card>
      </div>
    </>
  );
}
