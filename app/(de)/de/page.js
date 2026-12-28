import Link from 'next/link';

export const metadata = {
  title: 'Faltbare Elektrorollstühle für Großhandel | MiniElephant',
  description:
    'MiniElephant fertigt faltbare MiniRedone Elektrorollstühle für Distributoren, Importeure und OEM/ODM-Projekte in China.',
  alternates: {
    canonical: 'https://www.semwheelchair.com/de',
    languages: {
      en: 'https://www.semwheelchair.com/',
      es: 'https://www.semwheelchair.com/es',
      fr: 'https://www.semwheelchair.com/fr',
      de: 'https://www.semwheelchair.com/de',
      ar: 'https://www.semwheelchair.com/ar',
      'x-default': 'https://www.semwheelchair.com/',
    },
  },
  openGraph: {
    title: 'Faltbare Elektrorollstühle für Großhandel | MiniElephant',
    description: 'MiniRedone Reihe für Distributoren, Importeure und OEM/ODM Projekte.',
    url: 'https://www.semwheelchair.com/de',
    type: 'website',
    locale: 'de_DE',
    images: [{ url: 'https://www.semwheelchair.com/og-image.jpg', width: 1200, height: 630, alt: 'MiniElephant faltbare elektrische Rollstühle' }],
  },
};

const facts = [
  ['Marke', 'MiniElephant'],
  ['Produktreihe', 'MiniRedone'],
  ['Unternehmen', 'Jiaxing Small Elephant Medical Technology Co., Ltd.'],
  ['Gegründet', '2013'],
  ['Werk', '40.000 m² in Jiashan, Zhejiang, China'],
  ['Jahreskapazität', '100.000 elektrische Rollstühle pro Jahr'],
  ['Exportmärkte', '9 Länder'],
  ['Produkt', 'Faltbare elektrische Rollstühle für B2B-Export'],
  ['Aktuelle Konfiguration', 'Zwei 350-W-Motoren und ein 16-Ah-LiFePO₄-Akku; bestätigen Sie die endgültige Konfiguration vor dem Kauf.'],
];

export default function GermanPage() {
  return (
    <main className="min-h-screen bg-white text-gray-900">
      <header className="border-b border-gray-200 px-6 py-5">
        <div className="max-w-6xl mx-auto flex items-center justify-between gap-6">
          <Link hrefLang="en" href="/" aria-label="MiniElephant Startseite"><img src="/logo-black.png" alt="MiniElephant" className="h-12 w-auto" /></Link>
          <nav className="flex gap-4 text-sm" aria-label="Sprachauswahl">
            <Link hrefLang="en" href="/" className="hover:text-teal-600">English</Link>
            <Link href="/es" className="hover:text-teal-600">Español</Link>
            <Link href="/fr" className="hover:text-teal-600">Français</Link>
            <span className="font-semibold text-teal-600">Deutsch</span>
            <Link href="/ar" className="hover:text-teal-600">العربية</Link>
          </nav>
        </div>
      </header>
      <section className="bg-gray-950 text-white px-6 py-20">
        <div className="max-w-6xl mx-auto">
          <p className="text-teal-300 text-sm font-semibold uppercase tracking-[0.2em]">MiniElephant / MiniRedone</p>
          <h1 className="mt-4 max-w-4xl text-4xl md:text-6xl font-bold tracking-tight">Faltbare elektrische Rollstühle für B2B-Einkäufer</h1>
          <p className="mt-6 max-w-2xl text-lg text-gray-300 leading-relaxed">MiniElephant präsentiert die MiniRedone Reihe für Distributoren, Importeure, Mobilitätshändler und OEM/ODM Projekte. Vergleichen Sie die Modelle und fordern Sie ein Angebot für Ihren Markt an.</p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link hrefLang="en" href="/products" className="rounded-full bg-teal-500 px-6 py-3 font-semibold text-white hover:bg-teal-400">Modelle ansehen</Link>
            <Link hrefLang="en" href="/contact" className="rounded-full border border-white/40 px-6 py-3 font-semibold hover:bg-white hover:text-gray-950">Angebot anfordern</Link>
          </div>
        </div>
      </section>
      <section className="px-6 py-16">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold">Offizielle Angaben zu Unternehmen und Produkten</h2>
          <p className="mt-4 max-w-3xl text-gray-600 leading-relaxed">Diese Seite fasst die öffentlichen Angaben von MiniElephant zusammen. Gewicht, Reichweite, Konformitätsdokumente, MOQ, Lieferzeit und Garantie sind für die gewählte Konfiguration und das Zielland zu bestätigen.</p>
          <dl className="mt-8 grid gap-4 md:grid-cols-2">
            {facts.map(([term, value]) => <div key={term} className="rounded-2xl border border-gray-200 p-5"><dt className="text-sm font-semibold uppercase tracking-wide text-gray-500">{term}</dt><dd className="mt-2 text-gray-900 leading-relaxed">{value}</dd></div>)}
          </dl>
        </div>
      </section>
      <section className="bg-gray-50 px-6 py-14">
        <div className="max-w-6xl mx-auto grid gap-6 md:grid-cols-3">
          <Link hrefLang="en" href="/specifications" className="rounded-2xl bg-white p-6 shadow-sm hover:shadow-md"><h2 className="font-bold">Technische Daten</h2><p className="mt-2 text-sm text-gray-600">Alle 17 MiniRedone Modelle in einer Tabelle.</p></Link>
          <Link hrefLang="en" href="/certifications" className="rounded-2xl bg-white p-6 shadow-sm hover:shadow-md"><h2 className="font-bold">Zertifikate und Dokumente</h2><p className="mt-2 text-sm text-gray-600">SFDA, CE, ISO 13485 und FDA-Registrierung.</p></Link>
          <Link hrefLang="en" href="/contact" className="rounded-2xl bg-white p-6 shadow-sm hover:shadow-md"><h2 className="font-bold">B2B Kontakt</h2><p className="mt-2 text-sm text-gray-600">Nennen Sie Land, Menge, Modell und OEM/ODM-Anforderungen.</p></Link>
        </div>
      </section>
    </main>
  );
}
