import type { Metadata } from 'next';
import Link from 'next/link';
import { MapPin, ArrowRight } from 'lucide-react';
import JsonLd from '@/components/JsonLd';
import Breadcrumbs from '@/components/Breadcrumbs';
import BookCta from '@/components/BookCta';
import { locations } from '@/content/locations';
import { breadcrumbSchema } from '@/lib/schema';
import { defaultMetadata, SITE_URL } from '@/lib/seo';

export const metadata: Metadata = defaultMetadata({
  title: 'Manual Handling Training Locations Ireland',
  description: 'Manual handling training delivered nationwide across Ireland. Location-specific information for Dublin, Cork, Galway, Limerick, Meath and beyond.',
  path: '/locations',
});

export default function LocationsHubPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: 'Home', url: SITE_URL }, { name: 'Locations', url: `${SITE_URL}/locations` }])} />

      <div className="bg-gray-50 border-b border-gray-200 px-4 sm:px-6">
        <div className="mx-auto max-w-6xl">
          <Breadcrumbs items={[{ name: 'Home', href: '/' }, { name: 'Locations', href: '/locations' }]} />
        </div>
      </div>

      <section className="bg-gray-950 text-white py-14 md:py-18">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="max-w-2xl">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Manual Handling Training Locations</h1>
            <p className="text-gray-300 text-lg leading-relaxed">
              We deliver manual handling training nationwide across Ireland — on-site at your premises or
              at our facility in Dunshaughlin, Co. Meath.
            </p>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-4 sm:px-6 py-16 md:py-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-12">
          {locations.map((loc) => (
            <Link
              key={loc.slug}
              href={`/locations/${loc.slug}`}
              className="interactive-surface group rounded-xl border border-gray-200 bg-white p-6 hover:border-green-300 hover:shadow-md"
            >
              <div className="flex items-center gap-2 text-green-600 mb-3">
                <MapPin className="h-4 w-4" />
                <span className="text-xs font-medium text-gray-500">{loc.county}</span>
              </div>
              <h2 className="text-lg font-bold text-gray-900 group-hover:text-green-700 transition-colors mb-2">
                {loc.city}
              </h2>
              <p className="text-sm text-gray-500 leading-relaxed mb-4 line-clamp-2">{loc.intro}</p>
              <span className="hover-arrow inline-flex items-center gap-1.5 text-sm font-semibold text-green-700">
                Training in {loc.city} <ArrowRight className="hover-arrow-icon h-4 w-4" />
              </span>
            </Link>
          ))}
        </div>

        <div className="rounded-xl bg-gray-50 border border-gray-200 p-6 text-center">
          <h2 className="font-bold text-gray-900 mb-2">Not Listed?</h2>
          <p className="text-gray-600 text-sm mb-4">
            We deliver to all counties in Ireland. If your location is not listed, contact us to confirm
            availability for your area.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-lg bg-green-700 text-white px-5 py-2.5 text-sm font-semibold hover:bg-green-800 transition-colors"
          >
            Contact Us <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>

      <div className="mx-auto max-w-6xl px-4 sm:px-6 pb-16">
        <BookCta heading="Book On-Site Training Anywhere in Ireland" subtext="We travel to your premises nationwide. HSA-aligned manual handling course with 3-year certificate." />
      </div>
    </>
  );
}
