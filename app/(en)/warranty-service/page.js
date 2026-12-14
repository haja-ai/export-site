import Link from 'next/link';
import FaqJsonLd from '@/app/components/FaqJsonLd';

const TITLE = 'Electric Wheelchair Warranty, Spare Parts and Service Terms';
const DESCRIPTION =
  'MiniElephant electric wheelchair warranty: five years on the frame, three years on controller, battery and motors, plus spare parts and service terms.';

export const metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: 'https://www.semwheelchair.com/warranty-service' },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: 'https://www.semwheelchair.com/warranty-service',
    type: 'website',
  },
};

const COVER = [
  ['Frame and chassis', '5 years', 'The one-piece magnesium alloy die-cast frame, folding mechanism weld-free joints and the structural chassis.'],
  ['Controller', '3 years', 'The joystick controller module and its wiring harness, excluding damage from water ingress beyond the stated rating.'],
  ['Battery', '3 years', 'The 16Ah LiFePO₄ pack and its BMS, excluding capacity loss from normal cycling and use outside the stated charging procedure.'],
  ['Motors', '3 years', 'Both 350W brushless hub motors, excluding tyre wear and impact damage.'],
  ['Upholstery and consumables', 'Not covered as warranty', 'Cushions, armrest pads, tyres, tubes and brake pads are wear items supplied as spare parts.'],
  ['Shipping damage', 'Claim-based', 'Handled through the freight claim process with the pre-shipment inspection record, not the warranty.'],
];

const PROCESS = [
  ['1. Report', 'The dealer sends the model, serial number, a description of the fault and a short video or photo set. A controller fault code is more useful than a description of the symptom.'],
  ['2. Diagnose', 'We compare the report against the controller fault table and the service history for that serial number, then confirm whether the cause is a covered component, wear, or handling.'],
  ['3. Resolve', 'Covered component failures are settled with a replacement part under warranty. Out-of-warranty repairs are quoted as parts plus freight before anything ships.'],
  ['4. Record', 'The case, the part shipped and the resolution are recorded against the serial number so the next fault on that unit starts from a history rather than a blank page.'],
];

const SPARES = [
  ['Controller and joystick module', 'The part that stops a chair outright, so every new distributor should hold at least one per model family in stock.'],
  ['Battery pack and charger', 'The second most common stoppage. Chargers fail more often than packs in practice, and a charger is cheaper to stock.'],
  ['Tyres, tubes and brake pads', 'Wear items that decide whether a chair leaves the workshop the same day or waits for a shipment.'],
  ['Footrests, armrest pads and upholstery', 'Cosmetic and comfort items that generate complaints long before they generate a breakdown.'],
  ['Fuses, harnesses and switches', 'Low-cost parts that turn a two-hour diagnosis into a twenty-minute repair.'],
];

const BOUNDARIES = [
  'The warranty covers the components listed above. It does not cover labour rates in your market, which are set by the dealer.',
  'It does not cover water ingress beyond the stated IP rating, unauthorised modification, or use beyond the 150 KG rated load.',
  'A battery that has lost capacity through normal cycling is not a warranty failure unless it fails inside the stated cycle life.',
  'Consumable wear items are supplied as spare parts. They are not replaced as warranty claims.',
  'Freight damage is settled through the carrier claim, using the pre-shipment inspection record as the evidence base.',
  'We do not quote a warranty period longer than the terms above in a quotation or a tender, and we do not describe the terms as negotiable per order.',
];

