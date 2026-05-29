import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { ArrowRight, Calendar, Clock } from 'lucide-react';
import BookCta from '@/components/BookCta';
import JsonLd from '@/components/JsonLd';
import Breadcrumbs from '@/components/Breadcrumbs';
import { articleSchema, breadcrumbSchema } from '@/lib/schema';
import { blogPosts, getBlogPostBySlug } from '@/content/blog';
import { defaultMetadata, SITE_URL } from '@/lib/seo';

interface PageProps {
  params: { slug: string };
}

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const post = getBlogPostBySlug(params.slug);
  if (!post) return {};
  return defaultMetadata({
    title: post.title,
    description: post.metaDescription,
    path: `/blog/${post.slug}`,
  });
}

export default function BlogPostPage({ params }: PageProps) {
  const post = getBlogPostBySlug(params.slug);
  if (!post) notFound();

  const postUrl = `${SITE_URL}/blog/${post.slug}`;
  const schemas = [
    articleSchema({
      title: post.title,
      description: post.metaDescription,
      url: postUrl,
      datePublished: post.date,
    }),
    breadcrumbSchema([
      { name: 'Home', url: SITE_URL },
      { name: 'Blog', url: `${SITE_URL}/blog` },
      { name: post.title, url: postUrl },
    ]),
  ];

  const otherPosts = blogPosts.filter((p) => p.slug !== post.slug);

  return (
    <>
      <JsonLd data={schemas} />

      <div className="bg-gray-50 border-b border-gray-200 px-4 sm:px-6">
        <div className="mx-auto max-w-6xl">
          <Breadcrumbs
            items={[
              { name: 'Home', href: '/' },
              { name: 'Blog', href: '/blog' },
              { name: post.category, href: '/blog' },
            ]}
          />
        </div>
      </div>

      <article className="mx-auto max-w-3xl px-4 sm:px-6 py-14 md:py-20">
        <div className="mb-8">
          <span className="rounded-full bg-green-100 text-green-700 text-xs font-semibold px-2.5 py-0.5">
            {post.category}
          </span>
          <div className="mt-4 flex flex-wrap items-center gap-4 text-sm text-gray-500">
            <span className="flex items-center gap-1.5">
              <Calendar className="h-4 w-4" />
              {new Date(post.date).toLocaleDateString('en-IE', {
                year: 'numeric',
                month: 'long',
                day: 'numeric',
              })}
            </span>
            <span className="flex items-center gap-1.5">
              <Clock className="h-4 w-4" />
              {post.readTime}
            </span>
          </div>
          <h1 className="mt-6 font-display text-3xl md:text-4xl font-bold text-gray-900 leading-tight">
            {post.title}
          </h1>
          <p className="mt-4 text-lg text-gray-600 leading-relaxed">{post.excerpt}</p>
        </div>

        <div className="prose-content border-t border-gray-200 pt-10">
          {post.body.map((paragraph, i) => (
            <p key={i}>{paragraph}</p>
          ))}
        </div>

        <div className="mt-12 rounded-xl border border-gray-200 bg-gray-50 p-6">
          <h2 className="font-semibold text-gray-900 mb-2">Related resources</h2>
          <ul className="space-y-2 text-sm">
            <li>
              <Link href="/legal-requirements" className="text-green-700 hover:text-green-800 font-medium">
                Manual handling legal requirements in Ireland →
              </Link>
            </li>
            <li>
              <Link href="/course" className="text-green-700 hover:text-green-800 font-medium">
                Full course details →
              </Link>
            </li>
            <li>
              <Link href="/faq" className="text-green-700 hover:text-green-800 font-medium">
                Training FAQ →
              </Link>
            </li>
          </ul>
        </div>
      </article>

      {otherPosts.length > 0 && (
        <section className="border-t border-gray-200 bg-white py-14">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <h2 className="text-xl font-bold text-gray-900 mb-6">More articles</h2>
            <div className="grid gap-4 md:grid-cols-2">
              {otherPosts.map((p) => (
                <Link
                  key={p.slug}
                  href={`/blog/${p.slug}`}
                  className="interactive-surface rounded-xl border border-gray-200 p-5 hover:border-green-300 group"
                >
                  <p className="text-xs font-semibold text-green-700 mb-2">{p.category}</p>
                  <h3 className="font-semibold text-gray-900 group-hover:text-green-700 leading-snug">
                    {p.title}
                  </h3>
                  <span className="hover-arrow mt-3 inline-flex items-center gap-1 text-sm font-semibold text-green-700">
                    Read article <ArrowRight className="hover-arrow-icon h-4 w-4" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <div className="mx-auto max-w-6xl px-4 sm:px-6 pb-16">
        <BookCta
          heading="Book Manual Handling Training"
          subtext="HSA-aligned training for your team. On-site nationwide or at our Dunshaughlin facility."
        />
      </div>
    </>
  );
}
