export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://manual-handling-training.ie';
export const SITE_NAME = 'Manual Handling Training Ireland';
export const PROVIDER_NAME = 'Collier Training Solutions';
export const PROVIDER_URL = 'https://colliertraining.ie';
export const BOOKING_URL = 'https://colliertraining.ie/courses/manual-handling';
export const PHONE = '+353 1 531 4178';
export const PHONE_HREF = 'tel:+35315314178';
export const EMAIL = 'info@colliertraining.ie';
export const EMAIL_HREF = 'mailto:info@colliertraining.ie';
export const OG_DEFAULT = '/og-default.jpg';

export function buildTitle(pageTitle: string): string {
  return `${pageTitle} | ${SITE_NAME}`;
}

export function buildCanonical(path: string): string {
  return `${SITE_URL}${path}`;
}

export function defaultMetadata(opts: {
  title: string;
  description: string;
  path: string;
  ogImage?: string;
}) {
  const canonical = buildCanonical(opts.path);
  const ogImage = opts.ogImage || `${SITE_URL}${OG_DEFAULT}`;
  const fullTitle = buildTitle(opts.title);

  return {
    title: opts.title,
    description: opts.description,
    alternates: { canonical },
    openGraph: {
      title: fullTitle,
      description: opts.description,
      url: canonical,
      siteName: SITE_NAME,
      locale: 'en_IE',
      type: 'website' as const,
      images: [{ url: ogImage, width: 1200, height: 630, alt: opts.title }],
    },
    twitter: {
      card: 'summary_large_image' as const,
      title: fullTitle,
      description: opts.description,
      images: [ogImage],
    },
  };
}
