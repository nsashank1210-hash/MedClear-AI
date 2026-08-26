import Link from 'next/link';
import { ShieldPlus } from 'lucide-react';
import { Button } from './ui/button';

export function Navbar() {
  return (
    <nav className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4 flex h-16 items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <ShieldPlus className="h-6 w-6 text-teal-600" />
          <span className="text-xl font-bold tracking-tight">MedClear AI</span>
        </Link>
        <div className="hidden md:flex items-center gap-6 text-sm font-medium">
          <Link href="/#how-it-works" className="transition-colors hover:text-foreground/80 text-foreground/60">How It Works</Link>
          <Link href="/#features" className="transition-colors hover:text-foreground/80 text-foreground/60">Features</Link>
          <Link href="/safety" className="transition-colors hover:text-foreground/80 text-foreground/60">Safety</Link>
          <Link href="/about" className="transition-colors hover:text-foreground/80 text-foreground/60">About</Link>
        </div>
        <div className="flex items-center gap-4">
          <Link href="/analyze">
            <Button className="bg-teal-600 hover:bg-teal-700 text-white">Analyze My Report</Button>
          </Link>
        </div>
      </div>
    </nav>
  );
}
