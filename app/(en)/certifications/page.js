import Link from 'next/link';
import { wheelchairs } from '@/lib/products';
import FaqJsonLd from '@/app/components/FaqJsonLd';

const TITLE = 'Electric Wheelchair Certifications and Compliance Files';
const DESCRIPTION =
  'Review the MiniElephant electric wheelchair credential archive: Saudi SFDA authorization MDMA-2-2026-4108, CE declaration, ISO 13485 and FDA listing records.';

export const metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: 'https://www.semwheelchair.com/certifications' },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: 'https://www.semwheelchair.com/certifications',
    type: 'website',
  },
};

const HELD = [
  {
    region: 'Saudi Arabia',
    name: 'SFDA Medical Device Marketing Authorization',
    ref: 'MDMA-2-2026-4108',
    detail: 'Issued 25 August 2026 · valid to 25 August 2029 · medical device marketing authorization for the electric wheelchair product family.',
    href: '/certificates/MDMA-2-2026-4108.pdf',
    preview: '/certificates/MDMA-2-2026-4108-preview.webp',
    action: 'Open the authorization PDF',
  },
  {
    region: 'European Union',
    name: 'CE Declaration of Conformity',
    ref: 'Document on file',
    detail: 'Declaration of conformity issued for the model range stated on the document. Scope and the standards cited are shown on the file itself.',
    href: '/images/cert-ce.webp',
    preview: '/images/cert-ce.webp',
    action: 'View the declaration',
  },
  {
    region: 'Quality management',
    name: 'ISO 13485 certificate',
    ref: 'Certificate and scope on file',
    detail: 'Quality management system certificate for medical device manufacture, two pages including the certified scope.',
    href: '/images/cert-iso13485-1.webp',
    preview: '/images/cert-iso13485-1.webp',
    action: 'View the certificate',
  },
  {
    region: 'United States',
    name: 'FDA facility registration and device listing information',
    ref: 'Registration and listing record',
    detail: 'Facility registration and device listing information only. This is not an FDA approval, clearance or endorsement, and we do not describe it as one.',
    href: '/images/cert-fda.webp',
    preview: '/images/cert-fda.webp',
    action: 'View the registration record',
  },
];

const MEANING = [
  ['SFDA marketing authorization', 'Market access for the covered device family in Saudi Arabia, for the period printed on the document.', 'Authorization for any other country, or for models outside the stated scope.'],
  ['CE declaration of conformity', 'The manufacturer’s declaration that the listed models meet the cited EU requirements, signed by the manufacturer.', 'A notified body certificate unless the document itself is one, or coverage of accessories added after issue.'],
  ['ISO 13485 certificate', 'An audited quality management system covering the certified scope of manufacture.', 'A product approval. It says nothing about the performance of a specific unit.'],
  ['FDA registration and listing', 'That a facility and device listing exist in the FDA database.', 'FDA approval, clearance, or permission to market. It is not a 510(k) clearance.'],
];

const STANDARDS = [
  ['ISO 7176-1', 'Static stability', 'How far the chair can tilt on a test platform before it tips, measured in the least stable direction with the rated load.'],
  ['ISO 7176-2', 'Dynamic stability on a slope', 'Behaviour while driving up, down and across a slope, including braking on the incline.'],
  ['ISO 7176-3', 'Brake effectiveness', 'Stopping performance of the brake system on a specified test surface, including parking-brake holding.'],
  ['ISO 7176-4', 'Theoretical range', 'Energy consumption measured on a test track, converted into a theoretical distance. This is the standard behind a declared range figure.'],
  ['ISO 7176-5', 'Dimensions and mass', 'How folded dimensions, seat dimensions and mass are measured. It is why two suppliers can quote different folded lengths for the same chair: the measuring conditions differ.'],
  ['ISO 7176-6', 'Speed, acceleration, deceleration', 'Maximum speed and the acceleration and braking profiles at the rated load.'],
  ['ISO 7176-8', 'Static, impact and fatigue strength', 'Structural testing of the frame and its joints, including repeated loading cycles rather than a single overload test.'],
  ['ISO 7176-10', 'Obstacle climbing', 'Climbing performance over a defined step and kerb, which is a different measurement from an incline rating.'],
  ['ISO 7176-14', 'Power and control systems', 'Electrical safety of the drive and control system, including fault behaviour.'],
  ['ISO 7176-21', 'Electromagnetic compatibility', 'Immunity to interference and emissions, which decides whether a chair behaves predictably near other electrical equipment.'],
];

