
"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { useTranslation } from "@/hooks/use-translation";
import { ArrowRight } from "lucide-react";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export default function LandingPage() {
    const { t } = useTranslation();
    const landingHeroImage = PlaceHolderImages.find(p => p.id === 'landing-emblem');
    const [isClient, setIsClient] = useState(false);

    useEffect(() => {
        setIsClient(true);
    }, []);

    return (
      <div 
        className="relative flex-1 flex items-center justify-center bg-cover bg-center"
        style={isClient && landingHeroImage ? { backgroundImage: `url(${landingHeroImage.imageUrl})` } : {}}
        data-ai-hint={landingHeroImage?.imageHint}
      >
        <div className="absolute inset-0 bg-black/60 z-10" />
        <section className="w-full z-20">
            <div className="container flex max-w-[64rem] flex-col items-center gap-6 text-center animate-in fade-in slide-in-from-bottom-12 duration-1000">
                <h1 className="font-headline text-3xl font-bold text-white sm:text-5xl md:text-6xl lg:text-7xl">
                    {t('landing.title')}
                </h1>
                <p className="max-w-[42rem] leading-normal text-slate-200 sm:text-xl sm:leading-8">
                    {t('landing.subtitle')}
                </p>
                <div className="space-x-4">
                    <Button asChild size="lg">
                        <Link href="/dashboard">
                            {t('landing.cta_button')}
                            <ArrowRight className="ml-2 h-5 w-5" />
                        </Link>
                    </Button>
                </div>
            </div>
        </section>
      </div>
    );
}
