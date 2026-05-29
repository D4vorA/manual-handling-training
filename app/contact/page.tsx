import type { Metadata } from 'next';
import Link from 'next/link';
import { Phone, Mail, MapPin, Clock, ArrowRight, ExternalLink } from 'lucide-react';
import JsonLd from '@/components/JsonLd';
import Breadcrumbs from '@/components/Breadcrumbs';
import { organizationSchema, breadcrumbSchema } from '@/lib/schema';
import { defaultMetadata, SITE_URL, PHONE, PHONE_HREF, EMAIL, EMAIL_HREF, BOOKING_URL, PROVIDER_URL, PROVIDER_NAME } from '@/lib/seo';

export const metadata: Metadata = defaultMetadata({
  title: 'Contact & Book Manual Handling Training',
  description:
    'Book manual handling training for your team. Contact Collier Training Solutions by phone, email, or through the online booking form. Nationwide Ireland, on-site delivery.',
  path: '/contact',
});

export default function ContactPage() {
  const schemas = [
    organizationSchema(),
    breadcrumbSchema([
      { name: 'Home', url: SITE_URL },
      { name: 'Contact', url: `${SITE_URL}/contact` },
    ]),
  ];

  return (
    <>
      <JsonLd data={schemas} />

      <div className="bg-gray-50 border-b border-gray-200 px-4 sm:px-6">
        <div className="mx-auto max-w-6xl">
          <Breadcrumbs items={[{ name: 'Home', href: '/' }, { name: 'Contact', href: '/contact' }]} />
        </div>
      </div>

      <section className="bg-gray-950 text-white py-14 md:py-18">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="max-w-2xl">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Book Manual Handling Training</h1>
            <p className="text-gray-300 text-lg leading-relaxed">
              Contact Collier Training Solutions to arrange a course for your team. We deliver nationwide
              across Ireland on-site or at our Dunshaughlin, Co. Meath facility.
            </p>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-4 sm:px-6 py-16 md:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact details */}
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Get in Touch</h2>
            <p className="text-gray-600 leading-relaxed mb-8">
              Training is delivered by{' '}
              <a href={PROVIDER_URL} target="_blank" rel="noopener noreferrer" className="text-green-700 font-medium hover:text-green-800 underline underline-offset-2 transition-colors">
                {PROVIDER_NAME}
              </a>
              . Contact them directly to check availability, discuss your requirements, and confirm your
              booking.
            </p>

            <div className="space-y-4 mb-8">
              <a
                href={PHONE_HREF}
                className="interactive-surface hover-arrow flex items-center gap-4 rounded-xl border border-gray-200 bg-white px-5 py-4 hover:border-green-300 hover:bg-green-50/30 group"
              >
                <div className="h-10 w-10 rounded-lg bg-green-100 flex items-center justify-center flex-shrink-0 group-hover:bg-green-200 transition-colors">
                  <Phone className="h-5 w-5 text-green-700" />
                </div>
                <div>
                  <div className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-0.5">Phone</div>
                  <div className="font-semibold text-gray-900 group-hover:text-green-700 transition-colors">{PHONE}</div>
                </div>
                <ArrowRight className="hover-arrow-icon h-4 w-4 text-gray-400 ml-auto group-hover:text-green-600" />
              </a>

              <a
                href={EMAIL_HREF}
                className="interactive-surface hover-arrow flex items-center gap-4 rounded-xl border border-gray-200 bg-white px-5 py-4 hover:border-green-300 hover:bg-green-50/30 group"
              >
                <div className="h-10 w-10 rounded-lg bg-green-100 flex items-center justify-center flex-shrink-0 group-hover:bg-green-200 transition-colors">
                  <Mail className="h-5 w-5 text-green-700" />
                </div>
                <div>
                  <div className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-0.5">Email</div>
                  <div className="font-semibold text-gray-900 group-hover:text-green-700 transition-colors">{EMAIL}</div>
                </div>
                <ArrowRight className="hover-arrow-icon h-4 w-4 text-gray-400 ml-auto group-hover:text-green-600" />
              </a>

              <div className="flex items-center gap-4 rounded-xl border border-gray-200 bg-white px-5 py-4">
                <div className="h-10 w-10 rounded-lg bg-green-100 flex items-center justify-center flex-shrink-0">
                  <MapPin className="h-5 w-5 text-green-700" />
                </div>
                <div>
                  <div className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-0.5">Training Facility</div>
                  <div className="font-semibold text-gray-900">Dunshaughlin, Co. Meath, Ireland</div>
                  <div className="text-sm text-gray-500">On-site delivery also available nationwide</div>
                </div>
              </div>

              <div className="flex items-center gap-4 rounded-xl border border-gray-200 bg-white px-5 py-4">
                <div className="h-10 w-10 rounded-lg bg-green-100 flex items-center justify-center flex-shrink-0">
                  <Clock className="h-5 w-5 text-green-700" />
                </div>
                <div>
                  <div className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-0.5">Availability</div>
                  <div className="font-semibold text-gray-900">Monday – Friday</div>
                  <div className="text-sm text-gray-500">Weekend availability on request</div>
                </div>
              </div>
            </div>

            <div className="rounded-2xl bg-green-700 text-white p-6">
              <h3 className="font-bold text-lg mb-2">Book Online via Collier Training Solutions</h3>
              <p className="text-green-100 text-sm leading-relaxed mb-4">
                The fastest way to confirm a date is through the Collier Training Solutions booking page.
                View course availability and reserve your session directly.
              </p>
              <a
                href={BOOKING_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-white text-green-800 px-5 py-2.5 text-sm font-semibold hover:bg-green-50 transition-colors"
              >
                Book at colliertraining.ie
                <ExternalLink className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Info panel */}
          <div className="space-y-6">
            <div className="rounded-xl border border-gray-200 bg-white p-6">
              <h2 className="font-bold text-gray-900 text-lg mb-4">What to Include When Contacting Us</h2>
              <ul className="space-y-3 text-sm text-gray-700">
                {[
                  'Number of participants requiring training',
                  'Preferred dates and any scheduling constraints',
                  'On-site or facility-based preference',
                  'Your location / county',
                  'Your industry or type of manual handling tasks involved',
                  'Whether this is initial or refresher training',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <div className="h-5 w-5 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <div className="h-2 w-2 rounded-full bg-green-600" />
                    </div>
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl border border-gray-200 bg-white p-6">
              <h2 className="font-bold text-gray-900 text-lg mb-4">About the Training Provider</h2>
              <p className="text-sm text-gray-600 leading-relaxed mb-4">
                All training is delivered by{' '}
                <a href={PROVIDER_URL} target="_blank" rel="noopener noreferrer" className="text-green-700 font-medium hover:text-green-800 underline underline-offset-2 transition-colors">
                  Collier Training Solutions
                </a>
                , an established Irish health and safety training provider based in Dunshaughlin, Co. Meath.
                They deliver manual handling and broader health and safety training to businesses across
                all sectors and every county in Ireland.
              </p>
              <a
                href={PROVIDER_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm text-green-700 font-semibold hover:text-green-800 transition-colors"
              >
                Visit colliertraining.ie
                <ExternalLink className="h-4 w-4" />
              </a>
            </div>

            <div className="rounded-xl bg-gray-50 border border-gray-200 p-5 text-sm">
              <h2 className="font-semibold text-gray-900 mb-2">Frequently Asked Questions</h2>
              <p className="text-gray-600 mb-3 leading-relaxed">
                Before contacting us, you may find the answer in our FAQ section.
              </p>
              <Link
                href="/faq"
                className="inline-flex items-center gap-1.5 text-green-700 font-medium hover:text-green-800 transition-colors"
              >
                View FAQ <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
