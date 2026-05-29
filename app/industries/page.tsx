import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import JsonLd from '@/components/JsonLd';
import Breadcrumbs from '@/components/Breadcrumbs';
import BookCta from '@/components/BookCta';
import { industries } from '@/content/industries';
import { breadcrumbSchema } from '@/lib/schema';
import { defaultMetadata, SITE_URL } from '@/lib/seo';

export const metadata: Metadata = defaultMetadata({
  title: 'Manual Handling Training by Industry Ireland',
  description: 'Industry-specific manual handling training for healthcare, warehouse, construction, office and retail sectors across Ireland. HSA-compliant, tailored content.',
  path: '/industries',
});

export default function IndustriesHubPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: 'Home', url: SITE_URL }, { name: 'Industries', url: `${SITE_URL}/industries` }])} />

      <div className="bg-gray-50 border-b border-gray-200 px-4 sm:px-6">
        <div className="mx-auto max-w-6xl">
          <Breadcrumbs items={[{ name: 'Home', href: '/' }, { name: 'Industries', href: '/industries' }]} />
        </div>
      </div>

      <section className="bg-gray-950 text-white py-14 md:py-18">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="max-w-2xl">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Manual Handling Training by Industry</h1>
            <p className="text-gray-300 text-lg leading-relaxed">
              Manual handling risks and the appropriate training response differ across sectors.
              Explore content specific to your industry.
            </p>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-4 sm:px-6 py-16 md:py-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {industries.map((ind) => (
            <Link
              key={ind.slug}
              href={`/industries/${ind.slug}`}
              className="interactive-surface group rounded-xl border border-gray-200 bg-white p-6 hover:border-green-300 hover:shadow-md"
            >
              <h2 className="text-xl font-bold text-gray-900 group-hover:text-green-700 transition-colors mb-2">
                {ind.headline}
              </h2>
              <p className="text-sm text-gray-600 leading-relaxed mb-4">{ind.intro}</p>
              <div className="mb-4">
                <div className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">Key Topics</div>
                <div className="flex flex-wrap gap-2">
                  {ind.trainingTopics.slice(0, 3).map((t) => (
                    <span key={t} className="rounded-full bg-green-50 border border-green-200 text-green-700 text-xs px-2.5 py-1 font-medium">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
              <span className="hover-arrow inline-flex items-center gap-1.5 text-sm font-semibold text-green-700">
                View {ind.name} training <ArrowRight className="hover-arrow-icon h-4 w-4" />
              </span>
            </Link>
          ))}
        </div>
      </div>

      <div className="mx-auto max-w-6xl px-4 sm:px-6 pb-16">
        <BookCta heading="Book Industry-Specific Training" subtext="Content tailored to your sector's manual handling risks. On-site across Ireland or at our Dunshaughlin facility." />
      </div>
    </>
  );
}
