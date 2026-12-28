import Link from 'next/link';
import FaqJsonLd from '@/app/components/FaqJsonLd';

const TITLE = 'MiniElephant Evidence Centre: What an Importer Can Verify';
const DESCRIPTION =
  'The verifiable evidence behind MiniElephant claims: published documents, the factory and legal entity behind the brand, public channels and trade shows.';

export const metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: 'https://www.semwheelchair.com/evidence' },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: 'https://www.semwheelchair.com/evidence',
    type: 'website',
  },
};

const DOCUMENTS = [
  ['Saudi Arabia', 'SFDA Medical Device Marketing Authorization', 'MDMA-2-2026-4108', 'Issued 25 August 2026, valid to 25 August 2029. Scope is the device family printed on the authorization.'],
  ['European Union', 'CE declaration of conformity', 'Document on file', 'Manufacturer declaration against the standards the document cites, signed by the manufacturer.'],
  ['Quality system', 'ISO 13485 certificate', 'Certificate and scope on file', 'Quality management system for medical device manufacture, two pages including the certified scope.'],
  ['United States', 'FDA facility registration and device listing', 'Registration and listing record', 'Facility and device listing only. Not an approval, clearance or endorsement, and never described as one.'],
];

const CHANNELS = [
  ['TikTok', 'Electric wheelchair UAE', 'https://www.tiktok.com/@electricwheelchairuae'],
  ['TikTok', 'Electric wheelchair Saudi Arabia', 'https://www.tiktok.com/@electricwheelchairsa'],
  ['YouTube', 'MiniElephant channel', 'https://www.youtube.com/@xiaoxianhuang-z4t'],
  ['YouTube', 'Electric wheelchair UAE', 'https://www.youtube.com/@xiaoxiangelectricwheelchairuae'],
  ['LinkedIn', 'Electric wheelchair supplier', 'https://www.linkedin.com/in/electricwheelchair-supplier-045232411'],
  ['LinkedIn', 'Electric wheelchair UAE', 'https://www.linkedin.com/in/electric-wheelchair-uae-48b226411'],
  ['WhatsApp', 'Sales line, +86 13819098967', 'https://wa.me/8613819098967'],
];

const LAYERS = [
  {
    key: 'self',
    label: 'Self evidence',
    lead: 'What we publish about ourselves, on our own domain.',
    body: 'Specification tables, product pages, warranty terms and the compliance archive. Useful, but it is our own statement. A buyer should read it, then verify it against the other two layers.',
    links: [['/specifications', 'Specification matrix'], ['/warranty-service', 'Warranty and service'], ['/products', 'Product catalogue']],
  },
  {
    key: 'third',
    label: 'Third-party evidence',
    lead: 'Documents issued by an authority or a certification body.',
    body: 'An SFDA authorization, a CE declaration, an ISO 13485 certificate and an FDA registration record. These are the documents that decide whether a customs broker, a tender committee or a distributor compliance team can accept the product at all.',
    links: [['/certifications', 'Compliance archive'], ['/news/electric-wheelchair-certification-guide-2026-b2b', 'Certification guide for buyers']],
  },
  {
    key: 'public',
    label: 'Public evidence',
    lead: 'Footprints outside our own domain that can be checked independently.',
    body: 'Public channels, trade-show participation and published articles. This is the layer a buyer uses to confirm that a supplier exists as a working business rather than as a website.',
    links: [['/news/electric-wheelchair-rehacare-2025-exhibition-recap', 'REHACARE 2025 exhibition recap'], ['/about', 'Company and factory']],
  },
];

const TIMELINE = [
  ['2013', 'Company established in Jiashan, Jiaxing, Zhejiang, as a medical technology manufacturer.'],
  ['Ongoing', '40,000 m² factory floor in Jiashan, annual capacity 100,000 electric wheelchairs, exports to 9 countries.'],
  ['Ongoing', 'MiniRedone platform developed in-house: one-piece magnesium alloy die-cast frame, self-developed hub motors, modular seat system.'],
  ['25 Aug 2026', 'SFDA Medical Device Marketing Authorization MDMA-2-2026-4108 issued for the device family, valid to 25 August 2029.'],
  ['2026', 'MiniElephant exhibited the MiniRedone range at REHACARE in Düsseldorf, Germany.'],
];

const CLAIMS = [
  ['We publish', 'The documents we hold, with the reference number, the issuing authority and the scope printed on them.'],
  ['We publish', 'Specifications for every model, including what each figure does not tell you.'],
  ['We do not publish', 'Customer names, order volumes or a count of countries served without written permission from those customers.'],
  ['We do not publish', 'A test report we have not seen, or a certificate number for a document that is not on file.'],
  ['We do not publish', 'The FDA record as an approval, clearance or endorsement. It is a registration and a listing.'],
  ['We do not publish', 'A warranty period longer than the published terms, or terms described as negotiable per order.'],
];

