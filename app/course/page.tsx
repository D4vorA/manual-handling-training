import type { Metadata } from 'next';
import Link from 'next/link';
import { CheckCircle2, Clock, Award, MapPin, ArrowRight, FileText, Users } from 'lucide-react';
import BookCta from '@/components/BookCta';
import JsonLd from '@/components/JsonLd';
import Breadcrumbs from '@/components/Breadcrumbs';
import { courseSchema, breadcrumbSchema } from '@/lib/schema';
import { defaultMetadata, SITE_URL, PROVIDER_URL } from '@/lib/seo';

export const metadata: Metadata = defaultMetadata({
  title: 'Manual Handling Course Ireland',
  description:
    'HSA-compliant manual handling course in Ireland. Half-day training with practical and written assessment. 3-year certificate. On-site nationwide or Dunshaughlin, Co. Meath facility.',
  path: '/course',
});

export default function CoursePage() {
  const schemas = [
    courseSchema({
      name: 'Manual Handling Training Course',
      description:
        'HSA-compliant manual handling training course. Half-day practical and written assessment. Certificate valid 3 years. Available on-site nationwide across Ireland.',
      url: `${SITE_URL}/course`,
    }),
    breadcrumbSchema([
      { name: 'Home', url: SITE_URL },
      { name: 'Course Details', url: `${SITE_URL}/course` },
    ]),
  ];

  return (
    <>
      <JsonLd data={schemas} />

      <div className="bg-gray-50 border-b border-gray-200 px-4 sm:px-6">
        <div className="mx-auto max-w-6xl">
          <Breadcrumbs items={[{ name: 'Home', href: '/' }, { name: 'Course Details', href: '/course' }]} />
        </div>
      </div>

      {/* Hero */}
      <section className="bg-gray-950 text-white py-16 md:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Manual Handling Course Ireland
            </h1>
            <p className="text-xl text-gray-300 mb-6 leading-relaxed">
              HSA-aligned training that meets your legal obligations and gives your employees the practical
              skills to handle loads safely. Half-day format, practical and written assessment, 3-year
              certificate.
            </p>
            <div className="flex flex-wrap gap-4 text-sm text-gray-300">
              <span className="flex items-center gap-1.5 bg-white/10 rounded-full px-3 py-1.5"><Clock className="h-4 w-4 text-green-400" /> Half-day (3–4 hrs)</span>
              <span className="flex items-center gap-1.5 bg-white/10 rounded-full px-3 py-1.5"><Award className="h-4 w-4 text-green-400" /> 3-year certificate</span>
              <span className="flex items-center gap-1.5 bg-white/10 rounded-full px-3 py-1.5"><MapPin className="h-4 w-4 text-green-400" /> Nationwide</span>
              <span className="flex items-center gap-1.5 bg-white/10 rounded-full px-3 py-1.5"><Users className="h-4 w-4 text-green-400" /> Groups 6–16</span>
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-4 sm:px-6 py-16 md:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Main content */}
          <article className="lg:col-span-2 prose-content">
            <h2>Who Needs Manual Handling Training?</h2>
            <p>
              Any employee in Ireland whose role involves lifting, carrying, pushing, pulling, or supporting
              loads is at risk of a manual handling injury. Under the Safety, Health and Welfare at Work
              (General Application) Regulations 2007, employers are legally required to provide appropriate
              training to these employees before they undertake such tasks.
            </p>
            <p>
              The obligation extends across every industry sector. Whether you employ care assistants in a
              nursing home, order pickers in a warehouse, block layers on a construction site, or stock room
              staff in a retail outlet, your legal duty is the same: assess the risk, reduce it where possible,
              and train your people.
            </p>

            <h2>What the Course Covers</h2>
            <p>
              Our manual handling training course is structured to meet the requirements of S.I. No. 299 of
              2007 while remaining practically focused for the individuals attending. The half-day session is
              divided between theory and practical components:
            </p>

            <h3>Theory Component</h3>
            <ul>
              <li>Overview of the legal framework: Safety, Health and Welfare at Work (General Application) Regulations 2007</li>
              <li>Anatomy and physiology relevant to manual handling — how the spine, muscles, and joints work</li>
              <li>Risk factors in manual handling: task, load, environment, and individual capability</li>
              <li>The manual handling risk assessment process</li>
              <li>Employer and employee duties under Irish health and safety law</li>
              <li>Understanding and using manual handling aids</li>
            </ul>

            <h3>Practical Component</h3>
            <ul>
              <li>Correct preparatory stance and posture assessment</li>
              <li>Kinetic lifting technique demonstrated and supervised</li>
              <li>Carrying loads over distance and on stairs</li>
              <li>Team handling for heavy or awkward loads</li>
              <li>Lowering, setting down, and pushing and pulling techniques</li>
              <li>Application of technique to industry-specific tasks where relevant</li>
            </ul>

            <h3>Assessment</h3>
            <p>
              Each participant completes a short written assessment at the end of the session, covering key
              theory elements of the course. Practical technique is observed and assessed throughout the
              session by the instructor. Participants who pass both components receive a manual handling
              certificate valid for 3 years.
            </p>

            <h2>Delivery Options</h2>
            <p>
              The course is available in two delivery formats, both delivering identical content and
              certification:
            </p>
            <p>
              <strong>On-site delivery</strong> is the most popular option. We travel to your premises
              anywhere in Ireland and conduct the training in your own environment. Where possible, the
              practical component uses your actual workplace tasks and equipment, making the training
              immediately relevant and easier to retain.
            </p>
            <p>
              <strong>Facility-based training</strong> at our Dunshaughlin, Co. Meath location is an
              alternative for smaller groups or businesses without suitable on-site space. The facility is
              equipped for practical exercises and is well located for access from Dublin, Navan, Drogheda,
              and surrounding areas.
            </p>

            <h2>Group Sizes and Scheduling</h2>
            <p>
              Standard sessions accommodate 6–16 participants and allow sufficient time for individual
              attention during the practical component. For larger teams, we can schedule back-to-back
              sessions on the same day, or schedule across multiple dates to accommodate shift patterns.
              Minimum group sizes are flexible — contact us to discuss smaller bookings.
            </p>

            <h2>The Manual Handling Certificate</h2>
            <p>
              Upon successful completion of the written assessment and practical observation, each participant
              receives a manual handling training certificate. The certificate records the participant's name,
              the date of training, and the course content completed. It is valid for three years and serves
              as documentary evidence for HSA inspections and employer insurance audits.
            </p>
            <p>
              After three years, a refresher course is recommended to keep skills current and maintain
              compliance. Our{' '}
              <Link href="/refresher" className="text-green-700 hover:text-green-800 underline underline-offset-2">
                refresher course
              </Link>{' '}
              is a shorter session specifically designed for employees who have previously completed the full
              course.
            </p>

            <h2>Compliance Considerations</h2>
            <p>
              It is important to note that the Health and Safety Authority (HSA) does not formally approve or
              accredit individual training providers. The legal requirement is that training must be
              &quot;adequate and appropriate&quot; to the specific work activity, as defined in the General Application
              Regulations. Our training content is fully aligned with HSA published guidance and industry best
              practice.
            </p>
            <p>
              Employers should retain training records including certificates and attendance records as
              evidence of compliance. We recommend maintaining a training register that records training
              dates, allowing refresher courses to be scheduled proactively before certificates expire.
            </p>
          </article>

          {/* Sidebar */}
          <aside className="space-y-6">
            <div className="rounded-2xl bg-green-700 text-white p-6 sticky top-28">
              <h2 className="text-lg font-bold mb-4">Book This Course</h2>
              <dl className="space-y-3 text-sm mb-6">
                {[
                  { label: 'Duration', value: 'Half-day (3–4 hrs)' },
                  { label: 'Format', value: 'Theory + practical' },
                  { label: 'Certificate', value: '3 years' },
                  { label: 'Delivery', value: 'On-site or Meath facility' },
                  { label: 'Group size', value: '6–16 typical' },
                ].map((item) => (
                  <div key={item.label} className="flex justify-between border-b border-green-600 pb-2 last:border-0 last:pb-0">
                    <dt className="text-green-200">{item.label}</dt>
                    <dd className="font-medium text-right">{item.value}</dd>
                  </div>
                ))}
              </dl>
              <a
                href="https://colliertraining.ie/courses/manual-handling"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 w-full rounded-lg bg-white text-green-800 px-4 py-3 text-sm font-semibold hover:bg-green-50 transition-colors"
              >
                Book via Collier Training
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="tel:+35315314178"
                className="flex items-center justify-center gap-2 w-full rounded-lg border border-green-500 text-white px-4 py-3 text-sm font-semibold mt-2 hover:bg-white/10 transition-colors"
              >
                Call +353 1 531 4178
              </a>
            </div>

            <div className="rounded-xl border border-gray-200 bg-white p-5">
              <h3 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                <FileText className="h-4 w-4 text-green-600" />
                Related Pages
              </h3>
              <ul className="space-y-2">
                {[
                  { label: 'On-Site Training', href: '/on-site-training' },
                  { label: 'Refresher Course', href: '/refresher' },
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
        <BookCta heading="Book Manual Handling Training" subtext="HSA-aligned, half-day course with practical assessment. On-site anywhere in Ireland or at our Dunshaughlin facility." />
      </div>
    </>
  );
}
