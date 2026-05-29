import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, Scale, AlertTriangle } from 'lucide-react';
import BookCta from '@/components/BookCta';
import JsonLd from '@/components/JsonLd';
import Breadcrumbs from '@/components/Breadcrumbs';
import { serviceSchema, breadcrumbSchema } from '@/lib/schema';
import { defaultMetadata, SITE_URL } from '@/lib/seo';

export const metadata: Metadata = defaultMetadata({
  title: 'Manual Handling Legal Requirements Ireland',
  description:
    'Irish manual handling legal requirements under the Safety, Health and Welfare at Work (General Application) Regulations 2007. Employer obligations, HSA enforcement, and compliance guidance.',
  path: '/legal-requirements',
});

export default function LegalRequirementsPage() {
  const schemas = [
    serviceSchema({
      name: 'Manual Handling Legal Requirements Ireland',
      description: 'Guide to manual handling legal obligations for Irish employers under S.I. No. 299 of 2007.',
      url: `${SITE_URL}/legal-requirements`,
    }),
    breadcrumbSchema([
      { name: 'Home', url: SITE_URL },
      { name: 'Legal Requirements', url: `${SITE_URL}/legal-requirements` },
    ]),
  ];

  return (
    <>
      <JsonLd data={schemas} />

      <div className="bg-gray-50 border-b border-gray-200 px-4 sm:px-6">
        <div className="mx-auto max-w-6xl">
          <Breadcrumbs items={[{ name: 'Home', href: '/' }, { name: 'Legal Requirements', href: '/legal-requirements' }]} />
        </div>
      </div>

      <section className="bg-gray-950 text-white py-14 md:py-18">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full bg-green-900/50 border border-green-700/40 px-4 py-1.5 text-sm text-green-300 mb-5">
              <Scale className="h-3.5 w-3.5" />
              Irish Law & HSA Compliance
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Manual Handling Legal Requirements Ireland</h1>
            <p className="text-xl text-gray-300 leading-relaxed">
              A guide to employer obligations under Irish health and safety law, including the General
              Application Regulations 2007 and HSA enforcement.
            </p>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-4 sm:px-6 py-16 md:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          <article className="lg:col-span-2 prose-content">
            <div className="rounded-xl bg-amber-50 border border-amber-200 p-5 mb-8 not-prose">
              <div className="flex gap-3">
                <AlertTriangle className="h-5 w-5 text-amber-600 flex-shrink-0 mt-0.5" />
                <p className="text-sm text-amber-800 leading-relaxed">
                  This page provides a general summary of Irish manual handling legislation for
                  informational purposes. It does not constitute legal advice. For specific compliance
                  queries, consult the{' '}
                  <a href="https://www.hsa.ie" target="_blank" rel="noopener noreferrer" className="font-medium underline underline-offset-2 hover:text-amber-900 transition-colors">
                    Health and Safety Authority
                  </a>{' '}
                  or a qualified health and safety professional.
                </p>
              </div>
            </div>

            <h2>The Primary Legislation</h2>
            <p>
              Manual handling in Irish workplaces is primarily governed by the{' '}
              <strong>Safety, Health and Welfare at Work (General Application) Regulations 2007</strong>{' '}
              (S.I. No. 299 of 2007), specifically Part 2, Chapter 4. These regulations transpose the EU
              Manual Handling Directive (90/269/EEC) into Irish law and set out specific obligations for
              employers and employees.
            </p>
            <p>
              The overarching framework is provided by the Safety, Health and Welfare at Work Act 2005,
              which places a general duty on employers to ensure the safety, health, and welfare of all
              employees &quot;so far as is reasonably practicable.&quot;
            </p>

            <h2>Employer Obligations Under the Regulations</h2>
            <p>
              The General Application Regulations 2007 require employers to take a hierarchical approach
              to managing manual handling risks. In order of priority, employers must:
            </p>
            <ul>
              <li>
                <strong>Avoid manual handling risks</strong> — Where it is reasonably practicable to do so,
                use mechanical means (such as forklifts, hoists, conveyors, or other lifting equipment)
                to eliminate manual handling entirely.
              </li>
              <li>
                <strong>Assess risks that cannot be avoided</strong> — Where manual handling is
                unavoidable, employers must carry out a manual handling risk assessment, considering the
                task, the load, the working environment, and individual capability factors.
              </li>
              <li>
                <strong>Reduce risks to the lowest level practicable</strong> — Based on the risk
                assessment, implement controls to reduce the risk of injury. This can include mechanical
                aids, team handling, workstation redesign, job rotation, or changes to work pace.
              </li>
              <li>
                <strong>Provide information and training</strong> — Employees who are required to
                undertake manual handling activities must receive adequate information on the weight of
                the load, the centre of gravity, and relevant training in safe manual handling
                techniques.
              </li>
            </ul>

            <h2>The Training Obligation</h2>
            <p>
              The training obligation is explicit in the regulations. Employers must provide adequate and
              appropriate training to employees &quot;in relation to the correct manual handling of loads.&quot;
              The training must be appropriate to the specific work activities the employee performs.
            </p>
            <p>
              The regulations do not specify the exact format, duration, or content of training — these
              are left to employer judgement, guided by HSA published guidance notes. What is required is
              that the training be adequate and appropriate. A generic, untailored course that bears no
              relation to the actual work an employee performs is unlikely to meet this standard.
            </p>
            <p>
              Employers should retain records of all training provided, including dates, content covered,
              and individual attendance records. These records are evidence of compliance in the event of
              an HSA inspection or a personal injury claim.
            </p>

            <h2>The HSA&apos;s Role</h2>
            <p>
              The Health and Safety Authority (HSA) is the statutory body responsible for enforcing
              occupational health and safety legislation in Ireland. HSA inspectors can and do inspect
              workplaces to verify compliance with the General Application Regulations, including the
              manual handling provisions.
            </p>
            <p>
              Following an inspection, the HSA can issue improvement directions (requiring specified
              actions within a set timeframe), prohibition notices (stopping work activities that present
              a serious risk), and fixed-payment notices. Prosecutions for serious or persistent breaches
              can result in fines of up to €3 million and/or imprisonment.
            </p>
            <p>
              It is important to note that the HSA does not formally &quot;approve&quot; or &quot;accredit&quot; individual
              training providers. The legal requirement is simply that training be adequate and
              appropriate. Employers bear responsibility for ensuring the training they procure meets this
              standard.
            </p>

            <h2>Employee Obligations</h2>
            <p>
              The legislation also places obligations on employees. Under the Safety, Health and Welfare
              at Work Act 2005, employees must cooperate with employers on health and safety matters,
              attend required training, and apply safe manual handling techniques in their work. An
              employee who ignores safe handling training and sustains injury as a result may have their
              compensation claim reduced on grounds of contributory negligence.
            </p>

            <h2>Manual Handling and Employer Liability</h2>
            <p>
              Manual handling injuries are among the most common causes of workplace personal injury
              claims in Ireland. Employers who cannot demonstrate that they provided adequate training,
              conducted risk assessments, and implemented reasonable controls may face significant
              liability in the event of a claim.
            </p>
            <p>
              Training certificates, risk assessment records, and training registers are essential
              documentation in defending such claims. The three-year validity of manual handling
              certificates means these records need regular updating — a certificate that was valid
              when issued but has since expired provides limited protection.
            </p>

            <h2>Further Guidance</h2>
            <p>
              The HSA publishes detailed guidance notes on manual handling, including the &quot;Manual
              Handling Risk Assessment&quot; document and sector-specific advice for healthcare and
              construction. These are available free of charge at{' '}
              <a
                href="https://www.hsa.ie/eng/topics/manual_handling_-_work_related_upper_limb_disorders/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-green-700 hover:text-green-800 underline underline-offset-2"
              >
                hsa.ie
              </a>
              .
            </p>
          </article>

          <aside className="space-y-5">
            <div className="rounded-2xl bg-green-700 text-white p-6">
              <h2 className="font-bold text-lg mb-3">Meet Your Obligations</h2>
              <p className="text-green-100 text-sm leading-relaxed mb-4">
                Arrange HSA-aligned manual handling training for your team. On-site nationwide or at
                our Dunshaughlin facility.
              </p>
              <a
                href="https://colliertraining.ie/courses/manual-handling"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 w-full rounded-lg bg-white text-green-800 px-4 py-3 text-sm font-semibold hover:bg-green-50 transition-colors mb-2"
              >
                Book Training
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="tel:+35315314178"
                className="flex items-center justify-center gap-2 w-full rounded-lg border border-green-500 px-4 py-3 text-sm font-semibold hover:bg-white/10 transition-colors"
              >
                Call +353 1 531 4178
              </a>
            </div>

            <div className="rounded-xl border border-gray-200 bg-white p-5 text-sm">
              <h2 className="font-semibold text-gray-900 mb-3">Key Legislation</h2>
              <ul className="space-y-2 text-gray-600">
                <li>Safety, Health and Welfare at Work Act 2005</li>
                <li>S.I. No. 299 of 2007 — General Application Regulations</li>
                <li>EU Directive 90/269/EEC (transposed)</li>
              </ul>
              <a
                href="https://www.hsa.ie"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 mt-3 text-green-700 font-medium hover:text-green-800 transition-colors"
              >
                Visit hsa.ie <ArrowRight className="h-3.5 w-3.5" />
              </a>
            </div>

            <div className="rounded-xl border border-gray-200 bg-white p-5">
              <h2 className="font-semibold text-gray-900 mb-3 text-sm">Related Pages</h2>
              <ul className="space-y-2">
                {[
                  { label: 'Course Details', href: '/course' },
                  { label: 'On-Site Training', href: '/on-site-training' },
                  { label: 'FAQ', href: '/faq' },
                  { label: 'Contact & Book', href: '/contact' },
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
        <BookCta heading="Ensure Your Compliance" subtext="Adequate and appropriate manual handling training, aligned with HSA guidance. On-site across Ireland." />
      </div>
    </>
  );
}
