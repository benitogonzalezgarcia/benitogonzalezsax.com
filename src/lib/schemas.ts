import type { LandingPageData } from '../data/landingPages';
import { getEnglishLocationName, type LocationEntry } from '../data/locations';
import { en } from '../i18n/lang/en';
import { es } from '../i18n/lang/es';
import { BUSINESS, OG_IMAGES, absoluteUrl } from './site';

// One canonical id for the musician so every page's founder/employee link
// resolves to the same entity instead of a per-URL duplicate.
const PERSON_ID = absoluteUrl('/#benito-gonzalez');

// One business for the whole site: city pages describe a Service it offers there,
// not a separate business with an address or coordinates in that city.
const BUSINESS_ID = absoluteUrl('/#business');

export const buildPageSchemas = (
  page: LandingPageData,
  canonical: string,
  location?: LocationEntry,
) => {
  const isEnglish = page.canonicalPath.startsWith('/en');
  const city = location
    ? isEnglish
      ? getEnglishLocationName(location)
      : location.city
    : BUSINESS.addressLocality;
  const province = location?.province ?? BUSINESS.addressRegion;
  const { hero } = isEnglish ? en : es;

  const offers = page.serviceTypes.map((serviceType) => ({
    '@type': 'Offer',
    ...(location && {
      areaServed: {
        '@type': 'City',
        name: city,
      },
    }),
    itemOffered: {
      '@type': 'Service',
      name: location
        ? `${serviceType} ${isEnglish ? 'in' : 'en'} ${city}`
        : serviceType,
      serviceType,
    },
  }));

  const businessAreaServed = [
    { '@type': 'AdministrativeArea', name: 'Península' },
    { '@type': 'AdministrativeArea', name: 'Illes Balears' },
  ];

  const areaServed = location
    ? {
        '@type': 'City',
        name: city,
        containedInPlace: {
          '@type': 'AdministrativeArea',
          name: province,
        },
      }
    : businessAreaServed;

  const person = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    '@id': PERSON_ID,
    name: BUSINESS.legalName,
    alternateName: BUSINESS.name,
    jobTitle: isEnglish ? 'Saxophonist' : 'Saxofonista',
    description: (isEnglish ? en : es).landing.bio.paragraphs.join(' '),
    url: absoluteUrl(isEnglish ? '/en' : '/'),
    email: BUSINESS.email,
    telephone: BUSINESS.phone,
    knowsLanguage: ['es', 'en', 'fr'],
    knowsAbout: page.serviceTypes,
    alumniOf: {
      '@type': 'EducationalOrganization',
      name: 'Conservatorio de Lorca',
    },
    homeLocation: {
      '@type': 'Place',
      address: {
        '@type': 'PostalAddress',
        addressLocality: BUSINESS.addressLocality,
        addressRegion: BUSINESS.addressRegion,
        addressCountry: BUSINESS.addressCountry,
      },
    },
    award: BUSINESS.award,
    sameAs: [
      BUSINESS.googleBusiness,
      BUSINESS.facebook,
      BUSINESS.instagram,
      BUSINESS.youtube,
      BUSINESS.tiktok,
      BUSINESS.bodasNet,
      BUSINESS.proboda,
    ],
  };

  const schemas = [
    {
      '@context': 'https://schema.org',
      '@type': 'ProfessionalService',
      '@id': BUSINESS_ID,
      name: BUSINESS.name,
      url: absoluteUrl('/'),
      image: absoluteUrl(OG_IMAGES.es),
      description: hero.description,
      telephone: BUSINESS.phone,
      email: BUSINESS.email,
      knowsAbout: page.serviceTypes,
      knowsLanguage: ['Spanish', 'English', 'French'],
      address: {
        '@type': 'PostalAddress',
        addressLocality: BUSINESS.addressLocality,
        addressRegion: BUSINESS.addressRegion,
        addressCountry: BUSINESS.addressCountry,
      },
      contactPoint: [
        {
          '@type': 'ContactPoint',
          contactType: 'sales',
          telephone: BUSINESS.phone,
          email: BUSINESS.email,
          availableLanguage: ['es', 'en', 'fr'],
        },
      ],
      areaServed: businessAreaServed,
      geo: {
        '@type': 'GeoCoordinates',
        latitude: BUSINESS.latitude,
        longitude: BUSINESS.longitude,
      },
      founder: { '@id': PERSON_ID },
      employee: { '@id': PERSON_ID },
      award: BUSINESS.award,
      sameAs: [
        BUSINESS.googleBusiness,
        BUSINESS.facebook,
        BUSINESS.instagram,
        BUSINESS.youtube,
        BUSINESS.tiktok,
        BUSINESS.bodasNet,
        BUSINESS.proboda,
      ],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'Service',
      '@id': `${canonical}#service`,
      name: page.heroTitle,
      description: page.description,
      url: canonical,
      serviceType: page.serviceTypes,
      provider: { '@id': BUSINESS_ID },
      areaServed,
      offers,
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: page.faqs.map((faq) => ({
        '@type': 'Question',
        name: faq.question,
        acceptedAnswer: { '@type': 'Answer', text: faq.answer },
      })),
    },
    person,
    ...(page.breadcrumb
      ? [
          {
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: page.breadcrumb.map((crumb, index) => ({
              '@type': 'ListItem',
              position: index + 1,
              name: crumb.label,
              item: absoluteUrl(crumb.href),
            })),
          },
        ]
      : []),
  ];

  return schemas;
};
