
"use client";

import { usePathname } from 'next/navigation';
import { NAV_LINKS } from '@/lib/constants';
import { SidebarMenu, SidebarMenuItem, SidebarMenuButton } from '@/components/ui/sidebar';
import { useTranslation } from '@/hooks/use-translation';

export function SidebarNav() {
  const pathname = usePathname();
  const { t } = useTranslation();

  return (
    <SidebarMenu>
      {NAV_LINKS.map((link) => (
        <SidebarMenuItem key={link.href}>
          <SidebarMenuButton
            asChild
            isActive={pathname === link.href}
            tooltip={t(link.labelKey)}
          >
            <a href={link.href}>
              <link.icon />
              <span>{t(link.labelKey)}</span>
            </a>
          </SidebarMenuButton>
        </SidebarMenuItem>
      ))}
    </SidebarMenu>
  );
}
