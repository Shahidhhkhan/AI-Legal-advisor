
"use client";

import type { Metadata } from 'next';
import { Toaster } from '@/components/ui/toaster';
import './globals.css';
import { cn } from '@/lib/utils';
import { ThemeProvider } from '@/components/theme-provider';
import { AppLogo } from "@/components/app-logo";
import { useTranslation } from "@/hooks/use-translation";
import { LanguageToggle } from "@/components/language-toggle";
import { ThemeToggle } from "@/components/theme-toggle";

function Header() {
    const { t } = useTranslation();
    return (
        <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
            <div className="container flex h-14 items-center">
                <div className="mr-4 flex">
                    <AppLogo />
                </div>
            </div>
        </header>
    )
}

function Footer() {
    const { t } = useTranslation();
    return (
        <footer className="py-6 md:px-8 md:py-0">
            <div className="container flex flex-col items-center justify-between gap-4 md:h-24 md:flex-row">
                <p className="text-center text-sm leading-loose text-muted-foreground md:text-left">
                    {t('landing.footer_text')}
                </p>
            </div>
        </footer>
    )
}

function AppShell({ children }: { children: React.ReactNode }) {
    return (
        <>
            <Header />
            <div className="flex-1 flex flex-col">{children}</div>
            <Footer />
        </>
    );
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <title>Court Guide</title>
        <meta name="description" content="Your guide to the Indian legal system." />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Roboto:wght@400;700&family=Playfair+Display:wght@700&display=swap" rel="stylesheet" />
      </head>
      <body 
        className={cn("min-h-screen bg-background font-sans antialiased")}
        style={{
          '--font-body': "'Roboto', sans-serif",
          '--font-headline': "'Playfair Display', serif",
        } as React.CSSProperties}
      >
        <ThemeProvider
            attribute="class"
            defaultTheme="system"
            enableSystem
            disableTransitionOnChange
        >
          <div className="relative flex min-h-screen flex-col">
              <AppShell>{children}</AppShell>
          </div>
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  );
}
