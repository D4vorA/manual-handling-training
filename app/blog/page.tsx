import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, Calendar, Clock } from 'lucide-react';
import BookCta from '@/components/BookCta';
import JsonLd from '@/components/JsonLd';
import Breadcrumbs from '@/components/Breadcrumbs';
import { breadcrumbSchema } from '@/lib/schema';
import { blogPosts } from '@/content/blog';
import { defaultMetadata, SITE_URL } from '@/lib/seo';

export const metadata: Metadata = defaultMetadata({
  title: 'Manual Handling Training Blog',
  description:
    'Articles on manual handling training, HSA compliance, workplace injury prevention, and safe handling best practice for Irish employers.',
  path: '/blog',
});

export default function BlogIndexPage() {
  const schemas = [
    breadcrumbSchema([
      { name: 'Home', url: SITE_URL },
      { name: 'Blog', url: `${SITE_URL}/blog` },
    ]),
  ];

  return (
    <>
      <JsonLd data={schemas} />

      <div className="bg-gray-50 border-b border-gray-200 px-4 sm:px-6">
        <div className="mx-auto max-w-6xl">
          <Breadcrumbs items={[{ name: 'Home', href: '/' }, { name: 'Blog', href: '/blog' }]} />
        </div>
      </div>

      <section className="bg-gray-950 text-white py-14 md:py-18">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="max-w-2xl">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Manual Handling Insights</h1>
            <p className="text-gray-300 text-lg leading-relaxed">
              Practical articles on manual handling compliance, injury prevention, and training best
              practice for Irish employers and safety professionals.
            </p>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-4 sm:px-6 py-16 md:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2 space-y-6">
            {blogPosts.map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="interactive-surface block rounded-xl border border-gray-200 bg-white p-6 hover:border-green-300 hover:shadow-sm group"
              >
                <article>
                  <div className="flex items-center gap-3 mb-3">
                    <span className="rounded-full bg-green-100 text-green-700 text-xs font-semibold px-2.5 py-0.5">
                      {post.category}
                    </span>
                    <div className="flex items-center gap-3 text-xs text-gray-400">
                      <span className="flex items-center gap-1">
                        <Calendar className="h-3 w-3" />
                        {new Date(post.date).toLocaleDateString('en-IE', {
                          year: 'numeric',
                          month: 'long',
                          day: 'numeric',
                        })}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        {post.readTime}
                      </span>
                    </div>
                  </div>
                  <h2 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-green-700 transition-colors leading-snug">
                    {post.title}
                  </h2>
                  <p className="text-gray-600 text-sm leading-relaxed mb-4">{post.excerpt}</p>
                  <span className="hover-arrow inline-flex items-center gap-1.5 text-sm font-semibold text-green-700">
                    Read article <ArrowRight className="hover-arrow-icon h-4 w-4" />
                  </span>
                </article>
              </Link>
            ))}
          </div>

          <aside className="space-y-5">
            <div className="rounded-xl border border-gray-200 bg-white p-5">
              <h2 className="font-semibold text-gray-900 mb-3 text-sm">Key Resources</h2>
              <ul className="space-y-2">
                {[
                  { label: 'Course Details', href: '/course' },
                  { label: 'Legal Requirements', href: '/legal-requirements' },
                  { label: 'FAQ', href: '/faq' },
                  { label: 'On-Site Training', href: '/on-site-training' },
                  { label: 'Refresher Course', href: '/refresher' },
                ].map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="flex items-center gap-2 text-sm text-gray-600 hover:text-green-700 transition-colors"
                    >
                      <ArrowRight className="h-3.5 w-3.5 text-green-500 flex-shrink-0" />
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl bg-green-700 text-white p-5">
              <h2 className="font-semibold mb-2">Need Training?</h2>
              <p className="text-sm text-green-100 leading-relaxed mb-4">
                Arrange manual handling training for your team — on-site anywhere in Ireland.
              </p>
              <a
                href="https://colliertraining.ie/courses/manual-handling"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 w-full rounded-lg bg-white text-green-800 px-4 py-2.5 text-sm font-semibold hover:bg-green-50 transition-colors"
              >
                Book Now <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </aside>
        </div>
      </div>

      <div className="mx-auto max-w-6xl px-4 sm:px-6 pb-16">
        <BookCta
          heading="Book Manual Handling Training"
          subtext="HSA-aligned training for your team. On-site nationwide or at our Dunshaughlin facility. Contact Collier Training Solutions."
        />
      </div>
    </>
  );
}
