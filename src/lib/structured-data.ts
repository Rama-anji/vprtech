export function generateOrganizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'VPR Tech',
    url: 'https://vprtech.com',
    logo: 'https://vprtech.com/logo.png',
    description: 'Global IT consulting, staffing, and digital solutions company helping enterprises scale technology teams and modernize operations.',
    email: 'info@vprtech.com',
    telephone: '+1-888-470-8711',
    address: {
      '@type': 'PostalAddress',
      addressCountry: 'US',
    },
    sameAs: [],
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: '+1-888-470-8711',
      contactType: 'sales',
      availableLanguage: 'English',
    },
  }
}

export function generateServiceSchema(service: {
  name: string
  description: string
  category: string
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: service.name,
    description: service.description,
    provider: {
      '@type': 'Organization',
      name: 'VPR Tech',
      url: 'https://vprtech.com',
    },
    serviceType: service.category,
  }
}

export function generateFAQSchema(faqs: Array<{ question: string; answer: string }>) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  }
}

export function generateBreadcrumbSchema(items: Array<{ name: string; url: string }>) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  }
}

export function generateArticleSchema(article: {
  headline: string
  description: string
  datePublished: string
  dateModified?: string
  author?: string
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: article.headline,
    description: article.description,
    datePublished: article.datePublished,
    dateModified: article.dateModified || article.datePublished,
    author: article.author || {
      '@type': 'Organization',
      name: 'VPR Tech',
    },
    publisher: {
      '@type': 'Organization',
      name: 'VPR Tech',
      logo: {
        '@type': 'ImageObject',
        url: 'https://vprtech.com/logo.png',
      },
    },
  }
}

export function generateWebSiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'VPR Tech',
    url: 'https://vprtech.com',
    description: 'Premium IT consulting, staffing, cloud, AI, DevOps, and data solutions for enterprise teams.',
    potentialAction: {
      '@type': 'SearchAction',
      target: 'https://vprtech.com/search?q={search_term_string}',
      'query-input': 'required name=search_term_string',
    },
  }
}
