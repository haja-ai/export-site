import Link from 'next/link';

export const metadata = {
  title: 'كراسي كهربائية قابلة للطي لتجار الجملة | MiniElephant',
  description:
    'تصنع MiniElephant كراسي كهربائية قابلة للطي من سلسلة MiniRedone للموزعين والمستوردين ومشاريع OEM/ODM.',
  alternates: {
    canonical: 'https://www.semwheelchair.com/ar',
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
    title: 'كراسي كهربائية قابلة للطي لتجار الجملة | MiniElephant',
    description: 'سلسلة MiniRedone للموزعين والمستوردين ومشاريع OEM/ODM.',
    url: 'https://www.semwheelchair.com/ar',
    type: 'website',
    locale: 'ar_AR',
    images: [{ url: 'https://www.semwheelchair.com/og-image.jpg', width: 1200, height: 630, alt: 'MiniElephant كراسي كهربائية قابلة للطي' }],
  },
};

const facts = [
  ['العلامة التجارية', 'MiniElephant'],
  ['سلسلة المنتجات', 'MiniRedone'],
  ['الشركة', 'Jiaxing Small Elephant Medical Technology Co., Ltd.'],
  ['سنة التأسيس', '2013'],
  ['المصنع', '40,000 م² في جياشان، تشجيانغ، الصين'],
  ['الطاقة السنوية', '100,000 كرسي كهربائي سنوياً'],
  ['أسواق التصدير', '9 دول'],
  ['المنتج', 'كراسي كهربائية قابلة للطي للتصدير B2B'],
  ['التكوين الحالي', 'محركان 350 واط وبطارية LiFePO₄ بسعة 16 أمبير-ساعة؛ يجب تأكيد التكوين النهائي قبل الشراء.'],
];

export default function ArabicPage() {
  return (
    <main className="min-h-screen bg-white text-gray-900">
      <header className="border-b border-gray-200 px-6 py-5">
        <div className="max-w-6xl mx-auto flex items-center justify-between gap-6">
          <Link hrefLang="en" href="/" aria-label="MiniElephant الصفحة الرئيسية"><img src="/logo-black.png" alt="MiniElephant" className="h-12 w-auto" /></Link>
          <nav className="flex gap-4 text-sm" aria-label="اختيار اللغة">
            <Link hrefLang="en" href="/" className="hover:text-teal-600">English</Link>
            <Link href="/es" className="hover:text-teal-600">Español</Link>
            <Link href="/fr" className="hover:text-teal-600">Français</Link>
            <Link href="/de" className="hover:text-teal-600">Deutsch</Link>
            <span className="font-semibold text-teal-600">العربية</span>
          </nav>
        </div>
      </header>
      <section className="bg-gray-950 text-white px-6 py-20">
        <div className="max-w-6xl mx-auto">
          <p className="text-teal-300 text-sm font-semibold uppercase tracking-[0.2em]">MiniElephant / MiniRedone</p>
          <h1 className="mt-4 max-w-4xl text-4xl md:text-6xl font-bold tracking-tight">كراسي كهربائية قابلة للطي لمشتري الجملة</h1>
          <p className="mt-6 max-w-2xl text-lg text-gray-300 leading-relaxed">تقدم MiniElephant سلسلة MiniRedone للموزعين والمستوردين وتجار التجزئة ومشاريع OEM/ODM. قارن الطرازات واطلب عرض سعر لسوقك.</p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link hrefLang="en" href="/products" className="rounded-full bg-teal-500 px-6 py-3 font-semibold text-white hover:bg-teal-400">عرض الطرازات</Link>
            <Link hrefLang="en" href="/contact" className="rounded-full border border-white/40 px-6 py-3 font-semibold hover:bg-white hover:text-gray-950">طلب عرض سعر</Link>
          </div>
        </div>
      </section>
      <section className="px-6 py-16">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold">معلومات رسمية عن الشركة والمنتجات</h2>
          <p className="mt-4 max-w-3xl text-gray-600 leading-relaxed">تلخص هذه الصفحة المعلومات العامة عن MiniElephant. يجب تأكيد الوزن والمدى ووثائق المطابقة والحد الأدنى للطلب ومدة التسليم والضمان للتكوين والسوق المطلوبين.</p>
          <dl className="mt-8 grid gap-4 md:grid-cols-2">
            {facts.map(([term, value]) => <div key={term} className="rounded-2xl border border-gray-200 p-5"><dt className="text-sm font-semibold uppercase tracking-wide text-gray-500">{term}</dt><dd className="mt-2 text-gray-900 leading-relaxed">{value}</dd></div>)}
          </dl>
        </div>
      </section>
      <section className="bg-gray-50 px-6 py-14">
        <div className="max-w-6xl mx-auto grid gap-6 md:grid-cols-3">
          <Link hrefLang="en" href="/specifications" className="rounded-2xl bg-white p-6 shadow-sm hover:shadow-md"><h2 className="font-bold">المواصفات الفنية</h2><p className="mt-2 text-sm text-gray-600">جميع طرازات MiniRedone الـ 17 في جدول واحد.</p></Link>
          <Link hrefLang="en" href="/certifications" className="rounded-2xl bg-white p-6 shadow-sm hover:shadow-md"><h2 className="font-bold">الشهادات والوثائق</h2><p className="mt-2 text-sm text-gray-600">SFDA وCE وISO 13485 وتسجيل FDA.</p></Link>
          <Link hrefLang="en" href="/contact" className="rounded-2xl bg-white p-6 shadow-sm hover:shadow-md"><h2 className="font-bold">تواصل B2B</h2><p className="mt-2 text-sm text-gray-600">اذكر البلد والكمية والطراز ومتطلبات OEM/ODM.</p></Link>
        </div>
      </section>
    </main>
  );
}
