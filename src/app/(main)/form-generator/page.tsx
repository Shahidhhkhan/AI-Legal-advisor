
"use client";

import { useRef, useState } from "react";
import { PageHeader } from "@/components/page-header";
import { useTranslation } from "@/hooks/use-translation";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Loader2, FileDown, Bot } from "lucide-react";
import { generateForm, GenerateFormOutput } from "@/ai/flows/generate-form";
import { getFromCache, setInCache } from "@/ai/cache";

export default function FormGeneratorPage() {
  const { t, currentLang } = useTranslation();
  const [formDescription, setFormDescription] = useState("");
  const [result, setResult] = useState<GenerateFormOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const formRef = useRef<HTMLDivElement>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formDescription) return;

    setIsLoading(true);
    setResult(null);
    setError(null);
    
    const cacheKey = `${currentLang}:form:${formDescription.toLowerCase()}`;
    const cachedResult = getFromCache<GenerateFormOutput>(cacheKey);

    if (cachedResult) {
      setResult(cachedResult);
      setIsLoading(false);
      return;
    }

    try {
      const response = await generateForm({ formDescription, language: currentLang });
      setResult(response);
      setInCache(cacheKey, response);
    } catch (err) {
      setError(t('ai_lookup.error_description'));
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleDownload = () => {
    window.print();
  };

  return (
    <>
      <PageHeader
        title={t('nav.form-generator')}
        description={t('form_generator.description')}
        className="print:hidden"
      />
      <div className="space-y-8 pt-8 print:pt-0">
        <Card className="w-full max-w-3xl mx-auto print:hidden">
          <CardHeader>
            <CardTitle className="font-headline">{t('form_generator.title')}</CardTitle>
            <CardDescription>{t('form_generator.card_description')}</CardDescription>
          </CardHeader>
          <form onSubmit={handleSubmit}>
            <CardContent>
              <div className="grid w-full items-center gap-4">
                <div className="flex flex-col space-y-1.5">
                  <Label htmlFor="form-description">{t('form_generator.label')}</Label>
                  <Input
                    id="form-description"
                    placeholder={t('form_generator.placeholder')}
                    value={formDescription}
                    onChange={(e) => setFormDescription(e.target.value)}
                    disabled={isLoading}
                  />
                </div>
              </div>
            </CardContent>
            <CardFooter>
              <Button type="submit" disabled={isLoading || !formDescription}>
                {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Bot className="mr-2 h-4 w-4" />}
                {t('form_generator.button_text')}
              </Button>
            </CardFooter>
          </form>
        </Card>

        {isLoading && (
            <div className="flex justify-center w-full max-w-3xl mx-auto">
                <Loader2 className="h-8 w-8 animate-spin" />
            </div>
        )}

        {error && (
            <Alert variant="destructive" className="w-full max-w-3xl mx-auto print:hidden">
            <AlertTitle>{t('ai_lookup.error_title')}</AlertTitle>
            <AlertDescription>{error}</AlertDescription>
        </Alert>
        )}

        {result && (
          <Card className="w-full max-w-3xl mx-auto print:shadow-none print:border-none">
            <CardHeader className="flex flex-row items-center justify-between print:hidden">
              <div>
                <CardTitle className="font-headline">{result.title}</CardTitle>
                <CardDescription>{t('form_generator.result_description')}</CardDescription>
              </div>
              <Button onClick={handleDownload} variant="outline">
                <FileDown className="mr-2 h-4 w-4" />
                {t('form_generator.download_pdf')}
              </Button>
            </CardHeader>
            <CardContent className="print:p-0">
                <div 
                    id="form-to-download" 
                    ref={formRef} 
                    className="bg-white text-black p-8 printable-form"
                    dangerouslySetInnerHTML={{ __html: result.content }}
                    />
            </CardContent>
          </Card>
        )}
      </div>
    </>
  );
}
