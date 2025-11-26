import {
  LayoutDashboard,
  Landmark,
  Scale,
  Briefcase,
  NotebookPen,
} from 'lucide-react';

export const NAV_LINKS = [
  {
    href: '/dashboard',
    labelKey: 'nav.dashboard',
    icon: LayoutDashboard,
  },
  {
    href: '/lawyer-finder',
    labelKey: 'nav.lawyer-finder',
    icon: Briefcase,
  },
  {
    href: '/legal-database',
    labelKey: 'nav.legal-database',
    icon: Scale,
  },
  {
    href: '/court-directory',
    labelKey: 'nav.court-directory',
    icon: Landmark,
  },
  {
    href: '/form-generator',
    labelKey: 'nav.form-generator',
    icon: NotebookPen,
  },
];
