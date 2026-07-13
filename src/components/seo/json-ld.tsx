import { siteConfig, skillGroups } from "@/constants/site";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

/** Person schema for rich results. Injected once in the document body. */
export function JsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: siteConfig.name,
    jobTitle: siteConfig.role,
    description: siteConfig.summary,
    url: siteUrl,
    email: `mailto:${siteConfig.email}`,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Lahore",
      addressCountry: "PK",
    },
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: "Superior University",
    },
    knowsAbout: skillGroups.flatMap((group) => group.items),
    sameAs: [siteConfig.socials.github, siteConfig.socials.linkedin],
  };

  return (
    <script
      type="application/ld+json"
      // JSON is serialized by us, so this is safe.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
