import Link from 'next/link';
import FaqJsonLd from '@/app/components/FaqJsonLd';
import { wheelchairs } from '@/lib/products';

const TITLE = 'Compare MiniRedone Electric Wheelchair Models Side by Side';
const DESCRIPTION =
  'Compare adjacent MiniRedone electric wheelchair models on net weight, folded dimensions and seating, and see which difference changes the buying decision.';

export const metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: 'https://www.semwheelchair.com/compare' },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: 'https://www.semwheelchair.com/compare',
    type: 'website',
  },
};

const GROUPS = [
  {
    key: 'i-family',
    title: 'MiniRedone-I family',
    verdict: 'One chair in four finishes. Choose on colour, not on specification.',
    slugs: ['miniredone-i', 'miniredone-i-w', 'miniredone-i-br', 'miniredone-i-r'],
    differences: [
      ['Same', 'Frame, motor, battery, seating structure, folded dimensions and load rating.'],
      ['Different', 'Upholstery colour only. The I-W is listed at 46 KG and the base I at 47 KG; confirm the figure on the sheet for the finish you order.'],
      ['Decision', 'Pick the finish your market sells. There is no performance difference to trade off.'],
    ],
  },
  {
    key: 'i-plus-family',
    title: 'MiniRedone-I-Plus family',
    verdict: 'The I platform with upgraded comfort components. Five finishes, one specification.',
    slugs: ['miniredone-i-plus', 'miniredone-i-plus-orange', 'miniredone-i-plus-w', 'miniredone-i-plus-br', 'miniredone-i-plus-r'],
    differences: [
      ['Same', '47 KG net weight, dual 350W hub motors, 16Ah LiFePO₄, 150 KG load, 850 × 675 × 780 mm folded.'],
      ['Different', 'Upgraded memory foam cushion and a smoother controller against the base I. Then colour, within the family.'],
      ['Decision', 'Move from I to I-Plus when the user sits for long periods. Stay within the I-Plus family when only the colour changes.'],
    ],
  },
  {
    key: 'ii-family',
    title: 'MiniRedone-II and II-Plus',
    verdict: 'The lightweight answer, and the wider version of it.',
    slugs: ['miniredone-ii', 'miniredone-ii-plus'],
    differences: [
      ['Same', 'The II platform: 42 KG for the base II, dual 350W motors, 16Ah LiFePO₄, 150 KG load.'],
      ['Different', 'The II-Plus widens the seat to 750 mm and adds mass accordingly. The base II is the lightest chair in the published range.'],
      ['Decision', 'Choose the II when lifting weight decides the sale. Choose the II-Plus when the user needs the wider seat and the chair is moved rarely.'],
    ],
  },
  {
    key: 'iii-family',
    title: 'MiniRedone-III family',
    verdict: 'High-back geometry as a specification, in four finishes.',
    slugs: ['miniredone-iii', 'miniredone-iii-orange', 'miniredone-iii-red', 'miniredone-iii-brown'],
    differences: [
      ['Same', '1200 mm back height, 47 KG, dual 350W motors, 16Ah LiFePO₄, 150 KG load, 850 × 675 × 850 mm folded.'],
      ['Different', 'Colour only within the family. The high-back geometry also raises the folded height against the I and I-Plus families.'],
      ['Decision', 'Choose III when the user needs upper-body support for long sitting sessions. Check the folded height against the transport before committing.'],
    ],
  },
  {
    key: 'wide-family',
    title: 'MiniRedone-IV and V',
    verdict: 'Wider seating changes the frame, the folded footprint and the loading plan.',
    slugs: ['miniredone-iv', 'miniredone-v'],
    differences: [
      ['Same', 'The same drive and battery architecture as the rest of the range, with a wider seating platform.'],
      ['Different', 'Seat width and depth, folded footprint, net weight and the carton size that decides the container plan.'],
      ['Decision', 'Compare the seat dimensions and the folded dimensions on the same sheet. Do not assume a wide model is the standard model with a wider cushion.'],
    ],
  },
];

function specOf(product, label) {
  return product.specs.find((item) => item.label === label)?.value || '—';
}

const FAQ = [
  [
    'What is the difference between MiniRedone-I and MiniRedone-I-Plus?',
    'The I-Plus uses upgraded comfort components on the same platform: a memory foam seat cushion and a smoother joystick response. Net weight is 47 KG on both, folded dimensions are the same at 850 × 675 × 780 mm, and both use dual 350W hub motors with a 16Ah LiFePO₄ battery and a 150 KG rated load. The difference is comfort over long sitting sessions, not capability.',
  ],
  [
    'Which is lighter, MiniRedone-II or MiniRedone-III?',
    'The MiniRedone-II at 42 KG is the lightest model in the range. The MiniRedone-III is 47 KG because of the 1200 mm high-back structure. The III also folds taller at 850 mm against 945 mm on the II, so the two differ in both weight and transport footprint.',
  ],
  [
    'Do the colour variants have different specifications?',
    'No. Within a family, colour variants share the frame, motor, battery, seating structure and load rating. Where a net weight differs by one kilogram between finishes, the figure for the specific finish is what appears on that model specification sheet.',
  ],
  [
    'How many models should I compare before ordering?',
    'Two or three. Compare one lightweight model against one comfort model, and add a wide model only if your market needs it. Because the range shares a spare-parts platform, a fourth finish does not multiply the parts holding - a fourth platform does.',
  ],
];

