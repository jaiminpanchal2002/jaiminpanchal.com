import {
  SITE_URL,
  SITE_NAME,
  PERSON,
  PERSON_ID,
  WEBSITE_ID,
  KNOWS_ABOUT,
  DEFAULT_DESCRIPTION,
  PROFESSIONAL_DESCRIPTION,
} from "@/lib/site";

export const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": PERSON_ID,

  name: PERSON.name,
  givenName: PERSON.givenName,
  familyName: PERSON.familyName,

  url: SITE_URL,
  description: PROFESSIONAL_DESCRIPTION,

  jobTitle: PERSON.jobTitle,

  worksFor: {
    "@type": "Organization",
    name: PERSON.employer,
  },

  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: PERSON.alumniOf,
  },

  address: {
    "@type": "PostalAddress",
    addressLocality: PERSON.city,
    addressRegion: PERSON.region,
    addressCountry: PERSON.country,
  },

  sameAs: [...PERSON.sameAs],

  knowsAbout: [...KNOWS_ABOUT],
};

export const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": WEBSITE_ID,

  name: SITE_NAME,
  url: SITE_URL,
  description: DEFAULT_DESCRIPTION,

  inLanguage: "en-IN",

  publisher: {
    "@id": PERSON_ID,
  },
};

export const profilePageSchema = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",

  "@id": `${SITE_URL}/about#profile`,

  url: `${SITE_URL}/about`,

  name: `About ${PERSON.name}`,

  mainEntity: {
    "@id": PERSON_ID,
  },

  isPartOf: {
    "@id": WEBSITE_ID,
  },
};