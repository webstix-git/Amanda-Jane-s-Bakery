import { canonicalUrl } from "@/lib/seo";
import { site } from "@/lib/site";

export const bakeryId = `${site.url}/#bakery`;
export const websiteId = `${site.url}/#website`;

type JsonLd = Record<string, unknown>;

export function bakerySchema(): JsonLd {
  return {
    "@type": ["Bakery", "LocalBusiness"],
    "@id": bakeryId,
    name: site.name,
    legalName: site.name,
    slogan: site.tagline,
    description:
      "Appointment-only bakery in St. Joseph, Michigan specializing in hand-decorated sugar cookies and custom cakes. Serving Berrien County weddings, celebrations, and corporate orders.",
    url: `${site.url}/`,
    image: [
      `${site.url}/images/wedding-cake.jpg`,
      `${site.url}/images/wedding-cookies.jpg`,
      `${site.url}/images/logo-alpha.png`,
    ],
    logo: `${site.url}/images/logo-alpha.png`,
    telephone: site.phoneDisplay,
    email: site.email,
    priceRange: "$$",
    currenciesAccepted: "USD",
    hasMenu: canonicalUrl("/menu"),
    address: {
      "@type": "PostalAddress",
      streetAddress: site.address.street,
      addressLocality: site.address.city,
      addressRegion: site.address.state,
      postalCode: site.address.zip,
      addressCountry: "US",
    },
    areaServed: {
      "@type": "AdministrativeArea",
      name: site.address.region,
    },
    hasMap: site.address.mapUrl,
    contactPoint: {
      "@type": "ContactPoint",
      telephone: site.phoneDisplay,
      email: site.email,
      contactType: "customer service",
      areaServed: "US",
      availableLanguage: "English",
    },
    sameAs: [site.facebook, site.instagram],
  };
}

export function websiteSchema(): JsonLd {
  return {
    "@type": "WebSite",
    "@id": websiteId,
    url: `${site.url}/`,
    name: site.name,
    description:
      "Custom sugar cookies, cakes, and catering from Amanda Jane's Bakery in St. Joseph, Michigan.",
    inLanguage: "en-US",
    publisher: { "@id": bakeryId },
  };
}

export function siteGraph(): JsonLd {
  return {
    "@context": "https://schema.org",
    "@graph": [bakerySchema(), websiteSchema()],
  };
}

export function breadcrumbSchema(path: string, crumb: string): JsonLd {
  const url = canonicalUrl(path);
  return {
    "@type": "BreadcrumbList",
    "@id": `${url}#breadcrumb`,
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: `${site.url}/`,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: crumb,
        item: url,
      },
    ],
  };
}

type WebPageOptions = {
  path: string;
  title: string;
  description: string;
  crumb?: string;
  type?: string | string[];
  extra?: JsonLd[];
  mainEntity?: JsonLd | JsonLd[];
};

export function webPageGraph({
  path,
  title,
  description,
  crumb,
  type = "WebPage",
  extra = [],
  mainEntity,
}: WebPageOptions): JsonLd {
  const url = canonicalUrl(path);
  const webpage: JsonLd = {
    "@type": type,
    "@id": `${url}#webpage`,
    url,
    name: title,
    description,
    inLanguage: "en-US",
    isPartOf: { "@id": websiteId },
    about: { "@id": bakeryId },
    publisher: { "@id": bakeryId },
  };

  if (crumb) webpage.breadcrumb = { "@id": `${url}#breadcrumb` };
  if (mainEntity) webpage.mainEntity = mainEntity;

  const graph = [
    webpage,
    crumb ? breadcrumbSchema(path, crumb) : null,
    ...extra,
  ].filter(Boolean);

  return {
    "@context": "https://schema.org",
    "@graph": graph,
  };
}

export function faqPageGraph(
  faqs: { q: string; a: string }[],
  options: Omit<WebPageOptions, "type" | "extra" | "mainEntity">,
): JsonLd {
  return webPageGraph({
    ...options,
    type: "FAQPage",
    mainEntity: faqs.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.a,
      },
    })),
  });
}
