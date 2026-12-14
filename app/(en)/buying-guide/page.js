import Link from 'next/link';
import FaqJsonLd from '@/app/components/FaqJsonLd';
import { wheelchairs } from '@/lib/products';

const TITLE = 'Folding Electric Wheelchair Buying Guide for B2B Buyers';
const DESCRIPTION =
  'How to choose a folding electric wheelchair for a distributor range: start from the use case, then weight, folded size, seating and the compliance file.';

export const metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: 'https://www.semwheelchair.com/buying-guide' },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: 'https://www.semwheelchair.com/buying-guide',
    type: 'website',
  },
};

const SCENARIOS = [
  {
    key: 'home-indoor',
    label: 'Home and indoor use',
    start: 'Start with turning space, not with weight.',
    body: 'A chair that is carried twice a year and steered every day should be chosen on manoeuvring and seating comfort. Narrow doorways, a bathroom threshold and a carpet edge decide whether a model works in a home far more than the folded size does.',
    picks: ['miniredone-ii', 'miniredone-i', 'miniredone-i-plus'],
    criteria: ['Turn radius in the actual room', 'Seat width against the user, not the market average', 'Cushion depth for long sitting sessions', 'Armrest clearance at the transfer point'],
    guide: 'power-wheelchair-indoor-outdoor-selection-guide',
    guideLabel: 'Indoor versus outdoor selection',
  },
  {
    key: 'travel',
    label: 'Travel and car transport',
    start: 'The folded size and the lifting weight are two different decisions.',
    body: 'Most buyers compare folded dimensions and stop there. The question that decides satisfaction is who lifts the heaviest single piece into the boot, and how far. A chair that folds small but splits into a 25 KG piece is a different product from one that folds larger but stays in two halves.',
    picks: ['miniredone-ii', 'miniredone-ii-plus', 'miniredone-i-plus-w'],
    criteria: ['Folded dimensions against the actual boot opening', 'Heaviest single piece during loading', 'Battery handling before a flight or a ferry', 'One-person fold time'],
    guide: 'electric-wheelchair-portability-folded-size-vs-lifting-weight',
    guideLabel: 'Folded size versus lifting weight',
  },
  {
    key: 'care',
    label: 'Care homes and facility fleets',
    start: 'Facilities buy availability, not a single chair.',
    body: 'A care home judges a supplier on how fast a chair returns to service, whether the fleet shares one spare-parts holding, and whether the cleaning procedure survives daily use. Colour and trim matter less than the service loop behind them.',
    picks: ['miniredone-i', 'miniredone-i-br', 'miniredone-iii'],
    criteria: ['Shared spare parts across the fleet', 'Cleaning and disinfection procedure', 'Serial-number tracking for warranty', 'Controller fault-code documentation'],
    guide: 'electric-wheelchair-care-home-nursing-facility-fleets',
    guideLabel: 'Care home and nursing facility fleets',
  },
  {
    key: 'comfort',
    label: 'Comfort and high-back seating',
    start: 'High-back geometry is a specification, not a marketing word.',
    body: 'A 1200 mm back height changes the centre of gravity, the folded height and the transport plan. It is the right answer for users who spend long hours seated and the wrong answer for a chair that is lifted into a hatchback every week.',
    picks: ['miniredone-iii', 'miniredone-iii-brown', 'miniredone-iii-red'],
    criteria: ['Back height in millimetres', 'Headrest adjustment range', 'Reclining backrest as an option, not an assumption', 'Folded height against the transport'],
    guide: 'electric-wheelchair-reclining-backrest-guide-b2b',
    guideLabel: 'Reclining backrests in a B2B range',
  },
  {
    key: 'wide',
    label: 'Wider seating and heavier users',
    start: 'A wider seat is a different frame, not a wider cushion.',
    body: 'When the requirement moves to a 750 mm or 900 mm seat, the frame, the folded footprint and the loading plan all change. Confirm the load rating and the seat dimensions on the same specification sheet rather than assuming the standard model scales up.',
    picks: ['miniredone-ii-plus', 'miniredone-v'],
    criteria: ['Seat width and depth in the specification table', 'Rated load on the same document', 'Folded dimensions of the wide variant', 'Container plan for the larger carton'],
    guide: 'electric-wheelchair-bariatric-high-capacity-guide-b2b',
    guideLabel: 'High-capacity and bariatric models',
  },
];