const REGULATORY = [
  {
    region: 'European Union',
    framework: 'MDR 2017/745',
    body: 'Electric wheelchairs sit at the lower end of the medical device classification under the MDR. A CE declaration of conformity is the manufacturer\'s own declaration against the cited requirements and is signed by the manufacturer. Unless the document itself is a notified body certificate, it is not one.',
    ask: 'Ask for the declaration and the standards it cites, not the word "CE".',
  },
  {
    region: 'United States',
    framework: 'FDA registration and device listing',
    body: 'Powered wheelchairs fall under product code ITI and are generally Class II devices. Facility registration and device listing place the establishment and the device in the FDA database. They are not a 510(k) clearance and not an approval to market.',
    ask: 'Distinguish registration from clearance in writing before a tender.',
  },
  {
    region: 'Saudi Arabia',
    framework: 'SFDA MDMA',
    body: 'A Medical Device Marketing Authorization is issued for a defined device family and a defined validity period. Market access under it is limited to the scope printed on the authorization.',
    ask: 'Check the device family and the expiry date against the models you intend to import.',
  },
  {
    region: 'Quality system',
    framework: 'ISO 13485',
    body: 'The certificate covers a quality management system for medical device manufacture within an audited scope. It says nothing about the performance of an individual unit.',
    ask: 'Read the certified scope page, not only the certificate front sheet.',
  },
];

const STANDARDS_FAQ = [
  [
    'What is ISO 7176 and why does it matter to an electric wheelchair buyer?',
    'ISO 7176 is the test standard series for wheelchairs. It defines how stability, braking, range, dimensions, strength, obstacle climbing, electrical safety and electromagnetic compatibility are measured. It matters because it is what makes two suppliers\' figures comparable: a range claim without the test condition behind it is not a specification. When a distributor asks for a test report, ISO 7176 parts are what the report cites.',
  ],
  [
    'Is a CE declaration the same as a CE certificate?',
    'No. A declaration of conformity is the manufacturer\'s own statement that the listed models meet the cited requirements, signed by the manufacturer. A certificate is issued by a notified body. For lower-risk device classes the declaration is the normal route, and a buyer should read which standards it cites rather than treating the letters CE as proof of testing.',
  ],
  [
    'Does FDA registration mean a wheelchair is FDA approved?',
    'No. Facility registration and device listing place the establishment and the device in the FDA database. They are not an approval, not a clearance, and not an endorsement. A 510(k) clearance is a separate submission with its own decision document, and it is not the same record as a registration.',
  ],
  [
    'Which documents should I request for a tender?',
    'The declaration or authorization that covers the model and the destination market, the ISO 13485 certificate with its certified scope page, and the test reports for the standards your tender names. Ask for the report, not a summary of it: the summary usually omits the test conditions that decide whether the figure applies to your configuration.',
  ],
];

// Model coverage list: the 17 published electric wheelchair models that sit inside
// the MiniRedone platform described in the declarations above.
const COVERED = wheelchairs.map((p) => ({ slug: p.slug, name: p.name, color: p.specs.find((s) => s.label === 'Color Options')?.value }));

