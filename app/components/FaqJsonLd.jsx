// FAQPage structured data for static pages that publish buyer Q&A.
// Kept as a plain server component so the JSON-LD lands in the SSR HTML.
export default function FaqJsonLd({ items }) {
  if (!items || items.length === 0) return null;
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map(([q, a]) => ({
      '@type': 'Question',
      name: q,
      acceptedAnswer: { '@type': 'Answer', text: a },
    })),
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />;
}