const FAQ = [
  [
    'How can I verify that MiniElephant is a real manufacturer?',
    'Three independent checks. First, the legal entity: Jiaxing Small Elephant Medical Technology Co., Ltd, at No. 18 Zhenzhong East Road, Jiashan County, Jiaxing City, Zhejiang Province, China, established 2013. Second, the documents: an SFDA marketing authorization with a reference number and validity period, an ISO 13485 certificate with a published scope, a CE declaration and an FDA facility registration record, all listed on the compliance page. Third, the public footprint: trade-show participation including REHACARE in Düsseldorf, and public channels on TikTok, YouTube and LinkedIn.',
  ],
  [
    'Do you publish customer references?',
    'No, not without the customer\'s written permission. We publish documents and specifications rather than logos. If you need a reference for your market, ask in the enquiry and we will tell you whether one exists for that region and whether the customer has agreed to be named.',
  ],
  [
    'What does the SFDA authorization actually allow?',
    'It is a Medical Device Marketing Authorization for the device family printed on it, valid from 25 August 2026 to 25 August 2029. Market access under it is limited to that scope. It is not an authorization for other countries, and not for models outside the stated family.',
  ],
  [
    'Is the FDA record an approval?',
    'No. It is facility registration and device listing information. It is not an FDA approval, clearance or endorsement, and MiniElephant does not describe it as one. A 510(k) clearance is a separate submission with its own decision document.',
  ],
  [
    'Which trade shows has MiniElephant attended?',
    'The MiniRedone range was exhibited at REHACARE in Düsseldorf, Germany, where the team held in-person product conversations with visitors and industry contacts. The exhibition recap is published on this site rather than summarised in a claim.',
  ],
];

