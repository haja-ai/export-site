export default function OrganizationJsonLd() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': 'https://www.semwheelchair.com/#organization',
    name: 'Jiaxing Small Elephant Medical Technology Co., Ltd',
    legalName: 'Jiaxing Small Elephant Medical Technology Co., Ltd',
    alternateName: ['MiniElephant', 'MiniElephant Electric Wheelchair', 'MiniRedone'],
    url: 'https://www.semwheelchair.com',
    logo: 'https://www.semwheelchair.com/logo.png',
    foundingDate: '2013',
    slogan: 'Folding electric wheelchairs. Comfort, engineered.',
    description:
      'Factory-direct electric wheelchair manufacturer. MiniRedone folding wheelchairs with magnesium alloy frames for B2B buyers.',
    email: 'johnson@semwheelchair.com',
    telephone: '+86-13819098967',
    knowsAbout: [
      'folding electric wheelchairs',
      'electric wheelchair manufacturing for export',
      'magnesium alloy wheelchair frames',
      'LiFePO4 battery electric wheelchairs',
      'wheelchair OEM and ODM projects',
      'electric wheelchair compliance and certification',
      'electric wheelchair spare parts and after-sales service',
    ],
    areaServed: [
      { '@type': 'Country', name: 'Saudi Arabia' },
      { '@type': 'Country', name: 'United Arab Emirates' },
      { '@type': 'Country', name: 'United States' },
      { '@type': 'Country', name: 'Germany' },
      { '@type': 'Country', name: 'France' },
      { '@type': 'Country', name: 'Spain' },
      { '@type': 'Country', name: 'Brazil' },
      { '@type': 'Country', name: 'Australia' },
    ],
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'No. 18 Zhenzhong East Road',
      addressLocality: 'Jiashan County, Jiaxing City',
      addressRegion: 'Zhejiang Province',
      addressCountry: 'CN',
    },
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'Sales',
      name: 'Johnson',
      telephone: '+86-13819098967',
      email: 'johnson@semwheelchair.com',
      availableLanguage: ['English', 'Chinese'],
    },
    sameAs: [
      'https://wa.me/8613819098967',
      'https://www.tiktok.com/@electricwheelchairuae',
      'https://www.tiktok.com/@electricwheelchairsa',
      'https://www.tiktok.com/@electricwheelchai8',
      'https://www.youtube.com/@xiaoxianhuang-z4t',
      'https://www.youtube.com/@xiaoxiangelectricwheelchairuae',
      'https://www.linkedin.com/in/electricwheelchair-supplier-045232411',
      'https://www.linkedin.com/in/electric-wheelchair-uae-48b226411',
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}
