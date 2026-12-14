import { Fragment } from 'react';
import Link from 'next/link';
import FaqJsonLd from '@/app/components/FaqJsonLd';
import { wheelchairs } from '@/lib/products';

const TITLE = 'Electric Wheelchair Specifications: MiniRedone Model Matrix';
const DESCRIPTION =
  'Every MiniRedone model on one page: net weight, load rating, range, battery, folded dimensions and seating, with the measurement conditions stated.';

export const metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: 'https://www.semwheelchair.com/specifications' },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: 'https://www.semwheelchair.com/specifications',
    type: 'website',
  },
};

const FAMILIES = [
  { key: 'MiniRedone-I', test: (s) => s === 'miniredone-i' || /^miniredone-i-(w|br|r)$/.test(s) },
  { key: 'MiniRedone-I-Plus', test: (s) => s === 'miniredone-i-plus' || s.startsWith('miniredone-i-plus-') },
  { key: 'MiniRedone-II', test: (s) => s === 'miniredone-ii' },
  { key: 'MiniRedone-II-Plus', test: (s) => s === 'miniredone-ii-plus' },
  { key: 'MiniRedone-III', test: (s) => s === 'miniredone-iii' || s.startsWith('miniredone-iii-') },
  { key: 'MiniRedone-IV', test: (s) => s === 'miniredone-iv' },
  { key: 'MiniRedone-V', test: (s) => s === 'miniredone-v' },
];

function familyOf(slug) {
  const hit = FAMILIES.find((rule) => rule.test(slug));
  return hit ? hit.key : 'Other models';
}

function specOf(product, label) {
  return product.specs.find((item) => item.label === label)?.value || '—';
}

// Grouped the same way the catalogue page groups them, so a buyer reading one
// page can jump to the other without re-learning the order.
function grouped() {
  const order = [];
  const map = new Map();
  wheelchairs.forEach((product) => {
    const key = familyOf(product.slug);
    if (!map.has(key)) {
      map.set(key, []);
      order.push(key);
    }
    map.get(key).push(product);
  });
  return order.map((key) => ({ key, items: map.get(key) }));
}

const FACTS = [
  ['Models published', `${wheelchairs.length} product pages, ${grouped().length} model families`],
  ['Net weight range', '42 KG to 50 KG across the range'],
  ['Rated load', '150 KG on every model'],
  ['Battery', '16Ah LiFePO₄ on every model, 4-6 hour charge'],
  ['Drive', 'Dual 350W brushless hub motors, 2 × 350W'],
  ['Top speed', '≤6 KM/H'],
  ['Rated range', '≈30 KM under the test conditions stated below'],
  ['Frame', 'One-piece magnesium alloy die-cast'],
];

const MEASUREMENT = [
  [
    'Net weight',
    'The complete chair as shipped, including battery, without packaging.',
    'It is not the weight of the heaviest single piece during transport. Ask for the transport breakdown before planning a lift.',
  ],
  [
    'Rated range (≈30 KM)',
    'A declared figure for the stated configuration under test conditions: flat surface, moderate temperature, near-rated load, new battery.',
    'It is not a guarantee for a hilly route, a cold market or an ageing battery. Expect a lower real-world figure and plan dealer claims accordingly.',
  ],
  [
    'Load rating (150 KG)',
    'The maximum rated user and payload mass for the model as tested.',
    'It is not a safety margin on top of the rating. Do not describe it as "tested to 150 KG plus headroom" without a report that says so.',
  ],
  [
    'Folded dimensions',
    'Length × width × height of the folded chair as measured for the listed configuration.',
    'They are not the carton dimensions. Packing adds material and the container plan uses carton volume, not folded volume.',
  ],
  [
    'Charging time (4-6 hours)',
    'The charge window from a depleted pack with the supplied charger.',
    'It is not a fast-charge claim. Fast charging is a different charger and a different specification.',
  ],
];

const FAQ = [
  [
    'What are the specifications of a MiniRedone electric wheelchair?',
    'Every MiniRedone model is built on a one-piece magnesium alloy die-cast frame with dual 350W brushless hub motors, a 16Ah LiFePO₄ battery, a 150 KG rated load, a declared range of about 30 KM and a top speed of 6 KM/H or less. Net weight ranges from 42 KG to 50 KG depending on the model, and folded dimensions differ by model — the table above lists every model individually.',
  ],
  [
    'Which MiniRedone model is the lightest?',
    'The MiniRedone-II is the lightest model in the published range at 42 KG net weight. The I and III families sit at 47 KG, and the wider II-Plus and V models are heavier. Weight should be read together with folded dimensions, because a lighter chair that folds larger can be harder to transport.',
  ],
  [
    'Do all MiniRedone models use the same battery?',
    'Yes. Every published model uses a 16Ah LiFePO₄ battery with a 4-6 hour charge time. The battery is built into the chair and is not intended to be removed by the user for everyday handling; battery transport documentation is a separate subject covered in the shipping guides.',
  ],
  [
    'Is the 30 KM range guaranteed?',
    'No. It is a declared figure measured under stated test conditions. Real-world range depends on rider weight, terrain, temperature, tyre pressure and battery age, and is typically lower. Dealers should publish the test conditions alongside the figure rather than an unqualified number.',
  ],
  [
    'Where can I get the full specification sheet for a model?',
    'Each product page carries the model specification table, and this page consolidates them. A signed specification sheet for a specific configuration, including the finish and any private-label changes, is issued with the quotation.',
  ],
];