export default function EvidencePage() {
  return (
    <div className="bg-white">
      <FaqJsonLd items={FAQ} />
      <section className="border-b border-[#dbe3dd] bg-[#f4f7f4] px-6 py-14 sm:px-8 lg:px-16 lg:py-20">
        <nav className="mb-6 flex items-center gap-2 text-sm text-[#657069]" aria-label="Breadcrumb">
          <Link href="/" className="hover:text-[#278a36]">Home</Link>
          <span aria-hidden="true">/</span>
          <span className="text-[#152019]">Evidence</span>
        </nav>
        <p className="text-[0.68rem] font-extrabold uppercase tracking-[0.14em] text-[#278a36]">Evidence centre</p>
        <h1 className="mt-3 max-w-4xl text-[clamp(2.2rem,4.2vw,4rem)] font-extrabold leading-[1] tracking-[-0.06em] text-[#152019]">
          What can be checked, and where to check it.
        </h1>
        <p className="mt-6 max-w-3xl text-base leading-8 text-[#526158]">
          A supplier website can say anything. This page collects the claims we make, the documents that support them, and the
          public footprints that can be verified without asking us. It also states what we deliberately do not publish.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/certifications" className="inline-flex bg-[#3ab54a] px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-[#278a36]">
            Compliance archive
          </Link>
          <Link href="/about" className="inline-flex border border-[#152019] px-6 py-3 text-sm font-bold text-[#152019] transition-colors hover:bg-[#152019] hover:text-white">
            Company and factory
          </Link>
        </div>
      </section>

      <section className="px-6 py-16 sm:px-8 lg:px-16 lg:py-20">
        <p className="text-[0.68rem] font-extrabold uppercase tracking-[0.14em] text-[#278a36]">Three layers of evidence</p>
        <h2 className="mt-2 max-w-3xl text-[clamp(1.7rem,2.6vw,2.5rem)] font-extrabold leading-[1.05] tracking-[-0.05em] text-[#152019]">
          Our own statement is the weakest layer. Read all three.
        </h2>
        <div className="mt-10 grid gap-5 lg:grid-cols-3">
          {LAYERS.map((layer, index) => (
            <article key={layer.key} className="border border-[#dbe3dd] bg-white p-6">
              <p className="text-[0.62rem] font-extrabold uppercase tracking-[0.14em] text-[#278a36]">
                {String(index + 1).padStart(2, '0')} · {layer.label}
              </p>
              <h3 className="mt-2 text-lg font-bold leading-snug tracking-[-0.03em] text-[#152019]">{layer.lead}</h3>
              <p className="mt-3 text-sm leading-6 text-[#526158]">{layer.body}</p>
              <ul className="mt-4 space-y-1.5 border-t border-[#dbe3dd] pt-4 text-sm">
                {layer.links.map(([href, label]) => (
                  <li key={href}>
                    <Link href={href} className="font-semibold text-[#278a36] hover:underline">{label} →</Link>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section className="border-t border-[#dbe3dd] bg-[#f4f7f4] px-6 py-16 sm:px-8 lg:px-16 lg:py-20">
        <p className="text-[0.68rem] font-extrabold uppercase tracking-[0.14em] text-[#278a36]">Documents on file</p>
        <h2 className="mt-2 text-[clamp(1.7rem,2.6vw,2.5rem)] font-extrabold tracking-[-0.05em] text-[#152019]">
          Four documents, with their scope stated.
        </h2>
        <div className="mt-8 overflow-x-auto">
          <table className="w-full min-w-[760px] border-collapse text-sm">
            <thead>
              <tr className="border-b-2 border-[#152019] text-left">
                <th className="py-3 pr-4 font-extrabold text-[#152019]">Market</th>
                <th className="py-3 pr-4 font-extrabold text-[#152019]">Document</th>
                <th className="py-3 pr-4 font-extrabold text-[#152019]">Reference</th>
                <th className="py-3 font-extrabold text-[#152019]">Scope as printed</th>
              </tr>
            </thead>
            <tbody>
              {DOCUMENTS.map((row) => (
                <tr key={row[1]} className="border-b border-[#dbe3dd] align-top">
                  <td className="py-4 pr-4 font-semibold text-[#152019]">{row[0]}</td>
                  <td className="py-4 pr-4 text-[#526158]">{row[1]}</td>
                  <td className="py-4 pr-4 font-mono text-xs text-[#152019]">{row[2]}</td>
                  <td className="py-4 leading-6 text-[#526158]">{row[3]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-5 text-sm text-[#526158]">
          Every document above can be opened on the <Link href="/certifications" className="font-semibold text-[#278a36] hover:underline">compliance page</Link>.
          Nothing on that page is a placeholder.
        </p>
      </section>

      <section className="border-t border-[#dbe3dd] px-6 py-16 sm:px-8 lg:px-16 lg:py-20">
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-[6vw]">
          <div>
            <p className="text-[0.68rem] font-extrabold uppercase tracking-[0.14em] text-[#278a36]">Timeline</p>
            <h2 className="mt-2 text-[clamp(1.7rem,2.6vw,2.5rem)] font-extrabold leading-[1.05] tracking-[-0.05em] text-[#152019]">
              Dated facts, not adjectives.
            </h2>
            <ul className="mt-8 border-t border-[#dbe3dd]">
              {TIMELINE.map(([when, what]) => (
                <li key={when} className="border-b border-[#dbe3dd] py-4">
                  <p className="text-[0.62rem] font-extrabold uppercase tracking-[0.12em] text-[#278a36]">{when}</p>
                  <p className="mt-1 text-sm leading-6 text-[#526158]">{what}</p>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="text-[0.68rem] font-extrabold uppercase tracking-[0.14em] text-[#278a36]">Public channels</p>
            <h2 className="mt-2 text-[clamp(1.7rem,2.6vw,2.5rem)] font-extrabold leading-[1.05] tracking-[-0.05em] text-[#152019]">
              Footprints outside this domain.
            </h2>
            <ul className="mt-8 border-t border-[#dbe3dd]">
              {CHANNELS.map(([platform, label, href]) => (
                <li key={href} className="flex items-baseline justify-between gap-4 border-b border-[#dbe3dd] py-3.5">
                  <span className="text-[0.62rem] font-extrabold uppercase tracking-[0.12em] text-[#657069]">{platform}</span>
                  <a href={href} target="_blank" rel="noopener noreferrer" className="text-sm font-semibold text-[#278a36] hover:underline">
                    {label} ↗
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="border-t border-[#dbe3dd] bg-[#f4f7f4] px-6 py-16 sm:px-8 lg:px-16 lg:py-20">
        <h2 className="text-[clamp(1.6rem,2.4vw,2.2rem)] font-extrabold tracking-[-0.05em] text-[#152019]">
          What we publish, and what we do not
        </h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {CLAIMS.map(([kind, body]) => (
            <p key={body} className={`border-l-2 bg-white px-5 py-4 text-sm leading-6 text-[#526158] ${kind === 'We publish' ? 'border-[#3ab54a]' : 'border-[#c9d3cc]'}`}>
              <span className={`mr-2 text-[0.6rem] font-extrabold uppercase tracking-[0.12em] ${kind === 'We publish' ? 'text-[#278a36]' : 'text-[#657069]'}`}>
                {kind}
              </span>
              {body}
            </p>
          ))}
        </div>
      </section>

      <section className="border-t border-[#dbe3dd] px-6 py-16 sm:px-8 lg:px-16 lg:py-20">
        <p className="text-[0.68rem] font-extrabold uppercase tracking-[0.14em] text-[#278a36]">Verification questions</p>
        <h2 className="mt-2 text-[clamp(1.7rem,2.6vw,2.5rem)] font-extrabold tracking-[-0.05em] text-[#152019]">
          What a compliance team asks.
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
            <h2 className="text-[clamp(1.5rem,2.3vw,2.1rem)] font-extrabold tracking-[-0.04em]">Need a document we have not published?</h2>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-white/70">
              Send the model, the destination market and the document your compliance team needs. If we hold it, we send it. If we
              do not, we say so.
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
