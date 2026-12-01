// Converts a "readTime" display string ("8 min read") into an ISO 8601
// duration (schema.org's timeRequired format, e.g. "PT8M"). Falls back to
// omitting the field entirely if the string doesn't start with a number.
function toIsoDuration(readTime?: string): string | undefined {
  const minutes = readTime?.match(/^(\d+)/)?.[1];
  return minutes ? `PT${minutes}M` : undefined;
}

export default function ArticleSchema({
  headline,
  description,
  image,
  url,
  datePublished,
  category,
  readTime,
}: {
  headline: string;
  description: string;
  image: string;
  url: string;
  datePublished?: string;
  category?: string;
  readTime?: string;
}) {
  const timeRequired = toIsoDuration(readTime);
  const schema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline,
    description,
    image: `https://brandiron.net${image}`,
    url,
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    ...(datePublished && { datePublished, dateModified: datePublished }),
    ...(category && { articleSection: category }),
    ...(timeRequired && { timeRequired }),
    inLanguage: "en-US",
    isPartOf: {
      "@type": "Blog",
      "@id": "https://brandiron.net/blog/#blog",
      name: "Brand Iron Insights",
      url: "https://brandiron.net/blog/",
    },
    author: {
      "@type": "Person",
      name: "Michael Doyle",
      url: "https://brandiron.net/about/",
    },
    publisher: {
      "@type": "Organization",
      name: "Brand Iron",
      url: "https://brandiron.net/",
      logo: {
        "@type": "ImageObject",
        url: "https://brandiron.net/images/shared/shared-logo-white.png",
      },
    },
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
