import { Gavel } from 'lucide-react';
import { cn } from '@/lib/utils';

export function AppLogo({ className }: { className?: string }) {
  return (
    <div className={cn("flex items-center gap-2", className)}>
      <Gavel className="size-6 text-primary" />
      <h1 className="text-xl font-bold tracking-tight text-foreground font-headline">
        Court Guide
      </h1>
    </div>
  );
}
