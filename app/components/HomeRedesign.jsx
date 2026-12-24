import Link from 'next/link';
import FaqJsonLd from '@/app/components/FaqJsonLd';

// Homepage FAQ: the six questions that decide a first order, marked up with
// FAQPage so an AI answer engine can lift a single question and answer.
const HOME_FAQ = [
  ['What is the MOQ for a MiniRedone electric wheelchair order?', 'The minimum order is 30 units per order, and mixed models can share that total in one container. Single-unit buyers are directed to the nearest distributor instead of ordering from the factory.'],
  ['Which certifications does MiniElephant hold?', 'A Saudi SFDA Medical Device Marketing Authorization (MDMA-2-2026-4108, issued August 2026, valid to August 2029), a CE declaration of conformity, an ISO 13485 quality management certificate and FDA facility registration and device listing information. The FDA record is a registration and a listing, not an approval or a clearance.'],
  ['How much does a MiniRedone electric wheelchair weigh?', 'Net weight ranges from 42 KG to 50 KG depending on the model. The MiniRedone-II is the lightest at 42 KG; the I, I-Plus and III families are 47 KG, the II-Plus 45 KG, the IV 43 KG and the V 50 KG. Every model carries a 150 KG rated load.'],
  ['What is the warranty on a MiniElephant electric wheelchair?', 'Five years on the frame and chassis, and three years on the controller, the 16Ah LiFePO4 battery and the dual 350W hub motors. Upholstery, tyres, tubes and brake pads are wear items supplied as spare parts rather than warranty coverage.'],
  ['Can I order a MiniRedone chair under my own brand?', 'Yes. OEM and ODM projects can change upholstery colour, frame finish, branding, manual language, packaging and the controller response profile inside the approved range. The frame geometry, the 150 KG load rating and the motor and battery rating stay fixed for compliance.'],
  ['What is the range and battery of a MiniRedone electric wheelchair?', 'Every MiniRedone model uses a 16Ah LiFePO4 battery with a 4-6 hour charge time and a declared range of about 30 KM under the stated test conditions. Real-world range is lower and depends on load, terrain, temperature and battery age.'],
];


import FloatingInquiry from './FloatingInquiry';
import GuideLinks from './GuideLinks';
import SiteLinksStrip from './SiteLinksStrip';
import NewsCategoryNav from './NewsCategoryNav';
import SolutionsLinks from './SolutionsLinks';

const models = [
  { index: '02', name: 'MiniRedone-II', href: '/products/miniredone-ii' },
  { index: '03', name: 'MiniRedone-III', href: '/products/miniredone-iii' },
  { index: 'ALL', name: 'View the full series', href: '/products' },
];

const mapUrl = 'https://www.google.com/maps?q=30.872216,120.947645&z=18&output=embed';
const mapLink = 'https://www.google.com/maps/search/?api=1&query=30.872216%2C120.947645';

