"use client";

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import type { ComponentProps } from 'react';

type NavLinkProps = ComponentProps<typeof Link>;

export function NavLink(props: NavLinkProps) {
  const pathname = usePathname();
  const isActive = pathname.startsWith(props.href.toString());

  return (
    <Link
      className={cn(
        'transition-colors hover:text-foreground/80',
        isActive ? 'text-foreground font-semibold' : 'text-foreground/60'
      )}
      {...props}
    />
  );
}
