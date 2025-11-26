
"use client";

import { AppLogo } from '@/components/app-logo';
import { SidebarNav } from '@/components/sidebar-nav';
import {
  SidebarProvider,
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarInset,
  SidebarTrigger,
  SidebarFooter,
} from '@/components/ui/sidebar';
import { Button } from '@/components/ui/button';
import { CircleUser, Settings } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { ThemeToggle } from '@/components/theme-toggle';
import { LanguageToggle } from '@/components/language-toggle';
import { useTranslation } from '@/hooks/use-translation';
import { Suspense, useEffect, useState } from 'react';

function LayoutContent({ children }: { children: React.ReactNode }) {
  const { t } = useTranslation();

  return (
    <SidebarProvider>
        <Sidebar>
        <SidebarHeader>
            <AppLogo />
        </SidebarHeader>
        <SidebarContent>
            <SidebarNav />
        </SidebarContent>
        <SidebarFooter>
            <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="justify-start w-full gap-2 p-2 h-auto">
                <Avatar className="size-8">
                    <AvatarFallback>U</AvatarFallback>
                    </Avatar>
                    <div className="text-left">
                    <p className="text-sm font-medium">{t('user_menu.label_normal')}</p>
                    <p className="text-xs text-muted-foreground">{t('user_menu.email')}</p>
                    </div>
                </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-56" align="end" forceMount>
                <DropdownMenuLabel className="font-normal">
                <div className="flex flex-col space-y-1">
                    <p className="text-sm font-medium leading-none">{t('user_menu.label_normal')}</p>
                    <p className="text-xs leading-none text-muted-foreground">
                    {t('user_menu.email')}
                    </p>
                </div>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem>
                <CircleUser className="mr-2 h-4 w-4" />
                <span>{t('user_menu.profile')}</span>
                </DropdownMenuItem>
                <DropdownMenuItem>
                <Settings className="mr-2 h-4 w-4" />
                <span>{t('user_menu.settings')}</span>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem>
                <span>{t('user_menu.logout')}</span>
                </DropdownMenuItem>
            </DropdownMenuContent>
            </DropdownMenu>
        </SidebarFooter>
        </Sidebar>
        <SidebarInset>
            <main>
                <header className="sticky top-0 z-30 flex h-14 items-center gap-4 border-b bg-background px-4 sm:static sm:h-auto sm:border-0 sm:bg-transparent sm:px-6">
                    <SidebarTrigger className="md:hidden" />
                    <div className="flex-1" />
                    <LanguageToggle />
                    <ThemeToggle />
                </header>
                <div className="flex flex-1 flex-col gap-4 p-4 sm:px-6 sm:py-0 md:gap-8">
                    <Suspense fallback={<div className="min-h-screen" />}>
                        {children}
                    </Suspense>
                </div>
            </main>
        </SidebarInset>
    </SidebarProvider>
  );
}

export default function MainLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
    const [isClient, setIsClient] = useState(false)
 
    useEffect(() => {
        setIsClient(true)
    }, [])

  return (
    <Suspense fallback={<div className="min-h-screen" />}>
        {isClient ? <LayoutContent>{children}</LayoutContent> : <div className="min-h-screen" />}
    </Suspense>
  )
}
