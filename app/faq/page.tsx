import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import FaqAccordion from '@/components/FaqAccordion';
import BookCta from '@/components/BookCta';
import JsonLd from '@/components/JsonLd';
import Breadcrumbs from '@/components/Breadcrumbs';
import { faqs } from '@/content/faq';
import { faqSchema, breadcrumbSchema } from '@/lib/schema';
import { defaultMetadata, SITE_URL } from '@/lib/seo';

export const metadata: Metadata = defaultMetadata({
  title: 'Manual Handling Training FAQ',
  description:
    'Answers to the most common questions about manual handling training in Ireland: legal requirements, course length, certificate validity, on-site delivery, and HSA compliance.',
  path: '/faq',
});

export default function FaqPage() {
  const schemas = [
    faqSchema(faqs),
    breadcrumbSchema([
      { name: 'Home', url: SITE_URL },
      { name: 'FAQ', url: `${SITE_URL}/faq` },
    ]),
  ];

  return (
    <>
      <JsonLd data={schemas} />

      <div className="bg-gray-50 border-b border-gray-200 px-4 sm:px-6">
        <div className="mx-auto max-w-6xl">
          <Breadcrumbs items={[{ name: 'Home', href: '/' }, { name: 'FAQ', href: '/faq' }]} />
        </div>
      </div>

      <section className="bg-gray-950 text-white py-14 md:py-18">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="max-w-2xl">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Manual Handling Training FAQ</h1>
            <p className="text-gray-300 text-lg leading-relaxed">
              Common questions about manual handling training in Ireland — legal obligations, course
              content, certification, and on-site delivery.
            </p>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-4 sm:px-6 py-16 md:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2">
            <FaqAccordion items={faqs} />

            <div className="mt-8 rounded-xl bg-gray-50 border border-gray-200 p-6">
              <h2 className="font-semibold text-gray-900 mb-2">Have a question not listed here?</h2>
              <p className="text-sm text-gray-600 mb-4 leading-relaxed">
                Contact Collier Training Solutions directly. We are happy to discuss your specific
                requirements, sector, or scheduling needs before you book.
              </p>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 text-sm font-semibold text-green-700 hover:text-green-800 transition-colors group"
              >
                Get in touch
                <ArrowRight className="h-4 w-4 group-hover:translate-x-0.5 transition-transform" />
              </Link>
            </div>
          </div>

          <aside className="space-y-5">
            <div className="rounded-xl border border-gray-200 bg-white p-5">
              <h2 className="font-semibold text-gray-900 mb-3 text-sm">Quick Links</h2>
              <ul className="space-y-2">
                {[
                  { label: 'Course Details', href: '/course' },
                  { label: 'On-Site Training', href: '/on-site-training' },
                  { label: 'Refresher Course', href: '/refresher' },
                  { label: 'Legal Requirements', href: '/legal-requirements' },
                  { label: 'Contact & Book', href: '/contact' },
                ].map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="flex items-center gap-2 text-sm text-gray-600 hover:text-green-700 transition-colors">
                      <ArrowRight className="h-3.5 w-3.5 text-green-500 flex-shrink-0" />
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl bg-green-700 text-white p-5">
              <h2 className="font-semibold mb-2">Ready to Book?</h2>
              <p className="text-sm text-green-100 leading-relaxed mb-4">
                Arrange manual handling training for your team — on-site anywhere in Ireland.
              </p>
              <a
                href="https://colliertraining.ie/courses/manual-handling"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 w-full rounded-lg bg-white text-green-800 px-4 py-2.5 text-sm font-semibold hover:bg-green-50 transition-colors"
              >
                Book Now
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>

            <div className="rounded-xl border border-gray-200 bg-white p-5 text-sm">
              <h2 className="font-semibold text-gray-900 mb-2">HSA Guidance</h2>
              <p className="text-gray-600 leading-relaxed mb-3">
                The Health and Safety Authority publishes guidance on manual handling obligations for Irish
                employers.
              </p>
              <a
                href="https://www.hsa.ie/eng/topics/manual_handling_-_work_related_upper_limb_disorders/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-green-700 font-medium hover:text-green-800 transition-colors"
              >
                Visit hsa.ie
                <ArrowRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </aside>
        </div>
      </div>

      <div className="mx-auto max-w-6xl px-4 sm:px-6 pb-16">
        <BookCta heading="Book Manual Handling Training" subtext="Half-day, HSA-aligned course. On-site across Ireland or at our Dunshaughlin facility. Contact Collier Training Solutions to arrange." />
      </div>
    </>
  );
}
