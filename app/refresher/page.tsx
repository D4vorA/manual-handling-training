import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, RefreshCw, CheckCircle2 } from 'lucide-react';
import BookCta from '@/components/BookCta';
import JsonLd from '@/components/JsonLd';
import Breadcrumbs from '@/components/Breadcrumbs';
import { serviceSchema, breadcrumbSchema } from '@/lib/schema';
import { defaultMetadata, SITE_URL } from '@/lib/seo';

export const metadata: Metadata = defaultMetadata({
  title: 'Manual Handling Refresher Course Ireland',
  description:
    'Manual handling refresher training for employees with expiring certificates or returning after injury. HSA-aligned, shorter format. Nationwide Ireland. Book with Collier Training Solutions.',
  path: '/refresher',
});

export default function RefresherPage() {
  const schemas = [
    serviceSchema({
      name: 'Manual Handling Refresher Course Ireland',
      description:
        'Shorter manual handling refresher training for employees with certificates approaching expiry or following a return to work. HSA-aligned.',
      url: `${SITE_URL}/refresher`,
    }),
    breadcrumbSchema([
      { name: 'Home', url: SITE_URL },
      { name: 'Refresher Course', url: `${SITE_URL}/refresher` },
    ]),
  ];

  return (
    <>
      <JsonLd data={schemas} />

      <div className="bg-gray-50 border-b border-gray-200 px-4 sm:px-6">
        <div className="mx-auto max-w-6xl">
          <Breadcrumbs items={[{ name: 'Home', href: '/' }, { name: 'Refresher Course', href: '/refresher' }]} />
        </div>
      </div>

      <section className="bg-gray-950 text-white py-14 md:py-18">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full bg-green-900/50 border border-green-700/40 px-4 py-1.5 text-sm text-green-300 mb-5">
              <RefreshCw className="h-3.5 w-3.5" />
              Certificate Renewal Training
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Manual Handling Refresher Course Ireland</h1>
            <p className="text-xl text-gray-300 leading-relaxed">
              Keep your team&apos;s certificates current and their skills sharp with a refresher course designed
              for employees who have already completed the full manual handling programme.
            </p>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-4 sm:px-6 py-16 md:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          <article className="lg:col-span-2 prose-content">
            <h2>When Is a Refresher Course Required?</h2>
            <p>
              A manual handling certificate is recognised for 3 years in Ireland. When a certificate
              approaches its expiry, a refresher course is the appropriate way to renew it. Irish employers
              are legally required to ensure their employees maintain adequate manual handling training
              under the Safety, Health and Welfare at Work (General Application) Regulations 2007, and
              expired certificates leave employers exposed to compliance risk in the event of an HSA
              inspection or a workplace injury claim.
            </p>
            <p>
              Beyond certificate expiry, a refresher course is also appropriate in several other
              circumstances:
            </p>
            <ul>
              <li>An employee returns to work after a musculoskeletal injury or prolonged absence</li>
              <li>A worker moves to a new role with different manual handling tasks or loads</li>
              <li>Significant changes are made to a work process, equipment, or physical environment</li>
              <li>A new piece of manual handling equipment (e.g., a hoist, pump truck, or roll cage system) is introduced</li>
              <li>An incident review identifies unsafe handling practices that require correction</li>
            </ul>

            <h2>What the Refresher Covers</h2>
            <p>
              The refresher course is shorter than the initial full training session, reflecting that
              participants already have a foundation of knowledge and practical experience. The session
              revisits and reinforces the core elements:
            </p>
            <ul>
              <li>Review of the legal framework and any updates to relevant HSA guidance</li>
              <li>Anatomy and injury risk revisited with particular attention to common injury patterns</li>
              <li>Risk assessment refresher, including any changes relevant to the participant&apos;s current role</li>
              <li>Practical technique review with supervised exercises and individual feedback</li>
              <li>Team handling and manual handling aids refresher where applicable</li>
              <li>Written assessment and updated certificate on successful completion</li>
            </ul>
            <p>
              The practical component of the refresher is particularly valuable. Even employees with good
              initial training can develop habits over time — subtle posture changes, shortcuts under
              time pressure, or technique drift in repetitive tasks. The refresher provides an opportunity
              to identify and correct these before they lead to injury.
            </p>

            <h2>Managing Certificate Renewal Across a Workforce</h2>
            <p>
              For employers managing training across a team, the three-year renewal cycle can easily become
              fragmented, with different employees&apos; certificates expiring at different times. We recommend
              maintaining a simple training register that records each employee&apos;s training date and planned
              renewal date, allowing refresher training to be batched efficiently.
            </p>
            <p>
              If a significant proportion of your workforce was trained at a similar time, scheduling a
              group refresher session is cost-effective and operationally simpler. We can deliver
              refresher sessions on-site at your premises or at our Dunshaughlin, Co. Meath training
              facility, and can combine refresher and initial training in the same session day for
              new and existing staff.
            </p>

            <h2>Refresher vs. Full Course</h2>
            <p>
              Employees who cannot produce evidence of prior manual handling training — for example, a
              new employee whose previous employer did not issue or retain certificates — should complete
              the full initial course rather than a refresher. If in doubt, contact us and we can advise
              on the most appropriate training based on the individual&apos;s background and role.
            </p>
            <p>
              For employees with valid certificates who simply want a skills update ahead of expiry, or
              who have returned from injury, the refresher course is the correct option and delivers a
              renewed 3-year certificate on completion.
            </p>
          </article>

          <aside className="space-y-5">
            <div className="rounded-2xl bg-green-700 text-white p-6">
              <h2 className="font-bold text-lg mb-4">Book a Refresher</h2>
              <p className="text-green-100 text-sm leading-relaxed mb-4">
                On-site or at our Meath facility. Contact Collier Training Solutions to check availability.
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
              <h2 className="font-semibold text-gray-900 mb-3 text-sm">When You Need a Refresher</h2>
              <ul className="space-y-2.5">
                {[
                  'Certificate approaching 3-year expiry',
                  'Return to work after injury',
                  'New role with different handling tasks',
                  'Significant change to work process',
                  'New equipment introduced',
                  'Incident review recommendation',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm">
                    <CheckCircle2 className="h-4 w-4 text-green-600 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl border border-gray-200 bg-white p-5">
              <h2 className="font-semibold text-gray-900 mb-3 text-sm">Related Pages</h2>
              <ul className="space-y-2">
                {[
                  { label: 'Full Course Details', href: '/course' },
                  { label: 'On-Site Training', href: '/on-site-training' },
                  { label: 'Legal Requirements', href: '/legal-requirements' },
                  { label: 'FAQ', href: '/faq' },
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
        <BookCta heading="Book a Manual Handling Refresher" subtext="Keep your team's certificates current. On-site across Ireland or at our Dunshaughlin facility." />
      </div>
    </>
  );
}
