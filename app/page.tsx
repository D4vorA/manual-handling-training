import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import {
  CheckCircle2,
  Clock,
  Award,
  MapPin,
  Users,
  Shield,
  ArrowRight,
  Star,
} from 'lucide-react';
import BookCta from '@/components/BookCta';
import JsonLd from '@/components/JsonLd';
import ProviderTrustStrip from '@/components/ProviderTrustStrip';
import { courseSchema, organizationSchema, breadcrumbSchema } from '@/lib/schema';
import { defaultMetadata, SITE_URL, PROVIDER_URL } from '@/lib/seo';

export const metadata: Metadata = {
  ...defaultMetadata({
    title: 'Manual Handling Training Ireland',
    description:
      'Professional manual handling training across Ireland. HSA-compliant half-day courses, practical assessment, 3-year certificate. On-site nationwide or at our Dunshaughlin, Co. Meath facility.',
    path: '/',
  }),
  title: {
    absolute: 'Manual Handling Training Ireland | HSA-Compliant Courses Nationwide',
  },
};

const heroStats = [
  { value: 'Half-day', label: 'Course duration' },
  { value: '3 years', label: 'Certificate validity' },
  { value: 'Nationwide', label: 'On-site delivery' },
  { value: 'HSA', label: 'Fully compliant' },
];

const highlights = [
  {
    icon: Shield,
    label: 'HSA-Compliant Training',
    desc: 'Fully aligned with the Safety, Health and Welfare at Work Regulations 2007',
    span: 'lg:col-span-2 lg:row-span-2',
    featured: true,
    index: '01',
  },
  {
    icon: Clock,
    label: 'Half-Day Course',
    desc: 'Practical and written assessment in a focused half-day session',
    span: '',
    featured: false,
    index: '02',
  },
  {
    icon: Award,
    label: '3-Year Certificate',
    desc: 'Valid for three years on successful completion',
    span: '',
    featured: false,
    index: '03',
  },
  {
    icon: MapPin,
    label: 'Nationwide Delivery',
    desc: 'On-site across Ireland or at our Dunshaughlin facility',
    span: 'lg:col-span-2',
    featured: false,
    index: '04',
  },
  {
    icon: Users,
    label: 'All Sectors',
    desc: 'Healthcare, construction, warehouse, retail and office environments',
    span: '',
    featured: false,
    index: '05',
  },
  {
    icon: CheckCircle2,
    label: 'Practical & Theory',
    desc: 'Supervised exercises combined with regulatory knowledge',
    span: '',
    featured: false,
    index: '06',
  },
];

const courseFeatures = [
  'Theory of safe manual handling and biomechanics',
  'HSA legal requirements and employer obligations',
  'Manual handling risk assessment methodology',
  'Supervised practical lifting and carrying exercises',
  'Team handling and use of manual handling aids',
  'Written assessment and certificate on completion',
];

const courseStats = [
  { label: 'Duration', value: 'Half-day (3–4 hrs)' },
  { label: 'Certificate', value: 'Valid 3 years' },
  { label: 'Group size', value: '6–16 typical' },
  { label: 'Delivery', value: 'On-site or Meath facility' },
];

const locationLinks = [
  { name: 'Dublin', href: '/locations/dublin' },
  { name: 'Cork', href: '/locations/cork' },
  { name: 'Galway', href: '/locations/galway' },
  { name: 'Limerick', href: '/locations/limerick' },
  { name: 'Meath & Dunshaughlin', href: '/locations/meath-dunshaughlin' },
];

const industryLinks = [
  {
    name: 'Healthcare & Nursing Homes',
    href: '/industries/healthcare',
    desc: 'Patient handling, hoists, and care setting risk assessment',
    image: '/images/industry-healthcare.png',
  },
  {
    name: 'Warehouse & Logistics',
    href: '/industries/warehouse-logistics',
    desc: 'Carton and pallet handling, pump trucks, repetitive tasks',
    image: '/images/industry-warehouse.png',
  },
  {
    name: 'Construction',
    href: '/industries/construction',
    desc: 'Block laying, materials handling, and site safety compliance',
    image: '/images/industry-construction.png',
  },
  {
    name: 'Office & Retail',
    href: '/industries/office-retail',
    desc: 'Stock replenishment, filing, equipment handling',
    image: '/images/industry-office.png',
  },
];

