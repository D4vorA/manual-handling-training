import type { Metadata } from 'next';
import Link from 'next/link';
import { CheckCircle2, MapPin, Clock, Users, ArrowRight } from 'lucide-react';
import BookCta from '@/components/BookCta';
import JsonLd from '@/components/JsonLd';
import Breadcrumbs from '@/components/Breadcrumbs';
import { serviceSchema, breadcrumbSchema } from '@/lib/schema';
import { defaultMetadata, SITE_URL } from '@/lib/seo';

export const metadata: Metadata = defaultMetadata({
  title: 'On-Site Manual Handling Training Ireland',
  description:
    'On-site manual handling training delivered at your workplace anywhere in Ireland. HSA-compliant, half-day course adapted to your industry and tasks. Book with Collier Training Solutions.',
  path: '/on-site-training',
});

export default function OnSiteTrainingPage() {
  const schemas = [
    serviceSchema({
      name: 'On-Site Manual Handling Training Ireland',
      description:
        'Manual handling training delivered at client premises nationwide across Ireland. HSA-compliant half-day course with practical and written assessment.',
      url: `${SITE_URL}/on-site-training`,
    }),
    breadcrumbSchema([
      { name: 'Home', url: SITE_URL },
      { name: 'On-Site Training', url: `${SITE_URL}/on-site-training` },
    ]),
  ];

  const benefits = [
    { title: 'No Travel Time for Staff', desc: 'Training comes to you — your employees stay on-site, reducing disruption and travel costs.' },
    { title: 'Task-Specific Practical Element', desc: 'The practical session uses your actual workplace equipment and tasks where possible, maximising relevance.' },
    { title: 'Flexible Scheduling', desc: 'Sessions can be arranged around shift patterns, operational demands, or project timelines.' },
    { title: 'Environment Familiar to Learners', desc: 'Training in a known environment improves retention and makes technique application immediate.' },
    { title: 'Site Risk Factors Addressed Directly', desc: 'Instructors can identify and address specific manual handling risk factors observed on your site.' },
    { title: 'Reduced Disruption to Operations', desc: 'Groups can be split across sessions within the same day to maintain operational continuity.' },
  ];

  return (
    <>
      <JsonLd data={schemas} />

      <div className="bg-gray-50 border-b border-gray-200 px-4 sm:px-6">
        <div className="mx-auto max-w-6xl">
          <Breadcrumbs items={[{ name: 'Home', href: '/' }, { name: 'On-Site Training', href: '/on-site-training' }]} />
        </div>
      </div>

      <section className="bg-gray-950 text-white py-14 md:py-18">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">On-Site Manual Handling Training Ireland</h1>
            <p className="text-xl text-gray-300 leading-relaxed mb-6">
              We travel to your premises anywhere in Ireland and deliver fully HSA-aligned manual handling
              training in your own working environment. Same course content and 3-year certificate as
              facility-based training — with the advantage of being directly applicable to your workplace.
            </p>
            <div className="flex flex-wrap gap-3 text-sm">
              <span className="flex items-center gap-1.5 bg-white/10 rounded-full px-3 py-1.5 text-gray-200"><MapPin className="h-4 w-4 text-green-400" /> Nationwide Ireland</span>
              <span className="flex items-center gap-1.5 bg-white/10 rounded-full px-3 py-1.5 text-gray-200"><Clock className="h-4 w-4 text-green-400" /> Half-day</span>
              <span className="flex items-center gap-1.5 bg-white/10 rounded-full px-3 py-1.5 text-gray-200"><Users className="h-4 w-4 text-green-400" /> Groups of 6–16</span>
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-4 sm:px-6 py-16 md:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          <article className="lg:col-span-2 prose-content">
            <h2>Why On-Site Training Is the Preferred Choice</h2>
            <p>
              The majority of Irish businesses choose on-site manual handling training over attending an
              external facility. The primary reasons are practical: no employee travel time, no need to
              coordinate transport, and training that is conducted in the actual environment where the
              manual handling risks occur.
            </p>
            <p>
              When a course is delivered in a warehouse, on a construction site, or in a care home setting,
              the practical component can use the real equipment your team handles every day. Instructors
              can observe and address site-specific posture habits and handling patterns that would never
              be apparent in a generic training room. The result is training that sticks and behaviour
              change that is visible.
            </p>

            <h2>How On-Site Delivery Works</h2>
            <p>
              Booking on-site training is straightforward. Once you confirm your date, group size, and
              location with Collier Training Solutions, our instructor travels to your premises on the
              agreed day with all necessary training materials and assessment documents.
            </p>
            <p>
              You provide a suitable space for the theory session — a meeting room, canteen, or any clear
              area that can accommodate the group. The practical component takes place in the relevant work
              area: the warehouse floor, production area, ward, or site as appropriate. If a dedicated
              space is not available, we work with you to identify a suitable alternative arrangement.
            </p>
            <p>
              The session follows the same curriculum as our facility-based course: theory covering the
              legal framework and risk assessment, followed by supervised practical technique with
              individual coaching, and concluding with a written assessment. Participants who pass receive
              their certificate on the day or shortly thereafter.
            </p>

            <h2>Suitability for Large Teams</h2>
            <p>
              On-site delivery is particularly effective for large organisations. Rather than transporting
              your workforce to an external location in batches, we can schedule multiple sessions within
              the same day at your premises. Back-to-back morning and afternoon sessions, for example,
              allow 24–32 employees to complete training in a single working day.
            </p>
            <p>
              For industries with shift patterns — such as distribution centres, hospitals, and
              manufacturing facilities — we can schedule sessions at times that align with your rosters,
              including early morning starts to accommodate overnight shifts transitioning out.
            </p>

            <h2>Industries We Serve On-Site</h2>
            <p>
              We deliver on-site manual handling training across every sector in Ireland. Common on-site
              training environments include:
            </p>
            <ul>
              <li><strong>Warehouses and distribution centres</strong> — full floor practical with pallet and carton handling</li>
              <li><strong>Construction sites</strong> — materials handling, block laying postures, and scaffold component handling</li>
              <li><strong>Healthcare and nursing homes</strong> — patient handling, hoist use, and care setting-specific technique</li>
              <li><strong>Retail backrooms and stockrooms</strong> — carton handling, reaching, and stock replenishment techniques</li>
              <li><strong>Manufacturing plants</strong> — component handling, workstation ergonomics, and team lifting</li>
              <li><strong>Agricultural and food processing facilities</strong> — repetitive handling and environmental factors</li>
            </ul>

            <h2>What You Need to Provide</h2>
            <p>
              For on-site delivery, you need to provide a suitable space for the theory component
              (chairs and a flat surface for writing the assessment), and access to the relevant work
              area for the practical session. No specialist equipment is required from your side —
              our instructor brings all training materials.
            </p>
            <p>
              If you are training a small group and a suitable on-site space is not available, or if
              you would prefer the training to take place off-site, our{' '}
              <Link href="/course" className="text-green-700 hover:text-green-800 underline underline-offset-2">
                Dunshaughlin, Co. Meath facility
              </Link>{' '}
              is the alternative. The content and certification are identical.
            </p>
          </article>

          <aside className="space-y-5">
            <div className="rounded-2xl bg-green-700 text-white p-6">
              <h2 className="font-bold text-lg mb-4">Book On-Site Training</h2>
              <p className="text-green-100 text-sm leading-relaxed mb-4">
                We cover all of Ireland. Contact Collier Training Solutions to confirm availability for your location and preferred date.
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
              <h2 className="font-semibold text-gray-900 mb-3 text-sm">Benefits at a Glance</h2>
              <ul className="space-y-2.5">
                {benefits.map((b) => (
                  <li key={b.title} className="flex items-start gap-2.5 text-sm">
                    <CheckCircle2 className="h-4 w-4 text-green-600 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700">{b.title}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl border border-gray-200 bg-white p-5">
              <h2 className="font-semibold text-gray-900 mb-3 text-sm">Related</h2>
              <ul className="space-y-2">
                {[
                  { label: 'Course Details', href: '/course' },
                  { label: 'Refresher Training', href: '/refresher' },
                  { label: 'Legal Requirements', href: '/legal-requirements' },
                  { label: 'Locations', href: '/locations/dublin' },
                ].map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="flex items-center gap-2 text-sm text-gray-600 hover:text-green-700 transition-colors">
                      <ArrowRight className="h-3.5 w-3.5 text-green-500" />
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </div>

      <div className="mx-auto max-w-6xl px-4 sm:px-6 pb-16">
        <BookCta heading="Arrange On-Site Training for Your Team" subtext="We come to you, anywhere in Ireland. Practical, HSA-aligned manual handling training with 3-year certificate." />
      </div>
    </>
  );
}
