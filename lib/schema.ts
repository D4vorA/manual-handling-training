import { SITE_URL, PROVIDER_URL, BOOKING_URL, PHONE, EMAIL, PROVIDER_NAME, OG_DEFAULT } from './seo';

export const collierProvider = {
  '@type': 'Organization',
  name: PROVIDER_NAME,
  url: PROVIDER_URL,
  telephone: PHONE,
  email: EMAIL,
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Dunshaughlin',
    addressRegion: 'Co. Meath',
    addressCountry: 'IE',
  },
};

export function courseSchema(opts?: { name?: string; description?: string; url?: string }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Course',
    name: opts?.name || 'Manual Handling Training',
    description:
      opts?.description ||
      'HSA-compliant manual handling training course. Half-day practical and written assessment. Certificate valid 3 years. Available nationwide across Ireland and on-site at your premises.',
    url: opts?.url || `${SITE_URL}/course`,
    provider: collierProvider,
    hasCourseInstance: {
      '@type': 'CourseInstance',
      courseMode: ['onsite', 'offsite'],
      duration: 'PT4H',
      location: [
        {
          '@type': 'Place',
          name: 'Dunshaughlin, Co. Meath',
          address: {
            '@type': 'PostalAddress',
            addressLocality: 'Dunshaughlin',
            addressRegion: 'Co. Meath',
            addressCountry: 'IE',
          },
        },
        { '@type': 'VirtualLocation', name: 'On-site at your premises, nationwide Ireland' },
      ],
    },
    educationalCredentialAwarded: 'Manual Handling Certificate (valid 3 years)',
    teaches: [
      'Safe manual handling techniques',
      'Risk assessment for manual handling tasks',
      'HSA legal compliance for manual handling',
      'Correct posture and lifting methods',
    ],
    inLanguage: 'en-IE',
    offers: {
      '@type': 'Offer',
      url: BOOKING_URL,
      priceCurrency: 'EUR',
      availability: 'https://schema.org/InStock',
      validFrom: '2024-01-01',
    },
  };
}

export function organizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'Manual Handling Training Ireland',
    url: SITE_URL,
    logo: `${SITE_URL}${OG_DEFAULT}`,
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: PHONE,
      email: EMAIL,
      contactType: 'customer service',
      areaServed: 'IE',
      availableLanguage: 'English',
    },
    parentOrganization: {
      '@type': 'Organization',
      name: PROVIDER_NAME,
      url: PROVIDER_URL,
      sameAs: [PROVIDER_URL],
    },
    sameAs: [PROVIDER_URL],
    areaServed: {
      '@type': 'Country',
      name: 'Ireland',
    },
  };
}

export function breadcrumbSchema(items: { name: string; url: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

export function faqSchema(items: { question: string; answer: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };
}

export function serviceSchema(opts: {
  name: string;
  description: string;
  areaServed?: string;
  url?: string;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: opts.name,
    description: opts.description,
    provider: collierProvider,
    areaServed: opts.areaServed || 'Ireland',
    serviceType: 'Training',
    url: opts.url || BOOKING_URL,
  };
}

export function localBusinessSchema(opts: {
  name: string;
  description: string;
  city: string;
  county: string;
  pageUrl: string;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    name: opts.name,
    description: opts.description,
    url: opts.pageUrl,
    telephone: PHONE,
    email: EMAIL,
    image: `${SITE_URL}${OG_DEFAULT}`,
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Dunshaughlin',
      addressRegion: 'Co. Meath',
      addressCountry: 'IE',
    },
    areaServed: {
      '@type': 'AdministrativeArea',
      name: opts.county,
    },
    provider: collierProvider,
  };
}

export function articleSchema(opts: {
  title: string;
  description: string;
  url: string;
  datePublished: string;
  dateModified?: string;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: opts.title,
    description: opts.description,
    url: opts.url,
    datePublished: opts.datePublished,
    dateModified: opts.dateModified || opts.datePublished,
    author: {
      '@type': 'Organization',
      name: PROVIDER_NAME,
      url: PROVIDER_URL,
    },
    publisher: {
      '@type': 'Organization',
      name: 'Manual Handling Training Ireland',
      url: SITE_URL,
      logo: {
        '@type': 'ImageObject',
        url: `${SITE_URL}${OG_DEFAULT}`,
      },
    },
    inLanguage: 'en-IE',
    mainEntityOfPage: opts.url,
  };
}