export default function SpecificationsPage() {
  const groups = grouped();
  return (
    <div className="bg-white">
      <FaqJsonLd items={FAQ} />
      <section className="border-b border-[#dbe3dd] bg-[#f4f7f4] px-6 py-14 sm:px-8 lg:px-16 lg:py-20">
        <nav className="mb-6 flex items-center gap-2 text-sm text-[#657069]" aria-label="Breadcrumb">
          <Link href="/" className="hover:text-[#278a36]">Home</Link>
          <span aria-hidden="true">/</span>
          <Link href="/products" className="hover:text-[#278a36]">Products</Link>
          <span aria-hidden="true">/</span>
          <span className="text-[#152019]">Specifications</span>
        </nav>
        <p className="text-[0.68rem] font-extrabold uppercase tracking-[0.14em] text-[#278a36]">Specification matrix</p>
        <h1 className="mt-3 max-w-4xl text-[clamp(2.2rem,4.2vw,4rem)] font-extrabold leading-[1] tracking-[-0.06em] text-[#152019]">
          Electric wheelchair specifications, model by model.
        </h1>
        <p className="mt-6 max-w-3xl text-base leading-8 text-[#526158]">
          Every MiniRedone model in one table: net weight, rated load, declared range, battery, motor, folded dimensions and
          seating. Below the table each figure is defined, including what it does not tell you, so a specification can be
          quoted to a customer or a tender without overstating it.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/contact" className="inline-flex bg-[#3ab54a] px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-[#278a36]">
            Request a model specification sheet
          </Link>
          <Link href="/compare" className="inline-flex border border-[#152019] px-6 py-3 text-sm font-bold text-[#152019] transition-colors hover:bg-[#152019] hover:text-white">
            Compare models
          </Link>
        </div>
      </section>

      <section className="border-b border-[#dbe3dd] bg-white px-6 py-10 sm:px-8 lg:px-16">
        <div className="grid gap-x-8 gap-y-4 sm:grid-cols-2 lg:grid-cols-4">
          {FACTS.map(([label, value]) => (
            <div key={label} className="border-l-2 border-[#3ab54a] pl-4">
              <p className="text-[0.62rem] font-extrabold uppercase tracking-[0.12em] text-[#657069]">{label}</p>
              <p className="mt-1 text-sm font-bold leading-6 text-[#152019]">{value}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="px-6 py-16 sm:px-8 lg:px-16 lg:py-20">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#dbe3dd] pb-5">
          <div>
            <p className="text-[0.68rem] font-extrabold uppercase tracking-[0.14em] text-[#278a36]">Full matrix</p>
            <h2 className="mt-2 text-[clamp(1.7rem,2.6vw,2.5rem)] font-extrabold tracking-[-0.05em] text-[#152019]">
              All published models, same columns.
            </h2>
          </div>
          <p className="text-sm text-[#657069]">Scroll horizontally on a narrow screen.</p>
        </div>

        <div className="mt-8 overflow-x-auto">
          <table className="w-full min-w-[1000px] border-collapse text-sm">
            <thead>
              <tr className="border-b-2 border-[#152019] text-left">
                <th className="py-3 pr-4 font-extrabold text-[#152019]">Model</th>
                <th className="py-3 pr-4 font-extrabold text-[#152019]">Net weight</th>
                <th className="py-3 pr-4 font-extrabold text-[#152019]">Rated load</th>
                <th className="py-3 pr-4 font-extrabold text-[#152019]">Declared range</th>
                <th className="py-3 pr-4 font-extrabold text-[#152019]">Battery</th>
                <th className="py-3 pr-4 font-extrabold text-[#152019]">Folded dimensions</th>
                <th className="py-3 pr-4 font-extrabold text-[#152019]">Seat dimensions</th>
                <th className="py-3 font-extrabold text-[#152019]">Link</th>
              </tr>
            </thead>
            <tbody>
              {groups.map((group) => (
                <Fragment key={group.key}>
                  <tr className="bg-[#f4f7f4]">
                    <td colSpan={8} className="py-2.5 pr-4 text-[0.62rem] font-extrabold uppercase tracking-[0.14em] text-[#278a36]">
                      {group.key} · {group.items.length} {group.items.length > 1 ? 'finishes' : 'model'}
                    </td>
                  </tr>
                  {group.items.map((product) => (
                    <tr key={product.slug} className="border-b border-[#dbe3dd] align-top">
                      <td className="py-3 pr-4 font-semibold text-[#152019]">{product.name}</td>
                      <td className="py-3 pr-4 text-[#526158]">{specOf(product, 'Net Weight')}</td>
                      <td className="py-3 pr-4 text-[#526158]">{specOf(product, 'Max Load')}</td>
                      <td className="py-3 pr-4 text-[#526158]">{specOf(product, 'Range')}</td>
                      <td className="py-3 pr-4 text-[#526158]">{specOf(product, 'Battery')}</td>
                      <td className="py-3 pr-4 text-[#526158]">{specOf(product, 'Folded Dimensions')}</td>
                      <td className="py-3 pr-4 text-[#526158]">{specOf(product, 'Seat Dimensions')}</td>
                      <td className="py-3">
                        <Link href={`/products/${product.slug}`} className="font-semibold text-[#278a36] hover:underline">
                          Details
                        </Link>
                      </td>
                    </tr>
                  ))}
                </Fragment>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="border-t border-[#dbe3dd] bg-[#f4f7f4] px-6 py-16 sm:px-8 lg:px-16 lg:py-20">
        <p className="text-[0.68rem] font-extrabold uppercase tracking-[0.14em] text-[#278a36]">Measurement conditions</p>
        <h2 className="mt-2 max-w-3xl text-[clamp(1.7rem,2.6vw,2.5rem)] font-extrabold leading-[1.05] tracking-[-0.05em] text-[#152019]">
          What each figure means, and what it does not.
        </h2>
        <div className="mt-8 overflow-x-auto">
          <table className="w-full min-w-[720px] border-collapse text-sm">
            <thead>
              <tr className="border-b-2 border-[#152019] text-left">
                <th className="py-3 pr-4 font-extrabold text-[#152019]">Figure</th>
                <th className="py-3 pr-4 font-extrabold text-[#152019]">What it describes</th>
                <th className="py-3 font-extrabold text-[#152019]">What it does not tell you</th>
              </tr>
            </thead>
            <tbody>
              {MEASUREMENT.map((row) => (
                <tr key={row[0]} className="border-b border-[#dbe3dd] align-top">
                  <td className="py-4 pr-4 font-semibold text-[#152019]">{row[0]}</td>
                  <td className="py-4 pr-4 leading-6 text-[#526158]">{row[1]}</td>
                  <td className="py-4 leading-6 text-[#526158]">{row[2]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="border-t border-[#dbe3dd] px-6 py-16 sm:px-8 lg:px-16 lg:py-20">
        <p className="text-[0.68rem] font-extrabold uppercase tracking-[0.14em] text-[#278a36]">Specification questions</p>
        <h2 className="mt-2 text-[clamp(1.7rem,2.6vw,2.5rem)] font-extrabold tracking-[-0.05em] text-[#152019]">
          The five questions buyers ask about these numbers.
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
        <div className="mt-10 border-t border-[#dbe3dd] pt-6">
          <p className="text-sm font-bold text-[#152019]">Related reading</p>
          <ul className="mt-3 space-y-2 text-sm">
            {[
              ['electric-wheelchair-battery-range-buying-guide', 'How battery range claims are produced and tested'],
              ['electric-wheelchair-portability-folded-size-vs-lifting-weight', 'Folded size versus lifting weight when choosing a model'],
              ['electric-wheelchair-hill-climbing-comparison-b2b', 'Hill climbing figures across the range'],
              ['electric-wheelchair-weight-net-vs-transport-comparison-b2b', 'Net weight compared with transport weight'],
            ].map(([slug, label]) => (
              <li key={slug}>
                <Link href={`/news/${slug}`} className="font-semibold text-[#278a36] hover:underline">{label}</Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="border-t border-[#dbe3dd] bg-[#152019] px-6 py-14 text-white sm:px-8 lg:px-16">
        <div className="flex flex-wrap items-center justify-between gap-6">
          <div>
            <h2 className="text-[clamp(1.5rem,2.3vw,2.1rem)] font-extrabold tracking-[-0.04em]">Need a signed specification sheet?</h2>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-white/70">
              Send the model, quantity and destination market. We reply with the specification sheet for that configuration,
              including the finish and any private-label changes.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link href="/contact" className="inline-flex bg-[#3ab54a] px-6 py-3 text-sm font-bold text-white hover:bg-[#278a36]">Contact the export team</Link>
            <Link href="/warranty-service" className="inline-flex border border-white/40 px-6 py-3 text-sm font-bold text-white hover:bg-white hover:text-[#152019]">Warranty and service</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