const CHECKLIST = [
  ['Use case first', 'Write down where the chair is used, who lifts it and how often. Every later decision should trace back to that paragraph.'],
  ['Weight and folded size together', 'A 42 KG chair that folds larger can be harder to handle than a 47 KG chair that folds into two halves. Compare both columns.'],
  ['Seating geometry in millimetres', 'Seat width, depth and back height as numbers. A "comfort seat" is not a specification.'],
  ['Battery chemistry and charge window', 'LiFePO₄, 16Ah, 4-6 hours on every MiniRedone model. Confirm the charger and the charging procedure for your market.'],
  ['Range claim conditions', 'Ask what the range figure was measured under. A declared figure without conditions is a marketing number.'],
  ['Compliance file for the destination', 'Which documents exist for the model and the market you are selling into, and which are order-specific.'],
  ['Spare parts before the first container', 'The parts that stop a chair outright: controller, charger, tyres. Plan the holding, not just the order.'],
  ['Warranty terms in writing', 'Frame, controller, battery and motor periods, and who handles labour in your market.'],
];

const FAQ = [
  [
    'How do I choose a folding electric wheelchair for a distributor range?',
    'Start from the use case rather than from the lightest model. A range that covers home use, travel and facility fleets with three models, one specification sheet per model and one shared spare-parts holding will outperform a range of eight models that each need their own parts. Weight, folded dimensions and seating geometry should then be compared on the same specification sheet.',
  ],
  [
    'Is a lighter electric wheelchair always better?',
    'No. Weight matters most when the chair is lifted regularly. For a user who drives it daily and lifts it twice a year, seating comfort and manoeuvring decide satisfaction, and a heavier high-back model can be the better product. Compare weight against folded size and the heaviest single piece, not on its own.',
  ],
  [
    'What folded dimensions should I look for?',
    'Match the folded dimensions against the actual boot, doorway or storage space in your market rather than against a target figure. A folded length of 850 mm and width of 675 mm is common across the MiniRedone range, with height varying from 780 mm to 1250 mm depending on the model.',
  ],
  [
    'Which documents do I need before selling into my market?',
    'The compliance file depends on the destination. CE declaration for the EU, SFDA authorization for Saudi Arabia, FDA facility registration and device listing information for the United States, plus ISO 13485 for the quality system. Confirm which documents exist for the specific model and whether the file covers the configuration you are ordering.',
  ],
  [
    'How many models should a new distributor stock?',
    'Three is a practical starting point: one lightweight model for travel, one comfort or high-back model for long-term users, and one wider model if your market needs it. Because the range shares a platform and a spare-parts holding, adding a fourth colour or finish does not multiply the parts inventory.',
  ],
];

