import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { MapPin, ArrowRight, CheckCircle2 } from 'lucide-react';
import BookCta from '@/components/BookCta';
import JsonLd from '@/components/JsonLd';
import Breadcrumbs from '@/components/Breadcrumbs';
import { locations, getLocationBySlug } from '@/content/locations';
import { serviceSchema, breadcrumbSchema, localBusinessSchema } from '@/lib/schema';
import { defaultMetadata, SITE_URL } from '@/lib/seo';

interface PageProps {
  params: { slug: string };
}

export function generateStaticParams() {
  return locations.map((loc) => ({ slug: loc.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const location = getLocationBySlug(params.slug);
  if (!location) return {};
  return defaultMetadata({
    title: location.metaTitle,
    description: location.metaDescription,
    path: `/locations/${location.slug}`,
  });
}

export default function LocationPage({ params }: PageProps) {
  const location = getLocationBySlug(params.slug);
  if (!location) notFound();

  const pageUrl = `${SITE_URL}/locations/${location.slug}`;

  const schemas = [
    serviceSchema({
      name: `Manual Handling Training ${location.city}`,
      description: location.metaDescription,
      areaServed: location.county,
      url: pageUrl,
    }),
    localBusinessSchema({
      name: `Manual Handling Training ${location.city}`,
      description: location.metaDescription,
      city: location.city,
      county: location.county,
      pageUrl,
    }),
    breadcrumbSchema([
      { name: 'Home', url: SITE_URL },
      { name: 'Locations', url: `${SITE_URL}/locations` },
      { name: location.city, url: pageUrl },
    ]),
  ];

  const otherLocations = locations.filter((l) => l.slug !== location.slug);

  return (
    <>
      <JsonLd data={schemas} />

      <div className="bg-gray-50 border-b border-gray-200 px-4 sm:px-6">
        <div className="mx-auto max-w-6xl">
          <Breadcrumbs
            items={[
              { name: 'Home', href: '/' },
              { name: 'Locations', href: '/locations' },
              { name: location.city, href: `/locations/${location.slug}` },
            ]}
          />
        </div>
      </div>

      <section className="bg-gray-950 text-white py-14 md:py-18">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="max-w-3xl">
            <div className="flex items-center gap-2 text-green-400 text-sm font-medium mb-4">
              <MapPin className="h-4 w-4" />
              {location.county}
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-4">{location.headline}</h1>
            <p className="text-xl text-gray-300 leading-relaxed">{location.intro}</p>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-4 sm:px-6 py-16 md:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          <article className="lg:col-span-2 prose-content">
            {location.body.map((paragraph, i) => (
              <p key={i}>{paragraph}</p>
            ))}

            <h2>Industries We Serve in {location.city}</h2>
            <ul>
              {location.industries.map((ind) => (
                <li key={ind}>{ind}</li>
              ))}
            </ul>

            <h2>Areas Covered Near {location.city}</h2>
            <p>
              In addition to {location.city} itself, we serve the following towns and areas within the region:
            </p>
            <div className="not-prose flex flex-wrap gap-2 my-4">
              {location.nearbyAreas.map((area) => (
                <span
                  key={area}
                  className="inline-flex items-center gap-1.5 rounded-full border border-gray-200 bg-gray-50 px-3 py-1.5 text-sm text-gray-700"
                >
                  <MapPin className="h-3 w-3 text-green-600" />
                  {area}
                </span>
              ))}
            </div>
            <p>
              Not listed? Contact us — we cover all of Ireland and will confirm delivery availability for
              your specific location.
            </p>

            <h2>How to Book Manual Handling Training in {location.city}</h2>
            <p>
              To arrange training for your team in {location.city} or {location.county}, contact Collier
              Training Solutions directly. Call{' '}
              <a href="tel:+35315314178" className="text-green-700 hover:text-green-800 underline underline-offset-2">
                +353 1 531 4178
              </a>
              , email{' '}
              <a href="mailto:info@colliertraining.ie" className="text-green-700 hover:text-green-800 underline underline-offset-2">
                info@colliertraining.ie
              </a>
              , or use the booking link below to confirm your date, group size, and delivery preference.
            </p>
          </article>

          <aside className="space-y-5">
            <div className="rounded-2xl bg-green-700 text-white p-6">
              <h2 className="font-bold text-lg mb-4">Book in {location.city}</h2>
              <p className="text-green-100 text-sm leading-relaxed mb-4">
                On-site delivery anywhere in {location.county}. Half-day, HSA-aligned, 3-year certificate.
              </p>
              <a
                href="https://colliertraining.ie/courses/manual-handling"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 w-full rounded-lg bg-white text-green-800 px-4 py-3 text-sm font-semibold hover:bg-green-50 transition-colors mb-2"
              >
                Book at colliertraining.ie
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="tel:+35315314178"
                className="flex items-center justify-center gap-2 w-full rounded-lg border border-green-500 px-4 py-3 text-sm font-semibold hover:bg-white/10 transition-colors"
              >
                Call +353 1 531 4178
              </a>
            </div>

            <div className="rounded-xl border border-gray-200 bg-white p-5">
              <h2 className="font-semibold text-gray-900 mb-3 text-sm">Course Highlights</h2>
              <ul className="space-y-2.5">
                {[
                  'HSA-aligned training content',
                  'Half-day practical and written assessment',
                  '3-year certificate on completion',
                  'On-site delivery at your premises',
                  'Groups of 6–16 participants',
                  'All sectors covered',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm">
                    <CheckCircle2 className="h-4 w-4 text-green-600 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl border border-gray-200 bg-white p-5">
              <h2 className="font-semibold text-gray-900 mb-3 text-sm">Other Locations</h2>
              <ul className="space-y-2">
                {otherLocations.map((loc) => (
                  <li key={loc.slug}>
                    <Link
                      href={`/locations/${loc.slug}`}
                      className="flex items-center gap-2 text-sm text-gray-600 hover:text-green-700 transition-colors"
                    >
                      <MapPin className="h-3.5 w-3.5 text-green-500 flex-shrink-0" />
                      {loc.city}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </div>

      <div className="mx-auto max-w-6xl px-4 sm:px-6 pb-16">
        <BookCta
          heading={`Book Manual Handling Training in ${location.city}`}
          subtext={`On-site delivery across ${location.county}. HSA-compliant, half-day course, 3-year certificate.`}
        />
      </div>
    </>
  );
}