const FAQ = [
  [
    'What is the warranty on a MiniElephant electric wheelchair?',
    'Five years on the frame and chassis, and three years on the controller, the 16Ah LiFePO₄ battery and the dual 350W hub motors. Upholstery, tyres, tubes and brake pads are wear items supplied as spare parts rather than warranty coverage.',
  ],
  [
    'Who handles the warranty in the destination market?',
    'The distributor handles first-line service in their market and we supply the covered component. Labour rates in the destination market are set by the distributor, not by the factory, and are not reimbursed as part of the warranty.',
  ],
  [
    'How long do spare parts stay available?',
    'Spare parts are supplied from the same platform across the MiniRedone range, which is why a single spare-parts holding covers several models. Confirm the parts list for the specific models in your range with the quotation, since a private-label order can change the configuration.',
  ],
  [
    'What do I need to send to open a warranty case?',
    'Model, serial number, the fault description or controller fault code, and a photo or short video of the fault. Cases with a fault code and a serial number are resolved faster than cases described only as "not working".',
  ],
  [
    'Is water damage covered?',
    'Not beyond the stated ingress rating for the model. If the failure came from use outside that rating, it is treated as an out-of-warranty repair and quoted as parts plus freight.',
  ],
];

export default function WarrantyServicePage() {
  return (
    <div className="bg-white">
      <FaqJsonLd items={FAQ} />
      <section className="border-b border-[#dbe3dd] bg-[#f4f7f4] px-6 py-14 sm:px-8 lg:px-16 lg:py-20">
        <nav className="mb-6 flex items-center gap-2 text-sm text-[#657069]" aria-label="Breadcrumb">
          <Link href="/" className="hover:text-[#278a36]">Home</Link>
          <span aria-hidden="true">/</span>
          <span className="text-[#152019]">Warranty and service</span>
        </nav>
        <p className="text-[0.68rem] font-extrabold uppercase tracking-[0.14em] text-[#278a36]">After-sales terms</p>
        <h1 className="mt-3 max-w-4xl text-[clamp(2.2rem,4.2vw,4rem)] font-extrabold leading-[1] tracking-[-0.06em] text-[#152019]">
          Electric wheelchair warranty, spare parts and service.
        </h1>
        <p className="mt-6 max-w-3xl text-base leading-8 text-[#526158]">
          Five years on the frame. Three years on the controller, battery and motors. Below that, the spare-parts holding a
          distributor should plan, the four-step process a fault goes through, and the things this warranty explicitly does not
          cover - stated up front rather than discovered at claim time.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/contact" className="inline-flex bg-[#3ab54a] px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-[#278a36]">
            Ask about warranty terms
          </Link>
          <Link href="/specifications" className="inline-flex border border-[#152019] px-6 py-3 text-sm font-bold text-[#152019] transition-colors hover:bg-[#152019] hover:text-white">
            Full specification matrix
          </Link>
        </div>
      </section>

      <section className="px-6 py-16 sm:px-8 lg:px-16 lg:py-20">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#dbe3dd] pb-5">
          <div>
            <p className="text-[0.68rem] font-extrabold uppercase tracking-[0.14em] text-[#278a36]">Warranty periods</p>
            <h2 className="mt-2 text-[clamp(1.7rem,2.6vw,2.5rem)] font-extrabold tracking-[-0.05em] text-[#152019]">
              What is covered, and for how long.
            </h2>
          </div>
          <p className="text-sm text-[#657069]">Terms apply to the model as supplied, unmodified.</p>
        </div>
        <div className="mt-8 overflow-x-auto">
          <table className="w-full min-w-[720px] border-collapse text-sm">
            <thead>
              <tr className="border-b-2 border-[#152019] text-left">
                <th className="py-3 pr-4 font-extrabold text-[#152019]">Component</th>
                <th className="py-3 pr-4 font-extrabold text-[#152019]">Period</th>
                <th className="py-3 font-extrabold text-[#152019]">Scope</th>
              </tr>
            </thead>
            <tbody>
              {COVER.map((row) => (
                <tr key={row[0]} className="border-b border-[#dbe3dd] align-top">
                  <td className="py-4 pr-4 font-semibold text-[#152019]">{row[0]}</td>
                  <td className="py-4 pr-4 font-bold text-[#278a36]">{row[1]}</td>
                  <td className="py-4 leading-6 text-[#526158]">{row[2]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="border-t border-[#dbe3dd] bg-[#f4f7f4] px-6 py-16 sm:px-8 lg:px-16 lg:py-20">
        <p className="text-[0.68rem] font-extrabold uppercase tracking-[0.14em] text-[#278a36]">Service process</p>
        <h2 className="mt-2 max-w-3xl text-[clamp(1.7rem,2.6vw,2.5rem)] font-extrabold leading-[1.05] tracking-[-0.05em] text-[#152019]">
          Four steps from a fault report to a closed case.
        </h2>
        <div className="mt-8 grid gap-5 md:grid-cols-2">
          {PROCESS.map(([title, body], index) => (
            <div key={title} className="border border-[#dbe3dd] bg-white p-6">
              <p className="text-[0.62rem] font-extrabold uppercase tracking-[0.14em] text-[#278a36]">Step {index + 1}</p>
              <h3 className="mt-2 text-lg font-bold tracking-[-0.03em] text-[#152019]">{title.split('. ')[1]}</h3>
              <p className="mt-2 text-sm leading-6 text-[#526158]">{body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="border-t border-[#dbe3dd] px-6 py-16 sm:px-8 lg:px-16 lg:py-20">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-[7vw]">
          <div>
            <p className="text-[0.68rem] font-extrabold uppercase tracking-[0.14em] text-[#278a36]">Spare parts</p>
            <h2 className="mt-2 text-[clamp(1.7rem,2.6vw,2.5rem)] font-extrabold leading-[1.05] tracking-[-0.05em] text-[#152019]">
              The parts that decide whether a chair leaves the workshop today.
            </h2>
            <p className="mt-5 text-sm leading-7 text-[#526158]">
              A dealer does not lose a customer over a worn tyre. It happens when a chair sits waiting for a part that could
              have been on the shelf. These are the five holdings worth planning before the first container lands.
            </p>
          </div>
          <div>
            <ul className="border-t border-[#dbe3dd] text-sm">
              {SPARES.map(([part, note]) => (
                <li key={part} className="border-b border-[#dbe3dd] py-4">
                  <p className="font-bold text-[#152019]">{part}</p>
                  <p className="mt-1 leading-6 text-[#526158]">{note}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="border-t border-[#dbe3dd] bg-[#f4f7f4] px-6 py-16 sm:px-8 lg:px-16 lg:py-20">
        <h2 className="text-[clamp(1.6rem,2.4vw,2.2rem)] font-extrabold tracking-[-0.05em] text-[#152019]">
          What this warranty does not cover
        </h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {BOUNDARIES.map((line) => (
            <p key={line} className="border-l-2 border-[#3ab54a] bg-white px-5 py-4 text-sm leading-6 text-[#526158]">
              {line}
            </p>
          ))}
        </div>
      </section>

      <section className="border-t border-[#dbe3dd] px-6 py-16 sm:px-8 lg:px-16 lg:py-20">
        <p className="text-[0.68rem] font-extrabold uppercase tracking-[0.14em] text-[#278a36]">Warranty questions</p>
        <h2 className="mt-2 text-[clamp(1.7rem,2.6vw,2.5rem)] font-extrabold tracking-[-0.05em] text-[#152019]">
          What distributors ask first.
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
              ['electric-wheelchair-after-sales-service-sla-guide', 'After-sales service SLA: what a distributor should define'],
              ['electric-wheelchair-warranty-after-sales-guide', 'Warranty and after-sales terms in a B2B agreement'],
              ['electric-wheelchair-spare-parts-planning-guide', 'Spare parts planning for a new distributor'],
              ['electric-wheelchair-dealer-service-tool-kit-workshop-b2b', 'The dealer service toolkit and workshop setup'],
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
            <h2 className="text-[clamp(1.5rem,2.3vw,2.1rem)] font-extrabold tracking-[-0.04em]">Planning the service side of a first order?</h2>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-white/70">
              Send your model mix and market. We reply with the warranty terms, the spare-parts list for those models and the
              service documents included with the shipment.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link href="/contact" className="inline-flex bg-[#3ab54a] px-6 py-3 text-sm font-bold text-white hover:bg-[#278a36]">Contact the export team</Link>
            <Link href="/certifications" className="inline-flex border border-white/40 px-6 py-3 text-sm font-bold text-white hover:bg-white hover:text-[#152019]">Certifications</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
