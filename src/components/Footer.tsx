import Link from 'next/link';
import { ShieldPlus } from 'lucide-react';

export function Footer() {
  return (
    <footer className="border-t bg-slate-50 py-12 dark:bg-slate-950">
      <div className="container mx-auto px-4 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <Link href="/" className="flex items-center gap-2 mb-4">
            <ShieldPlus className="h-5 w-5 text-teal-600" />
            <span className="text-lg font-semibold tracking-tight">MedClear AI</span>
          </Link>
          <p className="text-sm text-slate-500">
            Making medical information easier to understand.
          </p>
        </div>
        <div>
          <h3 className="mb-4 text-sm font-semibold">Product</h3>
          <ul className="space-y-3 text-sm text-slate-500">
            <li><Link href="/#how-it-works" className="hover:text-slate-900">How It Works</Link></li>
            <li><Link href="/analyze" className="hover:text-slate-900">Upload Report</Link></li>
            <li><Link href="/demo" className="hover:text-slate-900">Try Demo</Link></li>
          </ul>
        </div>
        <div>
          <h3 className="mb-4 text-sm font-semibold">Legal</h3>
          <ul className="space-y-3 text-sm text-slate-500">
            <li><Link href="/safety" className="hover:text-slate-900">Safety</Link></li>
            <li><Link href="/privacy" className="hover:text-slate-900">Privacy Policy</Link></li>
            <li><Link href="/about" className="hover:text-slate-900">About</Link></li>
          </ul>
        </div>
        <div>
          <h3 className="mb-4 text-sm font-semibold">Important Disclaimer</h3>
          <p className="text-xs text-slate-500 leading-relaxed">
            MedClear AI is an educational information tool and does not provide medical diagnosis or treatment. Always consult with a qualified healthcare professional.
          </p>
        </div>
      </div>
      <div className="container mx-auto px-4 mt-12 pt-8 border-t border-slate-200 dark:border-slate-800 text-center text-sm text-slate-500">
        © {new Date().getFullYear()} MedClear AI. All rights reserved.
      </div>
    </footer>
  );
}
