import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getProductBySlug, wheelchairs } from '@/lib/products';
import ProductJsonLd from '@/app/components/ProductJsonLd';
import ImageGallery from '@/app/components/ImageGallery';
import FloatingInquiry from '@/app/components/FloatingInquiry';
import GuideLinks from '@/app/components/GuideLinks';
import SiteLinksStrip from '@/app/components/SiteLinksStrip';

// Procurement and after-sales guides that sit around every model quotation.
// Rotated by product index so the pool is linked evenly across the series.
const BUYER_GUIDE_POOL = [
  'electric-wheelchair-certification-guide-2026-b2b',
  'electric-wheelchair-import-compliance-document-checklist',
  'electric-wheelchair-wholesale-pricing-guide',
  'electric-wheelchair-pre-shipment-inspection-quality-checklist',
  'electric-wheelchair-spare-parts-planning-guide',
  'electric-wheelchair-battery-range-buying-guide',
  'electric-wheelchair-container-loading-guide',
  'electric-wheelchair-after-sales-service-sla-guide',
  'electric-wheelchair-hs-code-import-classification-guide-b2b',
  'electric-wheelchair-warranty-after-sales-guide',
];

// Model-level topics: battery and range, folding and transport, terrain and
// ride comfort. Kept separate from the procurement pool so one page never shows
// the same guide twice.
const MODEL_GUIDE_POOL = [
  'electric-wheelchair-folding-mechanism-guide-b2b',
  'electric-wheelchair-suspension-selection-guide',
  'power-wheelchair-indoor-outdoor-selection-guide',
  'electric-wheelchair-outdoor-terrain-guide',
  'electric-wheelchair-portability-folded-size-vs-lifting-weight',
  'electric-wheelchair-hill-climbing-comparison-b2b',
  'power-wheelchair-tire-selection-b2b',
  'electric-wheelchair-transit-transportation-guide',
  'electric-wheelchair-weight-net-vs-transport-comparison-b2b',
  'electric-wheelchair-charging-time-comparison-b2b',
];

function buyerGuidesFor(slug, count = 4) {
  const index = Math.max(0, wheelchairs.findIndex((item) => item.slug === slug));
  const start = (index * 3) % BUYER_GUIDE_POOL.length;
  return Array.from({ length: count }, (_, offset) => BUYER_GUIDE_POOL[(start + offset) % BUYER_GUIDE_POOL.length]);
}

// Two model-specific guides per chair, rotated so neighbouring models do not
// repeat the same pair.
function modelGuidesFor(slug, count = 2) {
  const index = Math.max(0, wheelchairs.findIndex((item) => item.slug === slug));
  const start = (index * 3) % MODEL_GUIDE_POOL.length;
  return Array.from({ length: count }, (_, offset) => MODEL_GUIDE_POOL[(start + offset) % MODEL_GUIDE_POOL.length]);
}

// Keep SEO copy tied to the same model data as the specification table.
function productIntent(product) {
  const spec = (label) => product.specs.find((item) => item.label === label)?.value;
  const color = spec('Color Options') || spec('Color');
  const focus = color
    ? `${color} finish`
    : spec('Seat Width')
      ? 'extra-wide seating configuration'
      : spec('Back Height')
        ? (spec('Back Height').startsWith('Extra tall') ? 'tall-back seating configuration' : 'high-back seating configuration')
        : product.features.some((feature) => feature.startsWith('Upgraded memory foam'))
          ? 'upgraded comfort components'
          : spec('Net Weight') === '42 KG'
            ? '42 KG configuration'
            : product.name.endsWith('II-Plus')
              ? 'wider seating configuration'
              : 'base magnesium alloy configuration';

  // A colour variant reuses the model name, so the finish has to carry the
  // title - otherwise two product pages would publish an identical <title>.
  const titleModel = color && !product.colorInName ? `${product.name} ${color}` : product.name;

  return {
    // A colour variant drops the site-name suffix so the title stays under 60
    // characters; the base model keeps the existing templated title.
    title: color
      ? { absolute: `${titleModel} Folding Electric Wheelchair` }
      : `${titleModel} Folding Electric Wheelchair`,
    description: color
      ? `${product.name} folding electric wheelchair in ${color}. Compare power chair specs, seating and folded size, then request a wholesale or OEM/ODM quote.`
      : `${product.name} folding electric wheelchair with ${focus}. Compare power chair specs and request a wholesale or OEM/ODM quote.`,
    tagline: `Folding electric wheelchair with ${focus}`,
    overview: `${product.name} is a MiniRedone foldable electric wheelchair with ${focus}. This power wheelchair is listed at ${spec('Net Weight') || 'a net weight to be confirmed'}, with folded dimensions of ${spec('Folded Dimensions') || 'a size to be confirmed'}. Review the seating and controls for your premium mobility range; confirm the final configuration, storage space and transport arrangements before ordering.`,
  };
}

