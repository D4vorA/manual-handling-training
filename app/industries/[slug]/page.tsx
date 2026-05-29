import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { CheckCircle2, AlertTriangle, BookOpen, ArrowRight } from 'lucide-react';
import BookCta from '@/components/BookCta';
import JsonLd from '@/components/JsonLd';
import Breadcrumbs from '@/components/Breadcrumbs';
import { industries, getIndustryBySlug } from '@/content/industries';
import { serviceSchema, breadcrumbSchema } from '@/lib/schema';
import { defaultMetadata, SITE_URL } from '@/lib/seo';

interface PageProps {
  params: { slug: string };
}

export function generateStaticParams() {
  return industries.map((ind) => ({ slug: ind.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const industry = getIndustryBySlug(params.slug);
  if (!industry) return {};
  return defaultMetadata({
    title: industry.metaTitle,
    description: industry.metaDescription,
    path: `/industries/${industry.slug}`,
  });
}

export default function IndustryPage({ params }: PageProps) {
  const industry = getIndustryBySlug(params.slug);
  if (!industry) notFound();

  const pageUrl = `${SITE_URL}/industries/${industry.slug}`;

  const schemas = [
    serviceSchema({
      name: industry.name,
      description: industry.metaDescription,
      url: pageUrl,
    }),
    breadcrumbSchema([
      { name: 'Home', url: SITE_URL },
      { name: 'Industries', url: `${SITE_URL}/industries` },
      { name: industry.name, url: pageUrl },
    ]),
  ];

  const otherIndustries = industries.filter((i) => i.slug !== industry.slug);

  return (
    <>
      <JsonLd data={schemas} />

      <div className="bg-gray-50 border-b border-gray-200 px-4 sm:px-6">
        <div className="mx-auto max-w-6xl">
          <Breadcrumbs
            items={[
              { name: 'Home', href: '/' },
              { name: 'Industries', href: '/industries' },
              { name: industry.name, href: `/industries/${industry.slug}` },
            ]}
          />
        </div>
      </div>

      <section className="bg-gray-950 text-white py-14 md:py-18">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">{industry.headline}</h1>
            <p className="text-xl text-gray-300 leading-relaxed">{industry.intro}</p>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-4 sm:px-6 py-16 md:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          <article className="lg:col-span-2 prose-content">
            {industry.body.map((paragraph, i) => (
              <p key={i}>{paragraph}</p>
            ))}
          </article>

          <aside className="space-y-5">
            <div className="rounded-2xl bg-green-700 text-white p-6">
              <h2 className="font-bold text-lg mb-4">Book Training for Your Sector</h2>
              <p className="text-green-100 text-sm leading-relaxed mb-4">
                Content tailored to {industry.name} risks. On-site nationwide or at our Meath facility.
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
              <h2 className="font-semibold text-gray-900 mb-3 text-sm flex items-center gap-2">
                <AlertTriangle className="h-4 w-4 text-amber-500" />
                Key Risks in {industry.name}
              </h2>
              <ul className="space-y-2.5">
                {industry.keyRisks.map((risk) => (
                  <li key={risk} className="flex items-start gap-2.5 text-sm">
                    <div className="h-4 w-4 rounded-full bg-amber-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <div className="h-1.5 w-1.5 rounded-full bg-amber-500" />
                    </div>
                    <span className="text-gray-700">{risk}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl border border-gray-200 bg-white p-5">
              <h2 className="font-semibold text-gray-900 mb-3 text-sm flex items-center gap-2">
                <BookOpen className="h-4 w-4 text-green-600" />
                Training Topics Covered
              </h2>
              <ul className="space-y-2.5">
                {industry.trainingTopics.map((topic) => (
                  <li key={topic} className="flex items-start gap-2.5 text-sm">
                    <CheckCircle2 className="h-4 w-4 text-green-600 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700">{topic}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl border border-gray-200 bg-white p-5">
              <h2 className="font-semibold text-gray-900 mb-3 text-sm">Other Industries</h2>
              <ul className="space-y-2">
                {otherIndustries.map((ind) => (
                  <li key={ind.slug}>
                    <Link
                      href={`/industries/${ind.slug}`}
                      className="flex items-center gap-2 text-sm text-gray-600 hover:text-green-700 transition-colors"
                    >
                      <ArrowRight className="h-3.5 w-3.5 text-green-500 flex-shrink-0" />
                      {ind.name}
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
          heading={`Manual Handling Training for ${industry.name}`}
          subtext={`Industry-specific content, on-site delivery, HSA-compliant. 3-year certificate. Contact Collier Training Solutions.`}
        />
      </div>
    </>
  );
}
