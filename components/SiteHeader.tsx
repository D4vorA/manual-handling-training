'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Menu, X, Phone, ExternalLink, ChevronDown } from 'lucide-react';
import { BOOKING_URL, PHONE, PHONE_HREF } from '@/lib/seo';

const navLinks = [
  { label: 'Course Details', href: '/course' },
  {
    label: 'Services',
    href: '#',
    children: [
      { label: 'On-Site Training', href: '/on-site-training' },
      { label: 'Refresher Course', href: '/refresher' },
      { label: 'Legal Requirements', href: '/legal-requirements' },
    ],
  },
  {
    label: 'Locations',
    href: '/locations',
    children: [
      { label: 'Dublin', href: '/locations/dublin' },
      { label: 'Cork', href: '/locations/cork' },
      { label: 'Galway', href: '/locations/galway' },
      { label: 'Limerick', href: '/locations/limerick' },
      { label: 'Meath & Dunshaughlin', href: '/locations/meath-dunshaughlin' },
    ],
  },
  {
    label: 'Industries',
    href: '/industries',
    children: [
      { label: 'Healthcare', href: '/industries/healthcare' },
      { label: 'Warehouse & Logistics', href: '/industries/warehouse-logistics' },
      { label: 'Construction', href: '/industries/construction' },
      { label: 'Office & Retail', href: '/industries/office-retail' },
    ],
  },
  { label: 'FAQ', href: '/faq' },
  { label: 'Blog', href: '/blog' },
  { label: 'Contact', href: '/contact' },
];

export default function SiteHeader() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 16);
    window.addEventListener('scroll', handler, { passive: true });
    return () => window.removeEventListener('scroll', handler);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-[background-color,box-shadow,backdrop-filter,border-color] duration-overlay ease-out-emil ${
        scrolled
          ? 'border-b border-stone-200/70 bg-[#f7f6f3]/90 backdrop-blur-xl shadow-[0_1px_0_rgba(28,25,23,0.04),0_12px_40px_rgba(28,25,23,0.06)]'
          : 'border-b border-transparent bg-[#f7f6f3]/60 backdrop-blur-md'
      }`}
    >
      <div className="page-container">
        <div className="flex h-[72px] lg:h-[76px] items-center justify-between gap-4">
          <Link
            href="/"
            className="pressable group flex min-h-[44px] min-w-0 items-center gap-3"
            onClick={() => setMobileOpen(false)}
          >
            <div className="relative flex h-10 w-10 flex-shrink-0 items-center justify-center overflow-hidden rounded-xl bg-stone-950 shadow-ink">
              <span className="font-display text-sm font-bold leading-none text-white">MH</span>
              <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-transparent" />
            </div>
            <div className="min-w-0 leading-tight">
              <div className="truncate text-sm font-semibold tracking-tight text-stone-900">
                Manual Handling
              </div>
              <div className="truncate font-mono text-[10px] font-medium uppercase tracking-[0.2em] text-stone-500">
                Training Ireland
              </div>
            </div>
          </Link>

          <nav className="hidden lg:flex items-center gap-0.5" aria-label="Main">
            {navLinks.map((link) =>
              link.children ? (
                <div
                  key={link.label}
                  className="relative"
                  onMouseEnter={() => setOpenDropdown(link.label)}
                  onMouseLeave={() => setOpenDropdown(null)}
                >
                  <button
                    type="button"
                    className="pressable flex min-h-[44px] items-center gap-1 rounded-full px-3.5 text-sm font-medium text-stone-600 hover:bg-stone-900/5 hover:text-stone-900"
                    aria-expanded={openDropdown === link.label}
                    aria-haspopup="true"
                    onClick={() =>
                      setOpenDropdown((current) => (current === link.label ? null : link.label))
                    }
                  >
                    {link.label}
                    <ChevronDown
                      className={`h-3.5 w-3.5 transition-transform duration-ui ease-out-emil ${openDropdown === link.label ? 'rotate-180' : ''}`}
                    />
                  </button>
                  {openDropdown === link.label && (
                    <div className="absolute top-full left-0 z-50 w-56 pt-2">
                      <div className="dropdown-panel rounded-2xl border border-stone-200/80 bg-white/95 p-1.5 shadow-card backdrop-blur-xl">
                        {link.children.map((child) => (
                          <Link
                            key={child.href}
                            href={child.href}
                            className="menu-item block rounded-xl px-3 py-2.5 text-sm text-stone-600 hover:bg-stone-50 hover:text-stone-900"
                            onClick={() => setOpenDropdown(null)}
                          >
                            {child.label}
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <Link
                  key={link.href}
                  href={link.href}
                  className="pressable flex min-h-[44px] items-center rounded-full px-3.5 text-sm font-medium text-stone-600 hover:bg-stone-900/5 hover:text-stone-900"
                >
                  {link.label}
                </Link>
              )
            )}
          </nav>

          <div className="hidden lg:flex items-center gap-2">
            <a
              href={PHONE_HREF}
              className="link-interactive hidden xl:flex min-h-[44px] items-center gap-2 rounded-full px-3 font-mono text-xs font-medium tracking-wide text-stone-500 hover:text-stone-900"
            >
              <Phone className="h-3.5 w-3.5 text-primary" />
              {PHONE}
            </a>
            <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" className="btn-primary">
              Book Now
              <ExternalLink className="h-4 w-4" />
            </a>
          </div>

          <button
            type="button"
            className="pressable flex h-11 w-11 items-center justify-center rounded-full text-stone-700 hover:bg-stone-900/5 lg:hidden"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-stone-200/80 bg-[#f7f6f3]/95 backdrop-blur-xl lg:hidden animate-in fade-in-0 slide-in-from-top-2 duration-ui ease-out-emil">
          <nav className="page-container flex flex-col gap-1 py-4" aria-label="Mobile">
            {navLinks.map((link) =>
              link.children ? (
                <div key={link.label} className="pt-2">
                  <div className="px-3 py-2 font-mono text-[10px] font-medium uppercase tracking-[0.18em] text-stone-400">
                    {link.label}
                  </div>
                  {link.children.map((child) => (
                    <Link
                      key={child.href}
                      href={child.href}
                      className="menu-item block min-h-[44px] rounded-xl px-4 py-2.5 text-sm font-medium text-stone-700"
                      onClick={() => setMobileOpen(false)}
                    >
                      {child.label}
                    </Link>
                  ))}
                </div>
              ) : (
                <Link
                  key={link.href}
                  href={link.href}
                  className="menu-item block min-h-[44px] rounded-xl px-3 py-2.5 text-sm font-medium text-stone-700"
                  onClick={() => setMobileOpen(false)}
                >
                  {link.label}
                </Link>
              )
            )}
            <div className="mt-4 flex flex-col gap-2 border-t border-stone-200/80 pt-4">
              <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" className="btn-primary w-full">
                Book Your Course
                <ExternalLink className="h-4 w-4" />
              </a>
              <a href={PHONE_HREF} className="btn-secondary w-full">
                <Phone className="h-4 w-4" />
                {PHONE}
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