export default function HomeRedesign() {
  return (
    <div className="bg-white text-[#152019]">
      <FaqJsonLd items={HOME_FAQ} />
      <header className="absolute inset-x-0 top-0 z-30 border-b border-white/25 text-white">
        <div className="flex h-[4.875rem] items-center justify-between gap-6 px-6 sm:px-8 lg:px-16">
          <Link href="/" aria-label="MiniElephant home" className="flex shrink-0 items-center">
            <img src="/logo-white.png" alt="MiniElephant" className="h-14 w-auto object-contain object-left" />
          </Link>
          <nav className="hidden items-center gap-7 text-sm font-semibold lg:flex" aria-label="Main navigation">
            <Link href="/" aria-current="page" className="border-b border-white pb-1 transition-opacity hover:opacity-70">Home</Link>
            <Link href="/products" className="transition-opacity hover:opacity-70">Products</Link>
            <Link href="/about" className="transition-opacity hover:opacity-70">Company Honors</Link>
            <Link href="/faq" className="transition-opacity hover:opacity-70">FAQ</Link>
            <Link href="/news" className="transition-opacity hover:opacity-70">News</Link>
            <Link href="/contact" className="transition-opacity hover:opacity-70">Contact</Link>
          </nav>
          <Link href="/contact" className="border border-white/75 px-4 py-2 text-xs font-bold transition-colors hover:bg-white hover:text-[#152019] sm:px-5 sm:text-sm">Get a Quote</Link>
        </div>
      </header>

      <section className="relative flex min-h-[46rem] items-end overflow-hidden bg-[#1d2b23] text-white">
        <img src="/images/factory-aerial-poster.webp" alt="MiniElephant manufacturing location in Jiaxing" fetchPriority="high" className="absolute inset-0 h-full w-full object-cover" />
        <video autoPlay muted loop playsInline preload="metadata" poster="/images/factory-aerial-poster.webp" className="absolute inset-0 h-full w-full object-cover">
          <source src="/videos/factory-aerial.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(10,23,16,0.80),rgba(10,23,16,0.49)_48%,rgba(10,23,16,0.13)),linear-gradient(0deg,rgba(9,18,13,0.52),transparent_48%)]" />
        <div className="relative z-10 w-full px-6 pb-16 pt-36 sm:px-8 lg:px-16 lg:pb-20">
          <div className="grid items-end gap-12 lg:grid-cols-[minmax(0,1.1fr)_minmax(16rem,0.9fr)] lg:gap-[8vw]">
            <div>
              <p className="text-[0.68rem] font-extrabold uppercase tracking-[0.14em] text-[#a5e7ad]">MiniElephant folding electric wheelchair manufacturer</p>
              <h1 className="mt-4 max-w-5xl text-[clamp(2.9rem,5.2vw,5.6rem)] font-extrabold leading-[0.92] tracking-[-0.07em]">Folding Electric Wheelchair Manufacturer</h1>
              <p className="mt-5 max-w-3xl text-[clamp(1.35rem,2.2vw,2.1rem)] font-extrabold leading-[1.15] tracking-[-0.05em] text-white">Comfort, engineered.</p>
              <p className="mt-6 max-w-xl text-base leading-7 text-white/85 sm:text-lg">MiniRedone folding electric wheelchairs and power chairs for distributors, importers and OEM projects that value premium comfort and considered engineering.</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link href="#models" className="bg-[#3ab54a] px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-[#278a36]">Explore the series</Link>
                <Link href="/contact" className="border border-white/75 px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-white hover:text-[#152019]">Get a Quote</Link>
              </div>
            </div>
            <aside className="border-l border-white/45 pb-1 pl-7">
              <p className="text-xs font-extrabold uppercase tracking-[0.12em] text-white">Jiaxing, Zhejiang</p>
              <p className="mt-3 max-w-xs text-sm leading-6 text-white/82">Jiaxing Small Elephant Medical Technology Co., Ltd. Developing the MiniRedone electric wheelchair series in China.</p>
              <Link href="#location" className="mt-4 inline-block border-b border-[#3ab54a] pb-1 text-sm font-bold">View company location</Link>
            </aside>
          </div>
        </div>
      </section>

      <section id="company" className="grid gap-8 border-b border-[#dbe3dd] px-6 py-20 sm:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-[9vw] lg:px-16 lg:py-28">
        <div>
          <p className="text-[0.68rem] font-extrabold uppercase tracking-[0.13em] text-[#278a36]">The company behind the product</p>
          <h2 className="mt-3 max-w-xl text-[clamp(2.35rem,4vw,4.5rem)] font-extrabold leading-[1.01] tracking-[-0.06em]">Built around the way people really move.</h2>
        </div>
        <div className="pt-2 text-[1.04rem] leading-8 text-[#657069] lg:pt-7">MiniElephant is the electric wheelchair brand of Jiaxing Small Elephant Medical Technology Co., Ltd. We focus on premium folding mobility products with a calm, comfortable experience and a precise engineering foundation. Every B2B project starts with the actual configuration, the target market and the buyer requirements.
          <div className="mt-10 grid grid-cols-2 gap-y-2 sm:grid-cols-4 border-t border-[#dbe3dd]">
            {[['2013', 'Company established in Zhejiang, China'], ['17', 'Published electric wheelchair models'], ['100+', 'Employees across production and engineering'], ['30', 'Units minimum order, mixed models allowed']].map(([value, label]) => <div key={value} className="mr-4 border-r border-[#dbe3dd] pt-4 last:mr-0 last:border-r-0"><b className="block text-xl tracking-[-0.04em] text-[#152019]">{value}</b><span className="mt-1 block text-[0.7rem] leading-5">{label}</span></div>)}
          </div>
        </div>
      </section>

      <section id="models" className="px-6 py-20 sm:px-8 lg:px-16 lg:py-28">
        <div className="mb-9 flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
          <div><p className="text-[0.68rem] font-extrabold uppercase tracking-[0.13em] text-[#278a36]">MiniRedone product platform</p><h2 className="mt-3 text-[clamp(2.35rem,4vw,4.5rem)] font-extrabold leading-[1.01] tracking-[-0.06em]">Folding power wheelchairs.<br />A considered range.</h2></div>
          <p className="max-w-sm text-sm leading-6 text-[#657069]">Compare foldable electric wheelchair models by seating, finish and folded dimensions. Each motorized wheelchair configuration can be reviewed for your B2B project.</p>
        </div>
        <div className="grid border-y border-[#dbe3dd] lg:grid-cols-[1.15fr_0.85fr]">
          <div className="min-h-[25rem] bg-[#f4f7f4] lg:min-h-[32.5rem]"><img src="/images/miniredone-i.webp" alt="MiniRedone-I folding electric wheelchair" className="h-full w-full object-cover" /></div>
          <div className="flex flex-col justify-between p-8 sm:p-12 lg:p-[clamp(2rem,4.5vw,4.4rem)]"><div><p className="text-[0.68rem] font-extrabold uppercase tracking-[0.13em] text-[#278a36]">Featured model</p><h3 className="mt-4 text-5xl font-extrabold leading-none tracking-[-0.06em]">MiniRedone-I</h3><p className="mt-5 max-w-sm text-sm leading-7 text-[#657069]">MiniRedone-I is a folding electric wheelchair with a one-piece magnesium alloy frame. Review this power chair’s listed configuration, seating options and folded dimensions for your product range.</p><div className="mt-7 grid grid-cols-2 border-t border-[#dbe3dd]">{[['Frame', 'Magnesium alloy'], ['Motors', 'Dual 350W'], ['Battery', '16Ah LiFePO₄'], ['Maximum load', '150 KG']].map(([label, value]) => <div key={label} className="border-b border-[#dbe3dd] py-3"><span className="block text-[0.63rem] uppercase tracking-[0.1em] text-[#657069]">{label}</span><b className="text-sm">{value}</b></div>)}</div></div><Link href="/products/miniredone-i" className="mt-8 inline-block self-start border border-[#152019] px-5 py-3 text-sm font-bold transition-colors hover:bg-[#152019] hover:text-white">Discuss this model</Link></div>
        </div>
        <div className="grid border-b border-[#dbe3dd] sm:grid-cols-3">{models.map((model) => <Link key={model.name} href={model.href} className="min-h-24 border-b border-[#dbe3dd] p-5 transition-colors hover:bg-[#f4f7f4] sm:border-b-0 sm:border-r sm:last:border-r-0"><span className="block text-[0.68rem] font-extrabold tracking-[0.1em] text-[#278a36]">{model.index}</span><b className="mt-2 block text-base">{model.name}</b></Link>)}</div>
      </section>

      <SolutionsLinks id="solutions" tone="muted" />

      <GuideLinks
        id="guides"
        eyebrow="Buyer resources"
        title="Before you order: certification, compliance and pricing."
        intro="Folding electric wheelchair procurement raises the same questions in every market. These six guides cover the paperwork, the standards, the cost structure, the customs classification and the inspection routine that decide whether a container arrives clean."
        tone="plain"
        slugs={[
          'electric-wheelchair-import-compliance-document-checklist',
          'electric-wheelchair-certification-guide-2026-b2b',
          'electric-wheelchair-wholesale-pricing-guide',
          'electric-wheelchair-hs-code-import-classification-guide-b2b',
          'electric-wheelchair-pre-shipment-inspection-quality-checklist',
          'electric-wheelchair-battery-range-buying-guide',
        ]}
      />

      <NewsCategoryNav showAll={false} />

      <section className="bg-[#f4f7f4] px-6 py-20 sm:px-8 lg:px-16 lg:py-28"><div className="grid gap-8 lg:grid-cols-2 lg:gap-[8vw]"><div><p className="text-[0.68rem] font-extrabold uppercase tracking-[0.13em] text-[#278a36]">Our product approach</p><h2 className="mt-3 max-w-xl text-[clamp(2.35rem,4vw,4.5rem)] font-extrabold leading-[1.01] tracking-[-0.06em]">Premium comfort is not an added feature.</h2></div><p className="pt-2 text-base leading-8 text-[#657069] lg:pt-7">Choosing a premium electric wheelchair starts with seating, drive controls and everyday interaction. For buyers comparing electric wheel chairs, we review comfort preferences alongside the actual configuration rather than making one-size-fits-all promises.</p></div><div className="mt-12 grid border-t border-[#dbe3dd] sm:grid-cols-3">{[['Comfort', 'Seating and ride experience stay central to product conversations.'], ['Engineering', 'Materials, motors and configurations are presented with clear information.'], ['Partnership', 'Wholesale, private-label and market requirements are reviewed project by project.']].map(([title, copy]) => <article key={title} className="border-b border-[#dbe3dd] py-5 sm:mr-6 sm:border-b-0 sm:border-r sm:pr-6 sm:last:mr-0 sm:last:border-r-0"><b className="text-base">{title}</b><p className="mt-2 text-sm leading-6 text-[#657069]">{copy}</p></article>)}</div></section>

      <section id="specifications-links" className="border-t border-[#dbe3dd] bg-white px-6 py-14 sm:px-8 lg:px-16 lg:py-16">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#dbe3dd] pb-5">
          <div>
            <p className="text-[0.68rem] font-extrabold uppercase tracking-[0.14em] text-[#278a36]">Specification and selection</p>
            <h2 className="mt-2 max-w-2xl text-[clamp(1.5rem,2.4vw,2.2rem)] font-extrabold leading-[1.05] tracking-[-0.05em] text-[#152019]">
              Every model, one table. Every difference, stated.
            </h2>
          </div>
          <Link href="/contact" className="text-sm font-bold text-[#278a36] hover:underline">Ask which model fits your market →</Link>
        </div>
        <div className="grid border-l border-[#dbe3dd] sm:grid-cols-3">
          {[
            ['/specifications', 'Specification matrix', 'All 17 models on one table: net weight, load, range, battery, folded and seat dimensions.'],
            ['/compare', 'Compare models', 'Adjacent models side by side, with the one difference that decides the order.'],
            ['/buying-guide', 'Buying guide', 'Five use cases, the criteria each one turns on, and eight checks before the first order.'],
          ].map(([href, label, text]) => (
            <Link key={href} href={href} className="group border-b border-r border-[#dbe3dd] px-5 py-6 transition-colors hover:bg-[#f8fbf8]">
              <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-[#278a36]">{label}</p>
              <p className="mt-3 text-sm leading-6 text-[#526158]">{text}</p>
              <span className="mt-4 inline-flex text-sm font-bold text-[#152019] group-hover:text-[#278a36]">Open page <span className="ml-2 transition-transform duration-300 group-hover:translate-x-1">→</span></span>
            </Link>
          ))}
        </div>
      </section>

      <section id="buyer-faq" className="border-t border-[#dbe3dd] bg-white px-6 py-20 sm:px-8 lg:px-16 lg:py-24">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#dbe3dd] pb-5">
          <div>
            <p className="text-[0.68rem] font-extrabold uppercase tracking-[0.14em] text-[#278a36]">Buyer questions</p>
            <h2 className="mt-2 max-w-3xl text-[clamp(1.7rem,2.6vw,2.5rem)] font-extrabold leading-[1.05] tracking-[-0.05em] text-[#152019]">
              The six questions buyers ask before the first order.
            </h2>
          </div>
          <Link href="/faq" className="text-sm font-bold text-[#278a36] hover:underline">All buyer questions →</Link>
        </div>
        <div className="mt-8 grid gap-4 lg:grid-cols-2">
          {HOME_FAQ.map(([q, a]) => (
            <details key={q} className="group border border-[#dbe3dd] bg-white">
              <summary className="flex cursor-pointer list-none items-start justify-between gap-4 px-5 py-4">
                <span className="text-sm font-bold leading-6 text-[#152019]">{q}</span>
                <span aria-hidden="true" className="mt-1 shrink-0 text-[#278a36] group-open:rotate-45">+</span>
              </summary>
              <div className="px-5 pb-5">
                <p className="text-sm leading-6 text-[#526158]">{a}</p>
              </div>
            </details>
          ))}
        </div>
      </section>

      <SiteLinksStrip
        id="commercial"
        eyebrow="Buying from MiniElephant"
        title="Compliance, private label and wholesale supply."
        note="MOQ 30 units. Single-unit buyers: contact us for your nearest distributor."
      />

      <section id="location" className="grid gap-10 px-6 py-20 sm:px-8 lg:grid-cols-[0.82fr_1.18fr] lg:gap-[7vw] lg:px-16 lg:py-28">
        <div><p className="text-[0.68rem] font-extrabold uppercase tracking-[0.13em] text-[#278a36]">Visit our location</p><h2 className="mt-3 text-[clamp(2.35rem,4vw,4.3rem)] font-extrabold leading-[1.02] tracking-[-0.06em]">Located in Jiaxing, Zhejiang.</h2><p className="mt-6 text-base leading-8 text-[#657069]">Our company is based in Jiashan County, Jiaxing City, Zhejiang Province, China. The map uses the verified company coordinates.</p><div className="mt-8 border-t border-[#dbe3dd] text-sm"><div className="border-b border-[#dbe3dd] py-3"><span className="block text-[0.65rem] font-extrabold uppercase tracking-[0.1em] text-[#278a36]">Company</span>Jiaxing Small Elephant Medical Technology Co., Ltd.</div><div className="border-b border-[#dbe3dd] py-3"><span className="block text-[0.65rem] font-extrabold uppercase tracking-[0.1em] text-[#278a36]">Address</span>No. 18 Zhenzhong East Road (振中东路), Weitang Subdistrict, Jiashan County, Jiaxing City, Zhejiang Province, China</div></div><a href={mapLink} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex border border-[#152019] px-5 py-3 text-sm font-bold transition-colors hover:bg-[#152019] hover:text-white">Open in Google Maps ↗</a></div>
        <div className="min-h-[25rem] overflow-hidden border border-[#dbe3dd] bg-[#f4f7f4] lg:min-h-[27.5rem]"><iframe title="MiniElephant company location in Jiashan" src={mapUrl} className="h-full min-h-[25rem] w-full border-0 grayscale-[.15] saturate-[.85] lg:min-h-[27.5rem]" loading="lazy" allowFullScreen /></div>
      </section>

      <section id="contact" className="grid gap-10 border-t border-[#dbe3dd] px-6 py-20 sm:px-8 lg:grid-cols-[1.08fr_0.92fr] lg:gap-[9vw] lg:px-16 lg:py-28"><div><p className="text-[0.68rem] font-extrabold uppercase tracking-[0.13em] text-[#278a36]">Start a B2B inquiry</p><h2 className="mt-3 text-[clamp(2.35rem,4vw,4.5rem)] font-extrabold leading-[1.01] tracking-[-0.06em]">Tell us the model and the market.</h2><p className="mt-6 max-w-xl text-base leading-8 text-[#657069]">Share your preferred configuration, expected quantity and destination. Our team will review the request and respond with the relevant next step for your project.</p><Link href="/contact" className="mt-8 inline-flex bg-[#3ab54a] px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-[#278a36]">Get a Quote</Link></div><aside className="self-center border border-[#dbe3dd] p-8"><h3 className="text-xl font-bold tracking-[-0.035em]">Speak with MiniElephant</h3><p className="mt-3 text-sm leading-6 text-[#657069]">For product information, distributor discussions and OEM or ODM project requirements.</p><dl className="mt-6 border-t border-[#dbe3dd] text-sm"><div className="flex justify-between gap-4 border-b border-[#dbe3dd] py-3"><dt className="text-[#657069]">Email</dt><dd className="text-right font-bold">johnson@semwheelchair.com</dd></div><div className="flex justify-between gap-4 border-b border-[#dbe3dd] py-3"><dt className="text-[#657069]">WhatsApp</dt><dd className="font-bold">+86 13819098967</dd></div><div className="flex justify-between gap-4 border-b border-[#dbe3dd] py-3"><dt className="text-[#657069]">Company</dt><dd className="text-right font-bold">Jiaxing Small Elephant</dd></div></dl></aside></section>
      <FloatingInquiry />
    </div>
  );
}