export default function HomePage() {
  const schemas = [
    courseSchema({ url: `${SITE_URL}/course` }),
    organizationSchema(),
    breadcrumbSchema([{ name: 'Home', url: SITE_URL }]),
  ];

  return (
    <>
      <JsonLd data={schemas} />

      {/* Hero */}
      <section className="relative overflow-hidden mesh-premium text-white grain-overlay">
        <div className="absolute inset-0 grid-lines" aria-hidden="true" />
        <div
          className="absolute -right-32 top-1/4 h-[480px] w-[480px] rounded-full bg-primary/10 blur-3xl"
          aria-hidden="true"
        />

        <div className="page-container relative grid min-h-[calc(100dvh-72px)] items-center gap-16 py-20 lg:min-h-[calc(100dvh-80px)] lg:grid-cols-[1.1fr_0.9fr] lg:gap-12 lg:py-24">
          <div className="max-w-2xl">
            <p className="label-mono mb-8">HSA-Compliant · Nationwide Ireland</p>
            <h1 className="display-headline">
              Manual handling training built for{' '}
              <span className="italic text-primary-light">Irish workplaces</span>
            </h1>
            <p className="mt-7 max-w-[54ch] text-lg leading-relaxed text-stone-400">
              Half-day practical courses with written assessment and a three-year certificate.
              Delivered on-site nationwide or at our Dunshaughlin, Co. Meath facility.
            </p>
            <div className="mt-10">
              <BookCta variant="hero" />
            </div>

            <dl className="mt-14 grid grid-cols-2 gap-x-6 gap-y-8 border-t border-white/10 pt-10 sm:grid-cols-4 sm:gap-x-8">
              {heroStats.map((stat) => (
                <div key={stat.label} className="min-w-0">
                  <dt className="font-display text-2xl leading-none text-white sm:text-3xl">{stat.value}</dt>
                  <dd className="stat-label text-stone-500">{stat.label}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="relative space-y-5 lg:pl-6">
            <div className="relative">
              <div className="photo-frame photo-frame-dark relative aspect-[4/3] overflow-hidden rounded-[1.75rem]">
                <Image
                  src="/images/hero-training.png"
                  alt="Instructor demonstrating safe manual handling technique to a training group"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-stone-950/55 via-stone-950/10 to-transparent"
                  aria-hidden="true"
                />
              </div>
              <div className="absolute -left-6 -top-6 hidden h-24 w-24 rounded-2xl border border-white/10 bg-white/5 lg:block" aria-hidden="true" />
            </div>
            <div className="premium-panel overflow-hidden text-white">
              <div className="border-b border-white/10 px-7 py-6">
                <p className="label-mono opacity-90">Course snapshot</p>
                <h2 className="mt-3 font-display text-2xl text-white">What employers get</h2>
              </div>
              <dl className="divide-y divide-white/10 px-7">
                {courseStats.map((item) => (
                  <div key={item.label} className="flex items-center justify-between gap-4 py-4">
                    <dt className="font-mono text-[11px] uppercase tracking-[0.14em] text-stone-500">
                      {item.label}
                    </dt>
                    <dd className="text-right text-sm font-semibold text-white">{item.value}</dd>
                  </div>
                ))}
              </dl>
              <div className="border-t border-white/10 bg-black/20 px-7 py-5">
                <div className="flex gap-3">
                  <Star className="mt-0.5 h-5 w-5 flex-shrink-0 text-amber-300" aria-hidden="true" />
                  <p className="text-sm leading-relaxed text-stone-400">
                    Delivered by{' '}
                    <a
                      href={PROVIDER_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold text-primary-light underline underline-offset-2 hover:opacity-80"
                    >
                      Collier Training Solutions
                    </a>
                    , serving businesses nationwide from Dunshaughlin, Co. Meath.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <ProviderTrustStrip />

      {/* Bento highlights */}
      <section className="py-24 lg:py-32">
        <div className="page-container">
          <div>
            <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
              <div className="flex max-w-3xl items-start gap-6">
                <span className="section-index hidden sm:block">01</span>
                <div>
                  <p className="section-eyebrow mb-4">Why it works</p>
                  <h2 className="section-title">
                    Training that meets legal duty and practical need
                  </h2>
                  <p className="section-lead">
                    Every session is designed to satisfy employer obligations and give teams skills
                    they can apply immediately on the job.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:grid-rows-2">
            {highlights.map((h) => (
              <div
                key={h.label}
                className={`surface-card-interactive relative p-6 ${h.span} ${h.featured ? 'bento-featured bento-featured-photo lg:p-9' : ''}`}
              >
                {h.featured && (
                  <>
                    <Image
                      src="/images/course-practical.png"
                      alt=""
                      fill
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="object-cover opacity-[0.18]"
                      aria-hidden="true"
                    />
                    <div
                      className="absolute inset-0 bg-gradient-to-br from-white via-white/95 to-accent/80"
                      aria-hidden="true"
                    />
                  </>
                )}
                <div className={h.featured ? 'bento-featured-content' : undefined}>
                <span className="industry-index absolute right-6 top-6">{h.index}</span>
                <div
                  className={`mb-5 flex items-center justify-center rounded-2xl bg-accent ${h.featured ? 'h-14 w-14' : 'h-11 w-11'}`}
                >
                  <h.icon
                    className={`text-primary ${h.featured ? 'h-7 w-7' : 'h-5 w-5'}`}
                    aria-hidden="true"
                  />
                </div>
                <h3 className={`font-semibold text-stone-900 ${h.featured ? 'text-xl' : 'text-base'}`}>
                  {h.label}
                </h3>
                <p
                  className={`mt-2 leading-relaxed text-stone-600 ${h.featured ? 'text-base' : 'text-sm'}`}
                >
                  {h.desc}
                </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Course content */}
      <section className="border-y border-stone-200/80 bg-white py-24 lg:py-32">
        <div className="page-container grid items-start gap-16 lg:grid-cols-[1fr_0.9fr] lg:gap-20">
          <div>
            <div className="flex items-start gap-6">
              <span className="section-index hidden sm:block">02</span>
              <div>
                <p className="section-eyebrow mb-4">Course content</p>
                <h2 className="section-title">What the course covers</h2>
                <p className="mt-5 leading-relaxed text-stone-600">
                  Manual handling training is a legal requirement under the Safety, Health and
                  Welfare at Work (General Application) Regulations 2007. The course gives employees
                  knowledge and practical skills to reduce musculoskeletal injury risk.
                </p>
                <p className="mt-4 leading-relaxed text-stone-600">
                  The half-day format balances regulatory content with supervised technique work, so
                  participants leave with both compliance knowledge and practical ability.
                </p>
                <ul className="mt-10 space-y-3.5">
                  {courseFeatures.map((f) => (
                    <li key={f} className="flex items-start gap-3 text-stone-700">
                      <CheckCircle2
                        className="mt-0.5 h-5 w-5 flex-shrink-0 text-primary"
                        aria-hidden="true"
                      />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  href="/course"
                  className="hover-arrow mt-10 inline-flex items-center gap-2 font-semibold text-primary"
                >
                  View full course details
                  <ArrowRight className="hover-arrow-icon h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>

          <div className="space-y-5 lg:sticky lg:top-28">
            <div className="photo-frame relative aspect-[4/3] overflow-hidden">
              <Image
                src="/images/course-practical.png"
                alt="Supervised practical manual handling exercise during a training session"
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover"
              />
            </div>
            <div className="premium-panel-light overflow-hidden">
              <div className="border-b border-stone-200 bg-stone-50/80 px-7 py-6">
              <p className="label-mono text-primary/80">Overview</p>
              <h3 className="mt-2 font-display text-xl text-stone-900">Course at a glance</h3>
            </div>
            <dl className="divide-y divide-stone-100 px-7">
              {[
                { label: 'Duration', value: 'Half-day (approx. 3–4 hours)' },
                { label: 'Format', value: 'Theory + practical assessment' },
                { label: 'Certificate', value: 'Valid for 3 years' },
                { label: 'Delivery', value: 'On-site nationwide or Dunshaughlin facility' },
                { label: 'Group size', value: '6–16 participants (typical)' },
                { label: 'Compliance', value: 'Aligned with HSA guidance & S.I. 299 of 2007' },
              ].map((item) => (
                <div key={item.label} className="grid gap-1 py-4 sm:grid-cols-[130px_1fr] sm:gap-4">
                  <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-stone-400">
                    {item.label}
                  </dt>
                  <dd className="text-sm text-stone-800">{item.value}</dd>
                </div>
              ))}
            </dl>
            </div>
          </div>
        </div>
      </section>

      {/* Locations */}
      <section className="py-24 lg:py-32">
        <div className="page-container">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <div className="flex max-w-2xl items-start gap-6">
              <span className="section-index hidden sm:block">03</span>
              <div>
                <p className="section-eyebrow mb-4">Coverage</p>
                <h2 className="section-title">Training locations across Ireland</h2>
                <p className="section-lead">
                  We deliver nationwide. Find information specific to your city or region.
                </p>
              </div>
            </div>
            <Link href="/locations" className="btn-secondary shrink-0 self-start lg:self-auto">
              View all locations
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="location-banner mt-12 aspect-[21/9] max-h-[340px] w-full">
            <Image
              src="/images/ireland-coverage.png"
              alt="Irish countryside representing nationwide on-site training delivery"
              fill
              sizes="100vw"
              className="object-cover"
            />
            <div
              className="absolute inset-0 bg-gradient-to-r from-stone-950/60 via-stone-950/20 to-transparent"
              aria-hidden="true"
            />
            <div className="absolute bottom-0 left-0 p-8 md:p-10">
              <p className="label-mono mb-2 text-white/90">Nationwide delivery</p>
              <p className="max-w-md font-display text-2xl text-white md:text-3xl">
                On-site at your premises, anywhere in Ireland
              </p>
            </div>
          </div>

          <div className="mt-12 flex flex-wrap gap-3">
            {locationLinks.map((loc) => (
              <Link
                key={loc.href}
                href={loc.href}
                className="pressable interactive-surface inline-flex min-h-[44px] items-center gap-2.5 rounded-full border border-stone-200 bg-white px-5 text-sm font-medium text-stone-700 shadow-card hover:border-primary/30 hover:text-primary"
              >
                <MapPin className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                {loc.name}
              </Link>
            ))}
          </div>
          <p className="mt-8 text-sm text-stone-500">
            Not listed? We still cover your area —{' '}
            <Link
              href="/contact"
              className="font-medium text-primary underline underline-offset-2 hover:text-primary/80"
            >
              contact us to confirm
            </Link>
            .
          </p>
        </div>
      </section>

      {/* Industries */}
      <section className="border-y border-stone-200/80 bg-white py-24 lg:py-32">
        <div className="page-container">
          <div>
            <div className="flex max-w-2xl items-start gap-6">
              <span className="section-index hidden sm:block">04</span>
              <div>
                <p className="section-eyebrow mb-4">Sectors</p>
                <h2 className="section-title">Industry-specific training</h2>
                <p className="section-lead">
                  Content adapted for the manual handling risks in your sector.
                </p>
              </div>
            </div>
          </div>

          <div className="mt-12 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {industryLinks.map((ind, i) => (
              <Link key={ind.href} href={ind.href} className="industry-card group flex h-full flex-col">
                <div className="industry-card-image">
                  <Image
                    src={ind.image}
                    alt=""
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 25vw"
                    className="object-cover"
                    aria-hidden="true"
                  />
                </div>
                <span className="industry-index mb-6">0{i + 1}</span>
                <h3 className="font-semibold text-stone-900 group-hover:text-primary">{ind.name}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-stone-600">{ind.desc}</p>
                <span className="hover-arrow mt-6 inline-flex items-center gap-1 text-sm font-semibold text-primary">
                  Learn more
                  <ArrowRight className="hover-arrow-icon h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Legal */}
      <section className="py-24 lg:py-32">
        <div className="page-container">
          <div className="relative overflow-hidden rounded-[2rem] mesh-premium px-8 py-12 text-white grain-overlay md:px-14 md:py-16">
            <Image
              src="/images/hero-training.png"
              alt=""
              fill
              sizes="100vw"
              className="object-cover opacity-25"
              aria-hidden="true"
            />
            <div className="absolute inset-0 bg-stone-950/50" aria-hidden="true" />
            <div className="absolute inset-0 grid-lines" aria-hidden="true" />
            <div className="relative z-10 flex max-w-3xl items-start gap-6">
              <span className="section-index text-stone-600 hidden sm:block">05</span>
              <div>
                <p className="label-mono mb-5">Legal requirement</p>
                <h2 className="font-display text-3xl leading-[1.08] md:text-[2.75rem]">
                  Manual handling training is a legal obligation in Ireland
                </h2>
                <p className="mt-6 leading-relaxed text-stone-400">
                  Under the Safety, Health and Welfare at Work (General Application) Regulations
                  2007 (S.I. No. 299), Irish employers must provide manual handling training to
                  employees whose work involves injury risk from manual handling activities.
                </p>
                <p className="mt-4 text-sm leading-relaxed text-stone-500">
                  Employers must avoid risks where practicable, assess those that cannot be avoided,
                  and provide adequate training. Certificates provide documented evidence of
                  compliance.
                </p>
                <Link
                  href="/legal-requirements"
                  className="hover-arrow mt-10 inline-flex items-center gap-2 font-semibold text-primary-light hover:opacity-80"
                >
                  Read the legal requirements in full
                  <ArrowRight className="hover-arrow-icon h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ teaser */}
      <section className="border-t border-stone-200/80 bg-white py-24 lg:py-32">
        <div className="page-container grid items-start gap-16 lg:grid-cols-2">
          <div className="flex items-start gap-6">
            <span className="section-index hidden sm:block">06</span>
            <div>
              <p className="section-eyebrow mb-4">FAQ</p>
              <h2 className="section-title">Common questions</h2>
              <p className="section-lead">
                Most employers ask similar questions about obligations, course content, and
                certification.
              </p>
              <Link href="/faq" className="btn-secondary mt-10">
                View all FAQs
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
          <div className="space-y-3">
            <div className="photo-frame relative mb-2 aspect-[16/10] overflow-hidden">
              <Image
                src="/images/course-practical.png"
                alt="Practical assessment during manual handling training"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
            {[
              'Is manual handling training legally required?',
              'How long does the course take?',
              'How long is the certificate valid?',
              'Can training be delivered on-site?',
            ].map((q, i) => (
              <Link
                key={q}
                href="/faq"
                className="surface-card-interactive pressable hover-arrow flex min-h-[3.5rem] items-center justify-between gap-4 px-6 py-4"
              >
                <span className="flex items-center gap-4">
                  <span className="font-mono text-xs text-stone-300">{String(i + 1).padStart(2, '0')}</span>
                  <span className="text-sm font-medium text-stone-800">{q}</span>
                </span>
                <ArrowRight
                  className="hover-arrow-icon h-4 w-4 flex-shrink-0 text-stone-400"
                  aria-hidden="true"
                />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Main CTA */}
      <section className="pb-24 lg:pb-32">
        <div className="page-container">
          <BookCta
            heading="Ready to arrange training for your team?"
            subtext="Contact Collier Training Solutions to book manual handling training on-site at your premises or at our Dunshaughlin facility. Groups of 6–16 typical. Nationwide Ireland."
          />
        </div>
      </section>
    </>
  );
}