export async function generateStaticParams() {
  return wheelchairs.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) return { title: 'Product Not Found' };

  const intent = productIntent(product);

  return {
    title: intent.title,
    description: intent.description,
    openGraph: {
      title: intent.title,
      description: intent.description,
      url: `https://www.semwheelchair.com/products/${slug}`,
      type: 'website',
      images: product.images && product.images.length > 0
        ? [{ url: `https://www.semwheelchair.com${product.images[0]}`, width: 800, height: 600, alt: product.fullName }]
        : [{ url: 'https://www.semwheelchair.com/og-image.jpg', width: 1200, height: 630, alt: product.fullName }],
    },
    twitter: {
      card: 'summary_large_image',
      title: intent.title,
      description: intent.description,
      images: product.images && product.images.length > 0
        ? [`https://www.semwheelchair.com${product.images[0]}`]
        : ['https://www.semwheelchair.com/og-image.jpg'],
    },
    alternates: {
      canonical: `https://www.semwheelchair.com/products/${slug}`,
    },
  };
}

export default async function ProductDetailPage({ params }) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) notFound();

  const intent = productIntent(product);

  const specValue = (label) => product.specs.find((spec) => spec.label === label)?.value || 'Please confirm in the quotation';
  // Colour variant of an existing model: keep the model name, show the finish.
  const colorName = product.specs.find((spec) => spec.label === 'Color Options')?.value;
  const buyerFaqs = [
    {
      q: `Who is the ${product.name} electric wheelchair designed for?`,
      a: `${intent.tagline}. It is offered for distributors, importers, mobility retailers and OEM/ODM projects building a comfort-focused power chair range. Suitability for an individual user and destination requirements must be reviewed for the selected configuration.`,
    },
    {
      q: `What makes the ${product.name} different from other MiniRedone models?`,
      a: `${product.keyDifference || product.tagline}. Compare the full specification sheet with other models before selecting a range for your market.`,
    },
    {
      q: `What are the key ${product.name} specifications?`,
      a: `The listed specification includes ${specValue('Net Weight')} net weight, ${specValue('Max Load')} maximum load, ${specValue('Range')} approximate range, ${specValue('Battery')} battery, and ${specValue('Frame Material')} frame material. Confirm the final configuration before ordering.`,
    },
    {
      q: `Is ${product.name} a foldable power wheelchair or motorized wheelchair?`,
      a: `Power wheelchair and motorized wheelchair are alternative terms for this electric wheelchair. The listed ${product.name} folded dimensions are ${specValue('Folded Dimensions')} and net weight is ${specValue('Net Weight')}. Check these figures against storage space and transport arrangements; a folding design does not mean the chair is suitable for one-person lifting or airline travel.`,
    },
    {
      q: `Can I request a sample or wholesale quotation for ${product.name}?`,
      a: `Yes. Wholesale orders start at 30 units per order, and mixed models can share that total in one container. Contact MiniElephant with your target market, quantity, packaging needs, and destination; sample terms, lead time, shipping, and warranty scope are confirmed in the quotation for the selected model.`,
    },
    {
      q: `Does MiniElephant support OEM or ODM for ${product.name}?`,
      a: `OEM/ODM discussions are available for suitable projects. Branding, colors, packaging, manuals, configuration changes, MOQ, and approval requirements must be reviewed and confirmed before production.`,
    },
  ];

  return (
    <div>
      <ProductJsonLd product={product} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{
        __html: JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.semwheelchair.com/' },
            { '@type': 'ListItem', position: 2, name: 'Products', item: 'https://www.semwheelchair.com/products' },
            { '@type': 'ListItem', position: 3, name: product.name, item: `https://www.semwheelchair.com/products/${slug}` },
          ],
        }),
      }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{
        __html: JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: buyerFaqs.map((faq) => ({
            '@type': 'Question',
            name: faq.q,
            acceptedAnswer: { '@type': 'Answer', text: faq.a },
          })),
        }),
      }} />

      <div className="bg-[#f4f7f4] border-b border-[#dbe3dd]">
        <div className="px-6 sm:px-8 lg:px-16 py-4">
          <nav className="flex items-center gap-2 text-sm text-[#627067]" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-[#3ab54a] transition-colors">Home</Link>
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
            <Link href="/products" className="hover:text-[#3ab54a] transition-colors">Products</Link>
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
            <span className="text-[#152019] font-medium">{product.name}{colorName && !product.colorInName ? ` · ${colorName}` : ''}</span>
          </nav>
        </div>
      </div>

      <section className="py-12 lg:py-16 bg-[#f4f7f4]">
        <div className="px-6 sm:px-8 lg:px-16">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
            <div>
              <ImageGallery images={product.images} alt={product.fullName} />
            </div>

            <div>
              <span className="text-[#3ab54a] font-bold text-xs uppercase tracking-[0.16em]">{product.category}</span>
              <h1 className="text-2xl lg:text-3xl font-bold text-[#152019] mt-2 mb-3">{product.fullName}{colorName && !product.colorInName ? ` (${colorName})` : ''} Folding Electric Wheelchair</h1>
              <p className="text-[#152019] font-medium mb-4">{intent.tagline}</p>
              <p className="text-[#526158] leading-relaxed mb-6">{intent.overview}</p>

              {product.keyDifference && (
                <div className="border-l-2 border-[#3ab54a] bg-white p-4 mb-6">
                  <span className="text-xs font-bold text-[#3ab54a] uppercase tracking-[0.16em]">Key Difference</span>
                  <p className="text-sm text-[#344239] mt-1">{product.keyDifference}</p>
                </div>
              )}

              <Link href={`/contact?product=${encodeURIComponent(product.name + (colorName ? ` (${colorName})` : ''))}`} className="px-6 py-3 inline-flex items-center gap-2 bg-[#3ab54a] border border-[#3ab54a] text-white font-semibold text-sm hover:bg-[#2d963c] hover:border-[#2d963c] transition-colors">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                Request a Wholesale Quote
              </Link>
            </div>
          </div>

          <div className="mt-16 pt-12 border-t border-[#dbe3dd] grid lg:grid-cols-2 gap-12">
            <div>
              <div className="mb-6 flex flex-wrap items-baseline justify-between gap-3">
                <h2 className="text-xl font-bold text-[#152019]">Technical Specifications</h2>
                <Link href="/specifications" className="text-xs font-bold text-[#278a36] hover:underline">
                  Compare all models in the specification matrix →
                </Link>
              </div>
              <div className="bg-white border border-[#dbe3dd] overflow-hidden">
                <table className="w-full text-sm">
                  <tbody>
                    {product.specs.map((spec, i) => (
                      <tr key={spec.label} className={i % 2 === 0 ? 'bg-[#f4f7f4]' : 'bg-white'}>
                        <td className="py-3 px-4 font-medium text-[#344239] w-1/2">{spec.label}</td>
                        <td className="py-3 px-4 text-[#526158]">{spec.value}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div>
              <h2 className="text-xl font-bold text-[#152019] mb-6">Key Features</h2>
              <ul className="space-y-3">
                {product.features.map((feature, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <div className="w-6 h-6 border border-[#dbe3dd] bg-white flex items-center justify-center shrink-0 mt-0.5">
                      <svg className="w-3.5 h-3.5 text-[#3ab54a]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" /></svg>
                    </div>
                    <span className="text-[#526158]">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <GuideLinks
        id="buyer-guides"
        eyebrow="Buyer resources"
        title={`Before you buy the ${product.name}: compliance, inspection and service.`}
        intro={`Every ${product.name} quotation sits inside the same B2B framework: import documents, quality inspection before shipment, spare parts support and an after-sales commitment. The last two guides cover this model's own selling points — range and battery, folding, transport and ride comfort.`}
        tone="plain"
        columns={3}
        slugs={[...buyerGuidesFor(slug), ...modelGuidesFor(slug)]}
        categoryHref="/news/category/product-technology"
        categoryHrefLabel="product & technology"
      />

      <SiteLinksStrip id="commercial" eyebrow="Buying from MiniElephant" title="Compliance files, private label and wholesale supply." />

      <section className="py-12 lg:py-16 bg-white border-t border-[#dbe3dd]">
        <div className="px-6 sm:px-8 lg:px-16">
          <div className="max-w-4xl mx-auto mb-14">
            <h2 className="text-xl font-bold text-[#152019] mb-6">Buyer Questions About {product.name}</h2>
            <div className="border-t border-[#dbe3dd]">
              {buyerFaqs.map((faq) => (
                <div key={faq.q} className="border-b border-[#dbe3dd] bg-[#f4f7f4] px-5 py-5">
                  <h3 className="font-semibold text-[#152019] mb-2">{faq.q}</h3>
                  <p className="text-sm text-[#526158] leading-relaxed">{faq.a}</p>
                </div>
              ))}
            </div>
          </div>
          <h2 className="text-xl font-bold text-[#152019] mb-6">Explore Other Models</h2>
          <div className="flex flex-wrap gap-3">
            {wheelchairs.filter((p) => p.slug !== slug).map((p) => (
              <Link key={p.slug} href={`/products/${p.slug}`} className="px-4 py-2 bg-[#f4f7f4] border border-[#dbe3dd] text-sm text-[#526158] hover:border-[#3ab54a] hover:text-[#152019] transition-colors">
                {p.name}
              </Link>
            ))}
          </div>
        </div>
      </section>
      <FloatingInquiry product={product.name} />
    </div>
  );
}
