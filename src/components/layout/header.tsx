import Link from 'next/link';
import { BookOpen } from 'lucide-react';
import { NavLink } from './nav-link';

export function Header() {
  return (
    <header className="bg-background/80 sticky top-0 z-50 w-full border-b backdrop-blur">
      <div className="container flex h-16 items-center">
        <Link href="/" className="mr-6 flex items-center gap-2">
          <BookOpen className="h-6 w-6 text-primary" />
          <span className="font-bold text-lg font-headline">Learnify</span>
        </Link>
        <nav className="flex items-center gap-4 text-sm lg:gap-6">
          <NavLink href="/courses">Courses</NavLink>
          <NavLink href="/test-series">Test Series</NavLink>
          <NavLink href="/about">About</NavLink>
        </nav>
      </div>
    </header>
  );
}