export default function ComparePage() {
  return (
    <div className="bg-white">
      <FaqJsonLd items={FAQ} />
      <section className="border-b border-[#dbe3dd] bg-[#f4f7f4] px-6 py-14 sm:px-8 lg:px-16 lg:py-20">
        <nav className="mb-6 flex items-center gap-2 text-sm text-[#657069]" aria-label="Breadcrumb">
          <Link href="/" className="hover:text-[#278a36]">Home</Link>
          <span aria-hidden="true">/</span>
          <Link href="/products" className="hover:text-[#278a36]">Products</Link>
          <span aria-hidden="true">/</span>
          <span className="text-[#152019]">Compare</span>
        </nav>
        <p className="text-[0.68rem] font-extrabold uppercase tracking-[0.14em] text-[#278a36]">Model comparison</p>
        <h1 className="mt-3 max-w-4xl text-[clamp(2.2rem,4.2vw,4rem)] font-extrabold leading-[1] tracking-[-0.06em] text-[#152019]">
          Compare adjacent MiniRedone models.
        </h1>
        <p className="mt-6 max-w-3xl text-base leading-8 text-[#526158]">
          Most of the range differs by finish rather than by engineering. This page groups the models that are genuinely
          adjacent and states what actually changes between them, so a comparison lands on the one specification that decides
          the order instead of a table of twelve columns that all read the same.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/specifications" className="inline-flex bg-[#3ab54a] px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-[#278a36]">
            Full specification matrix
          </Link>
          <Link href="/buying-guide" className="inline-flex border border-[#152019] px-6 py-3 text-sm font-bold text-[#152019] transition-colors hover:bg-[#152019] hover:text-white">
            Buying guide
          </Link>
        </div>
      </section>

      <section className="px-6 py-16 sm:px-8 lg:px-16 lg:py-20">
        <div className="space-y-14">
          {GROUPS.map((group) => {
            const items = group.slugs.map((slug) => wheelchairs.find((p) => p.slug === slug)).filter(Boolean);
            return (
              <div key={group.key}>
                <div className="border-b border-[#dbe3dd] pb-4">
                  <h2 className="text-[clamp(1.4rem,2.2vw,2rem)] font-extrabold tracking-[-0.04em] text-[#152019]">{group.title}</h2>
                  <p className="mt-2 text-sm font-bold text-[#278a36]">{group.verdict}</p>
                </div>

                <div className="mt-6 overflow-x-auto">
                  <table className="w-full min-w-[760px] border-collapse text-sm">
                    <thead>
                      <tr className="border-b-2 border-[#152019] text-left">
                        <th className="py-3 pr-4 font-extrabold text-[#152019]">Model</th>
                        <th className="py-3 pr-4 font-extrabold text-[#152019]">Net weight</th>
                        <th className="py-3 pr-4 font-extrabold text-[#152019]">Folded dimensions</th>
                        <th className="py-3 pr-4 font-extrabold text-[#152019]">Seat dimensions</th>
                        <th className="py-3 font-extrabold text-[#152019]">Link</th>
                      </tr>
                    </thead>
                    <tbody>
                      {items.map((product) => (
                        <tr key={product.slug} className="border-b border-[#dbe3dd] align-top">
                          <td className="py-3 pr-4 font-semibold text-[#152019]">{product.name}</td>
                          <td className="py-3 pr-4 text-[#526158]">{specOf(product, 'Net Weight')}</td>
                          <td className="py-3 pr-4 text-[#526158]">{specOf(product, 'Folded Dimensions')}</td>
                          <td className="py-3 pr-4 text-[#526158]">{specOf(product, 'Seat Dimensions')}</td>
                          <td className="py-3">
                            <Link href={`/products/${product.slug}`} className="font-semibold text-[#278a36] hover:underline">Details</Link>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <div className="mt-6 grid gap-4 sm:grid-cols-3">
                  {group.differences.map(([label, body]) => (
                    <div key={label} className="border-l-2 border-[#3ab54a] bg-[#f4f7f4] px-4 py-3">
                      <p className="text-[0.6rem] font-extrabold uppercase tracking-[0.12em] text-[#657069]">{label}</p>
                      <p className="mt-1 text-sm leading-6 text-[#526158]">{body}</p>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section className="border-t border-[#dbe3dd] px-6 py-16 sm:px-8 lg:px-16 lg:py-20">
        <p className="text-[0.68rem] font-extrabold uppercase tracking-[0.14em] text-[#278a36]">Comparison questions</p>
        <h2 className="mt-2 text-[clamp(1.7rem,2.6vw,2.5rem)] font-extrabold tracking-[-0.05em] text-[#152019]">
          What buyers ask when two models look the same.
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
            <h2 className="text-[clamp(1.5rem,2.3vw,2.1rem)] font-extrabold tracking-[-0.04em]">Still deciding between two models?</h2>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-white/70">
              Send both model names and the user profile. We reply with the difference that matters for that case, not a
              brochure.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link href="/contact" className="inline-flex bg-[#3ab54a] px-6 py-3 text-sm font-bold text-white hover:bg-[#278a36]">Contact the export team</Link>
            <Link href="/oem-odm" className="inline-flex border border-white/40 px-6 py-3 text-sm font-bold text-white hover:bg-white hover:text-[#152019]">OEM / ODM</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