export default function BuyingGuidePage() {
  return (
    <div className="bg-white">
      <FaqJsonLd items={FAQ} />
      <section className="border-b border-[#dbe3dd] bg-[#f4f7f4] px-6 py-14 sm:px-8 lg:px-16 lg:py-20">
        <nav className="mb-6 flex items-center gap-2 text-sm text-[#657069]" aria-label="Breadcrumb">
          <Link href="/" className="hover:text-[#278a36]">Home</Link>
          <span aria-hidden="true">/</span>
          <span className="text-[#152019]">Buying guide</span>
        </nav>
        <p className="text-[0.68rem] font-extrabold uppercase tracking-[0.14em] text-[#278a36]">Selection guide</p>
        <h1 className="mt-3 max-w-4xl text-[clamp(2.2rem,4.2vw,4rem)] font-extrabold leading-[1] tracking-[-0.06em] text-[#152019]">
          Choosing a folding electric wheelchair for a market.
        </h1>
        <p className="mt-6 max-w-3xl text-base leading-8 text-[#526158]">
          Five use cases decide most of the specification before a single model is compared. Start with the case, then compare
          weight, folded size, seating geometry and the compliance file. This page is the entry point to the detailed guides
          behind each decision.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/specifications" className="inline-flex bg-[#3ab54a] px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-[#278a36]">
            Specification matrix
          </Link>
          <Link href="/compare" className="inline-flex border border-[#152019] px-6 py-3 text-sm font-bold text-[#152019] transition-colors hover:bg-[#152019] hover:text-white">
            Compare models
          </Link>
        </div>
      </section>

      <section className="px-6 py-16 sm:px-8 lg:px-16 lg:py-20">
        <p className="text-[0.68rem] font-extrabold uppercase tracking-[0.14em] text-[#278a36]">Five entry points</p>
        <h2 className="mt-2 max-w-3xl text-[clamp(1.7rem,2.6vw,2.5rem)] font-extrabold leading-[1.05] tracking-[-0.05em] text-[#152019]">
          Find the use case, and the specification follows.
        </h2>
        <div className="mt-10 space-y-0 border-t border-[#dbe3dd]">
          {SCENARIOS.map((item, index) => (
            <article key={item.key} className="border-b border-[#dbe3dd] py-8">
              <div className="grid gap-6 lg:grid-cols-[0.42fr_0.58fr] lg:gap-[5vw]">
                <div>
                  <p className="text-[0.62rem] font-extrabold uppercase tracking-[0.14em] text-[#278a36]">
                    {String(index + 1).padStart(2, '0')} · {item.label}
                  </p>
                  <h3 className="mt-2 text-xl font-bold leading-snug tracking-[-0.03em] text-[#152019] sm:text-2xl">
                    {item.start}
                  </h3>
                  <p className="mt-3 text-sm leading-6 text-[#526158]">{item.body}</p>
                </div>
                <div>
                  <p className="text-[0.62rem] font-extrabold uppercase tracking-[0.12em] text-[#657069]">Decide on</p>
                  <ul className="mt-2 grid gap-1.5 sm:grid-cols-2">
                    {item.criteria.map((c) => (
                      <li key={c} className="flex gap-2 text-sm leading-6 text-[#526158]">
                        <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#3ab54a]" />
                        <span>{c}</span>
                      </li>
                    ))}
                  </ul>
                  <p className="mt-4 text-[0.62rem] font-extrabold uppercase tracking-[0.12em] text-[#657069]">Models to compare</p>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {item.picks.map((slug) => {
                      const product = wheelchairs.find((item2) => item2.slug === slug);
                      if (!product) return null;
                      return (
                        <Link
                          key={slug}
                          href={`/products/${slug}`}
                          className="border border-[#dbe3dd] px-3 py-1.5 text-xs font-bold text-[#152019] transition-colors hover:border-[#3ab54a] hover:text-[#278a36]"
                        >
                          {product.name}
                        </Link>
                      );
                    })}
                  </div>
                  <Link href={`/news/${item.guide}`} className="mt-4 inline-flex text-sm font-bold text-[#278a36] hover:underline">
                    Read: {item.guideLabel} ↗
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="border-t border-[#dbe3dd] bg-[#f4f7f4] px-6 py-16 sm:px-8 lg:px-16 lg:py-20">
        <p className="text-[0.68rem] font-extrabold uppercase tracking-[0.14em] text-[#278a36]">Buying checklist</p>
        <h2 className="mt-2 max-w-3xl text-[clamp(1.7rem,2.6vw,2.5rem)] font-extrabold leading-[1.05] tracking-[-0.05em] text-[#152019]">
          Eight things to settle before you place the first order.
        </h2>
        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {CHECKLIST.map(([title, body], index) => (
            <div key={title} className="border border-[#dbe3dd] bg-white p-5">
              <p className="text-[0.62rem] font-extrabold uppercase tracking-[0.12em] text-[#278a36]">{String(index + 1).padStart(2, '0')}</p>
              <h3 className="mt-2 text-base font-bold text-[#152019]">{title}</h3>
              <p className="mt-1.5 text-sm leading-6 text-[#526158]">{body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="border-t border-[#dbe3dd] px-6 py-16 sm:px-8 lg:px-16 lg:py-20">
        <p className="text-[0.68rem] font-extrabold uppercase tracking-[0.14em] text-[#278a36]">Selection questions</p>
        <h2 className="mt-2 text-[clamp(1.7rem,2.6vw,2.5rem)] font-extrabold tracking-[-0.05em] text-[#152019]">
          The questions behind a first order.
        </h2>
        <div className="mt-8 grid gap-4 lg:grid-cols-2">
          {FAQ.map(([q, a]) => (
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

      <section className="border-t border-[#dbe3dd] bg-[#152019] px-6 py-14 text-white sm:px-8 lg:px-16">
        <div className="flex flex-wrap items-center justify-between gap-6">
          <div>
            <h2 className="text-[clamp(1.5rem,2.3vw,2.1rem)] font-extrabold tracking-[-0.04em]">Send us the use case, we reply with the shortlist.</h2>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-white/70">
              Tell us where the chair is used, who lifts it and which market it sells into. We reply with two or three models
              and the specification sheet for each.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link href="/contact" className="inline-flex bg-[#3ab54a] px-6 py-3 text-sm font-bold text-white hover:bg-[#278a36]">Contact the export team</Link>
            <Link href="/wholesale" className="inline-flex border border-white/40 px-6 py-3 text-sm font-bold text-white hover:bg-white hover:text-[#152019]">Wholesale terms</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
