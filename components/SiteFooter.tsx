import Link from 'next/link';
import { Phone, Mail, MapPin, ExternalLink } from 'lucide-react';
import { BOOKING_URL, PHONE, PHONE_HREF, EMAIL, EMAIL_HREF, PROVIDER_NAME, PROVIDER_URL } from '@/lib/seo';
import BookCta from './BookCta';
import ProviderTrustStrip from './ProviderTrustStrip';

const quickLinks = [
  { label: 'Course Details', href: '/course' },
  { label: 'On-Site Training', href: '/on-site-training' },
  { label: 'Refresher Course', href: '/refresher' },
  { label: 'Legal Requirements', href: '/legal-requirements' },
  { label: 'FAQ', href: '/faq' },
  { label: 'Blog', href: '/blog' },
  { label: 'Contact', href: '/contact' },
];

const locationLinks = [
  { label: 'Dublin', href: '/locations/dublin' },
  { label: 'Cork', href: '/locations/cork' },
  { label: 'Galway', href: '/locations/galway' },
  { label: 'Limerick', href: '/locations/limerick' },
  { label: 'Meath & Dunshaughlin', href: '/locations/meath-dunshaughlin' },
];

const industryLinks = [
  { label: 'Healthcare', href: '/industries/healthcare' },
  { label: 'Warehouse & Logistics', href: '/industries/warehouse-logistics' },
  { label: 'Construction', href: '/industries/construction' },
  { label: 'Office & Retail', href: '/industries/office-retail' },
];

export default function SiteFooter() {
  return (
    <footer className="bg-stone-950 text-stone-400">
      <div className="page-container py-14 lg:py-16">
        <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
          <div>
            <p className="section-eyebrow mb-4 border-white/15 bg-white/10 text-primary-light">Ready to book?</p>
            <h2 className="font-display text-3xl text-white md:text-4xl">Arrange training for your team</h2>
            <p className="mt-3 max-w-xl text-stone-400">
              On-site nationwide or at our Dunshaughlin facility. Groups of 6–16 typical.
            </p>
          </div>
          <BookCta variant="footer" />
        </div>
      </div>

      <div className="border-t border-stone-800">
        <div className="page-container grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-4">
          <div className="md:col-span-2 lg:col-span-1">
            <div className="mb-5 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary">
                <span className="font-display text-sm font-bold text-white">MH</span>
              </div>
              <div>
                <div className="text-sm font-semibold text-white">Manual Handling</div>
                <div className="text-[10px] font-semibold uppercase tracking-[0.16em] text-primary-light">
                  Training Ireland
                </div>
              </div>
            </div>
            <p className="mb-6 max-w-sm text-sm leading-relaxed text-stone-400">
              HSA-compliant manual handling training delivered nationwide across Ireland.
            </p>
            <div className="space-y-3 text-sm">
              <a href={PHONE_HREF} className="flex min-h-[44px] items-center gap-2 text-stone-300 hover:text-white">
                <Phone className="h-4 w-4 text-primary-light" />
                {PHONE}
              </a>
              <a href={EMAIL_HREF} className="flex min-h-[44px] items-center gap-2 text-stone-300 hover:text-white">
                <Mail className="h-4 w-4 text-primary-light" />
                {EMAIL}
              </a>
              <div className="flex items-center gap-2 text-stone-400">
                <MapPin className="h-4 w-4 text-primary-light" />
                Dunshaughlin, Co. Meath
              </div>
            </div>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-semibold text-white">Training</h3>
            <ul className="space-y-1">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="block min-h-10 py-1 text-sm text-stone-400 hover:text-white">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-semibold text-white">Locations</h3>
            <ul className="space-y-1">
              {locationLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="block min-h-10 py-1 text-sm text-stone-400 hover:text-white">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-semibold text-white">Industries</h3>
            <ul className="space-y-1">
              {industryLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="block min-h-10 py-1 text-sm text-stone-400 hover:text-white">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <ProviderTrustStrip dark />

      <div className="border-t border-stone-800 py-5">
        <div className="page-container flex flex-col items-start justify-between gap-3 text-xs text-stone-500 sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} Manual Handling Training Ireland. All rights reserved.</p>
          <p>
            Training provided by{' '}
            <a
              href={PROVIDER_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-stone-400 underline underline-offset-2 hover:text-primary-light"
            >
              {PROVIDER_NAME}
              <ExternalLink className="h-3 w-3" />
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
