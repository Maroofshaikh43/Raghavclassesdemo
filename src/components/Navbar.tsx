import { Menu, X } from 'lucide-react';
import { useState } from 'react';
import { CENTRE_INFO } from '../data/centre';

const NAV_LINKS = [
  { label: 'Courses', href: '#courses' },
  { label: 'Why Us', href: '#why-us' },
  { label: 'Teachers', href: '#teachers' },
  { label: 'Location', href: '#location' },
];

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-6 px-4 sm:px-6 lg:gap-8 lg:px-8">
        <a
          href="#top"
          className="font-display text-base font-bold tracking-tight text-navy-900 whitespace-nowrap shrink-0 sm:text-lg"
        >
          {CENTRE_INFO.name}
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-7 text-sm font-medium text-slate-600 md:flex"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="whitespace-nowrap shrink-0 transition-colors hover:text-navy-900 hover:underline hover:underline-offset-4"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          <a
            href="#enquire"
            className="hidden min-h-[40px] items-center justify-center rounded-xl bg-navy-900 px-5 py-2 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors hover:bg-navy-800 md:inline-flex"
          >
            Enquire
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 text-navy-900 transition-colors hover:bg-navy-50 md:hidden"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          id="mobile-nav"
          aria-label="Mobile navigation"
          className="border-t border-slate-200 bg-white px-4 py-3 md:hidden"
        >
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="flex min-h-[44px] items-center rounded-lg px-3 text-base font-medium text-navy-900 transition-colors hover:bg-navy-50"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#enquire"
              onClick={() => setMenuOpen(false)}
              className="mt-2 flex min-h-[48px] items-center justify-center rounded-xl bg-navy-900 px-5 py-3 text-base font-semibold text-white transition-colors hover:bg-navy-800"
            >
              Send Enquiry
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