export default function CertificationsPage() {
  return (
    <div className="bg-white">
      <FaqJsonLd items={STANDARDS_FAQ} />
      <section className="border-b border-[#dbe3dd] bg-[#f4f7f4] px-6 py-14 sm:px-8 lg:px-16 lg:py-20">
        <nav className="mb-6 flex items-center gap-2 text-sm text-[#657069]" aria-label="Breadcrumb">
          <Link href="/" className="hover:text-[#278a36]">Home</Link>
          <span aria-hidden="true">/</span>
          <span className="text-[#152019]">Certifications</span>
        </nav>
        <p className="text-[0.68rem] font-extrabold uppercase tracking-[0.14em] text-[#278a36]">Credentials archive</p>
        <h1 className="mt-3 max-w-4xl text-[clamp(2.2rem,4.2vw,4rem)] font-extrabold leading-[1] tracking-[-0.06em] text-[#152019]">
          Electric wheelchair certifications and compliance files.
        </h1>
        <p className="mt-6 max-w-3xl text-base leading-8 text-[#526158]">
          Four documents are published here because they exist and can be opened: a Saudi SFDA marketing authorization, a CE
          declaration of conformity, an ISO 13485 certificate and an FDA facility registration and device listing record. Below
          them is the list of files we can supply for a specific order, and an explicit statement of what each document does
          not establish.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/contact" className="inline-flex bg-[#3ab54a] px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-[#278a36]">
            Request a document package
          </Link>
          <Link href="/news/category/compliance-certification" className="inline-flex border border-[#152019] px-6 py-3 text-sm font-bold text-[#152019] transition-colors hover:bg-[#152019] hover:text-white">
            Compliance guides
          </Link>
        </div>
      </section>

      <section className="px-6 py-16 sm:px-8 lg:px-16 lg:py-20">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#dbe3dd] pb-5">
          <div>
            <p className="text-[0.68rem] font-extrabold uppercase tracking-[0.14em] text-[#278a36]">Documents we hold</p>
            <h2 className="mt-2 text-[clamp(1.7rem,2.6vw,2.5rem)] font-extrabold tracking-[-0.05em] text-[#152019]">
              Published files, open for review.
            </h2>
          </div>
          <p className="text-sm text-[#657069]">No document on this page is a placeholder.</p>
        </div>

        <div className="grid border-l border-[#dbe3dd] md:grid-cols-2">
          {HELD.map((doc) => (
            <article key={doc.name} className="border-b border-r border-[#dbe3dd] p-5 sm:p-7">
              <p className="text-[0.65rem] font-extrabold uppercase tracking-[0.14em] text-[#278a36]">{doc.region}</p>
              <h3 className="mt-2 text-xl font-bold leading-snug tracking-[-0.03em] text-[#152019]">{doc.name}</h3>
              <p className="mt-1 text-xs font-bold uppercase tracking-[0.08em] text-[#657069]">{doc.ref}</p>
              <div className="mt-4 flex h-56 items-center justify-center border border-[#e5ebe6] bg-[#fbfcfb] p-3">
                <img src={doc.preview} alt={`${doc.name} document preview`} loading="lazy" className="h-full w-full object-contain" />
              </div>
              <p className="mt-4 text-sm leading-6 text-[#526158]">{doc.detail}</p>
              <a
                href={doc.href}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex text-sm font-bold text-[#278a36] hover:underline"
              >
                {doc.action} ↗
              </a>
            </article>
          ))}
        </div>
      </section>

      <section className="border-t border-[#dbe3dd] px-6 py-16 sm:px-8 lg:px-16 lg:py-20">
        <p className="text-[0.68rem] font-extrabold uppercase tracking-[0.14em] text-[#278a36]">Reading a certificate correctly</p>
        <h2 className="mt-2 max-w-3xl text-[clamp(1.7rem,2.6vw,2.5rem)] font-extrabold leading-[1.05] tracking-[-0.05em] text-[#152019]">
          What each document establishes, and what it does not.
        </h2>
        <div className="mt-8 overflow-x-auto">
          <table className="w-full min-w-[640px] border-collapse text-sm">
            <thead>
              <tr className="border-b-2 border-[#152019] text-left">
                <th className="py-3 pr-4 font-extrabold text-[#152019]">Document</th>
                <th className="py-3 pr-4 font-extrabold text-[#152019]">What it supports</th>
                <th className="py-3 font-extrabold text-[#152019]">What it does not establish</th>
              </tr>
            </thead>
            <tbody>
              {MEANING.map((row) => (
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
        <p className="text-[0.68rem] font-extrabold uppercase tracking-[0.14em] text-[#278a36]">Standards and test methods</p>
        <h2 className="mt-2 max-w-3xl text-[clamp(1.7rem,2.6vw,2.5rem)] font-extrabold leading-[1.05] tracking-[-0.05em] text-[#152019]">
          What the standards actually measure.
        </h2>
        <p className="mt-5 max-w-3xl text-sm leading-7 text-[#526158]">
          A certificate name is not a measurement. These are the ISO 7176 parts a wheelchair test report cites, and what each
          one puts a number on. Test reports for a specific configuration are supplied per order rather than published here.
        </p>
        <div className="mt-8 overflow-x-auto">
          <table className="w-full min-w-[720px] border-collapse text-sm">
            <thead>
              <tr className="border-b-2 border-[#152019] text-left">
                <th className="py-3 pr-4 font-extrabold text-[#152019]">Standard</th>
                <th className="py-3 pr-4 font-extrabold text-[#152019]">Subject</th>
                <th className="py-3 font-extrabold text-[#152019]">What it puts a number on</th>
              </tr>
            </thead>
            <tbody>
              {STANDARDS.map((row) => (
                <tr key={row[0]} className="border-b border-[#dbe3dd] align-top">
                  <td className="py-4 pr-4 font-semibold whitespace-nowrap text-[#152019]">{row[0]}</td>
                  <td className="py-4 pr-4 font-semibold text-[#152019]">{row[1]}</td>
                  <td className="py-4 leading-6 text-[#526158]">{row[2]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <h3 className="mt-14 text-xl font-bold tracking-[-0.03em] text-[#152019]">Regulatory frameworks, kept separate</h3>
        <div className="mt-6 grid gap-5 md:grid-cols-2">
          {REGULATORY.map((item) => (
            <article key={item.region} className="border border-[#dbe3dd] bg-white p-5">
              <p className="text-[0.62rem] font-extrabold uppercase tracking-[0.14em] text-[#278a36]">{item.region}</p>
              <h4 className="mt-1.5 text-base font-bold text-[#152019]">{item.framework}</h4>
              <p className="mt-2 text-sm leading-6 text-[#526158]">{item.body}</p>
              <p className="mt-3 border-t border-[#dbe3dd] pt-3 text-sm font-semibold text-[#152019]">{item.ask}</p>
            </article>
          ))}
        </div>

        <div className="mt-12 grid gap-4 lg:grid-cols-2">
          {STANDARDS_FAQ.map(([q, a]) => (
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

      <section className="border-t border-[#dbe3dd] px-6 py-16 sm:px-8 lg:px-16 lg:py-20">
        <p className="text-[0.68rem] font-extrabold uppercase tracking-[0.14em] text-[#278a36]">Model coverage</p>
        <h2 className="mt-2 max-w-3xl text-[clamp(1.7rem,2.6vw,2.5rem)] font-extrabold leading-[1.05] tracking-[-0.05em] text-[#152019]">
          Which models the file covers: all 17 published MiniRedone models.
        </h2>
        <p className="mt-5 max-w-3xl text-sm leading-7 text-[#526158]">
          The declarations and certificates published above cover the MiniRedone electric wheelchair platform as listed here.
          A signed copy for a specific configuration, including a private-label change, is issued with the quotation.
        </p>
        <ul className="mt-8 grid gap-x-8 gap-y-2 sm:grid-cols-2 lg:grid-cols-3">
          {COVERED.map((m) => (
            <li key={m.slug} className="border-b border-[#dbe3dd] py-2.5 text-sm">
              <Link href={`/products/${m.slug}`} className="font-semibold text-[#152019] hover:text-[#278a36]">{m.name}</Link>
              {m.color ? <span className="ml-2 text-xs font-bold uppercase tracking-[0.08em] text-[#657069]">{m.color}</span> : null}
            </li>
          ))}
        </ul>
        <p className="mt-6 text-sm text-[#526158]">
          Need the signed document for a tender? <Link href="/contact" className="font-semibold text-[#278a36] hover:underline">Send the model and destination market</Link> and we reply with the file that exists for that configuration.
        </p>
      </section>

      <section className="border-t border-[#dbe3dd] bg-[#f4f7f4] px-6 py-16 sm:px-8 lg:px-16 lg:py-20">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-[7vw]">
          <div>
            <p className="text-[0.68rem] font-extrabold uppercase tracking-[0.14em] text-[#278a36]">Available on request</p>
            <h2 className="mt-2 text-[clamp(1.7rem,2.6vw,2.5rem)] font-extrabold leading-[1.05] tracking-[-0.05em] text-[#152019]">
              Files we can supply for a specific order.
            </h2>
            <p className="mt-5 text-sm leading-7 text-[#526158]">
              These are produced or collated per order rather than published as a standing archive. Ask for them with the model
              and destination market, and we will confirm what exists for that configuration before quoting.
            </p>
          </div>
          <div>
            <ul className="border-t border-[#dbe3dd] text-sm">
              {[
                'Model specification sheet for the exact configuration you are ordering',
                'Material and finish declaration for the frame, fasteners and upholstery',
                'Packing specification and container loading plan for the quantity quoted',
                'Pre-shipment inspection record and the checklist used for that shipment',
                'Product label and marking content required by your market, agreed before production',
                'Battery transport documentation required by the carrier for the shipping method used',
                'Declaration of conformity scope confirmation where a private label is requested',
              ].map((item) => (
                <li key={item} className="flex gap-3 border-b border-[#dbe3dd] py-4 text-[#526158]">
                  <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#3ab54a]" />
                  <span className="leading-6">{item}</span>
                </li>
              ))}
            </ul>
            <p className="mt-5 text-sm leading-6 text-[#526158]">
              If a document you need is not on either list, ask. If we do not hold it, we will say so rather than describe
              something we cannot produce.
            </p>
          </div>
        </div>
      </section>

      <section className="border-t border-[#dbe3dd] px-6 py-16 sm:px-8 lg:px-16 lg:py-20">
        <h2 className="text-[clamp(1.6rem,2.4vw,2.2rem)] font-extrabold tracking-[-0.05em] text-[#152019]">
          What we will not claim
        </h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {[
            'We do not describe the FDA record as an approval, clearance or endorsement.',
            'We do not quote certificate numbers for documents we have not published.',
            'We do not claim market authorization for countries where the file is not held.',
            'We do not present a laboratory coupon test as a test of the finished electric wheelchair.',
          ].map((line) => (
            <p key={line} className="border-l-2 border-[#3ab54a] bg-white px-5 py-4 text-sm leading-6 text-[#526158]">
              {line}
            </p>
          ))}
        </div>
        <div className="mt-10 border-t border-[#dbe3dd] pt-6">
          <p className="text-sm font-bold text-[#152019]">Related reading</p>
          <ul className="mt-3 space-y-2 text-sm">
            {[
              ['electric-wheelchair-certification-guide-2026-b2b', 'Electric wheelchair certification guide for 2026 buyers'],
              ['electric-wheelchair-ce-certification-mdr-2026-guide-b2b', 'CE certification under the MDR: what importers must hold'],
              ['electric-wheelchair-import-compliance-document-checklist', 'Import compliance document checklist'],
              ['electric-wheelchair-iso-7176-test-report-comparison-b2b', 'Reading ISO 7176 test reports in a supplier comparison'],
            ].map(([slug, label]) => (
              <li key={slug}>
                <Link href={`/news/${slug}`} className="font-semibold text-[#278a36] hover:underline">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="border-t border-[#dbe3dd] bg-[#152019] px-6 py-14 text-white sm:px-8 lg:px-16">
        <div className="flex flex-wrap items-center justify-between gap-6">
          <div>
            <h2 className="text-[clamp(1.5rem,2.3vw,2.1rem)] font-extrabold tracking-[-0.04em]">Need the file package for your market?</h2>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-white/70">
              Send the model, destination country and whether the order is under your brand. We will reply with the documents
              that exist for that configuration.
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
