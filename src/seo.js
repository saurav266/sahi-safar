import { SITE } from './config';
import { CARS } from './data';

const U = SITE.url;
const biz = {
  '@type': 'AutoRental',
  '@id': U + '/#business',
  name: SITE.name,
  url: U + '/',
  logo: U + '/icon-512.png',
  image: U + '/images/og-cover.jpg',
  description: 'Chauffeur-driven car rental for outstation, airport, wedding and pilgrimage trips, with clear per-km pricing and strictly alcohol-free rides.',
  slogan: 'Manzil aapki, zimmedari humari',
  telephone: SITE.phone,
  email: SITE.email,
  contactPoint: { '@type': 'ContactPoint', telephone: SITE.phone, email: SITE.email, contactType: 'reservations', availableLanguage: ['English', 'Hindi'] },
  openingHoursSpecification: { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'], opens: '00:00', closes: '23:59' },
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Car rental with driver',
    itemListElement: CARS.map((c) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: c.n + ' rental with driver', description: c.t } })),
  },
};
const crumbs = (name, path) => ({
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: U + '/' },
    { '@type': 'ListItem', position: 2, name, item: U + path },
  ],
});
const DEST = [
  ['Parasnath Hills', 'Parasnath is the highest peak in Jharkhand and a holy place for Jain pilgrims.', 'parasnath-hills-jharkhand'],
  ['Netarhat', 'A quiet hill station known for its sunrise and sunset points.', 'netarhat-hill-station'],
  ['Dassam Falls', 'Water tumbles over broad rock steps into a green pool.', 'dassam-falls'],
  ['Hundru Falls', "One of the region's tallest waterfalls, falling in a powerful white curtain.", 'hundru-falls'],
  ['Patratu Valley', 'A road that folds into hairpin bends through dense green forest.', 'patratu-valley-road'],
];

export const META = {
  '/': {
    title: 'Sahi Safar | Car Rental with Driver, Alcohol-Free Rides',
    desc: 'Chauffeur-driven Baleno, Dzire, Scorpio and Innova Crysta for outstation, airport, wedding and pilgrimage trips. Clear per-km rates and alcohol-free rides.',
    ld: [{ '@type': 'WebSite', '@id': U + '/#website', url: U + '/', name: SITE.name, inLanguage: 'en-IN', publisher: { '@id': U + '/#business' } }, biz],
  },
  '/cars/': {
    title: 'Our Fleet: Baleno, Dzire, Scorpio, Innova | Sahi Safar',
    desc: "Compare Sahi Safar's Maruti Baleno, Swift Dzire, Mahindra Scorpio and Toyota Innova Crysta with driver: seats, best use, hill roads and per-km rates.",
    ld: [crumbs('Our fleet', '/cars/'), { '@type': 'ItemList', name: 'Sahi Safar car rental fleet', itemListElement: CARS.map((c, i) => ({ '@type': 'ListItem', position: i + 1, item: { '@type': 'Service', name: c.n + ' rental with driver', description: c.t, provider: { '@id': U + '/#business' } } })) }],
  },
  '/destinations/': {
    title: 'Tour by Car: Parasnath, Netarhat, Hundru Falls | Sahi Safar',
    desc: 'Plan a car trip to Parasnath Hills, Netarhat, Hundru Falls, Dassam Falls and Patratu Valley. Best season, highlights and the right car for each place.',
    ld: [crumbs('Destinations', '/destinations/'), { '@type': 'ItemList', name: 'Tour destinations by car', itemListElement: DEST.map(([n, d, im], i) => ({ '@type': 'ListItem', position: i + 1, item: { '@type': 'TouristDestination', name: n, description: d, image: U + '/images/' + im + '.webp' } })) }],
  },
  '/pricing/': {
    title: 'Car Rental Rates per km with Driver | Sahi Safar',
    desc: 'See per-km car rental rates with driver, what is included and what is extra, and estimate your trip fare online before you book with Sahi Safar.',
    ld: [crumbs('Pricing', '/pricing/')],
  },
  '/about/': {
    title: 'About Sahi Safar | Safe, Alcohol-Free Car Rental',
    desc: 'Sahi Safar offers chauffeur-driven car rental built on safety, punctuality and clear pricing. Read our promise and answers to common booking questions.',
    ld: [crumbs('About', '/about/'), { '@type': 'AboutPage', url: U + '/about/', about: { '@id': U + '/#business' } }],
  },
  '/book/': {
    title: 'Book a Car with Driver | Sahi Safar',
    desc: 'Send your pickup, destination and date to book a chauffeur-driven car with Sahi Safar. Call +91 91131 78401, WhatsApp or email for a fare quote.',
    ld: [crumbs('Book a ride', '/book/'), { '@type': 'ContactPage', url: U + '/book/' }, biz],
  },
};
const NOT_FOUND = { title: 'Page not found | Sahi Safar', desc: 'This page could not be found. Go back to the Sahi Safar home page.', ld: [], noindex: true };

export const normPath = (p) => (p.endsWith('/') ? p : p + '/');
export const getMeta = (pathname) => META[normPath(pathname)] || NOT_FOUND;
export const ldJson = (m) => JSON.stringify({ '@context': 'https://schema.org', '@graph': m.ld }).replace(/</g, '\\u003c');

const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;');
export function headHtml(pathname) {
  const m = getMeta(pathname);
  const url = U + normPath(pathname);
  const robots = m.noindex ? 'noindex,follow' : 'index,follow,max-image-preview:large';
  return `<title>${esc(m.title)}</title>
<meta name="description" content="${esc(m.desc)}">
<link rel="canonical" href="${url}">
<meta name="robots" content="${robots}">
<meta name="theme-color" content="#0b1b45">
<meta property="og:type" content="website"><meta property="og:site_name" content="Sahi Safar"><meta property="og:locale" content="en_IN">
<meta property="og:title" content="${esc(m.title)}"><meta property="og:description" content="${esc(m.desc)}"><meta property="og:url" content="${url}">
<meta property="og:image" content="${U}/images/og-cover.jpg"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:image:alt" content="Sahi Safar: premium car rental with driver">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${esc(m.title)}"><meta name="twitter:description" content="${esc(m.desc)}"><meta name="twitter:image" content="${U}/images/og-cover.jpg">
<link rel="icon" href="/favicon.ico" sizes="any"><link rel="icon" type="image/png" sizes="192x192" href="/icon-192.png"><link rel="apple-touch-icon" href="/apple-touch-icon.png"><link rel="manifest" href="/site.webmanifest">
<script type="application/ld+json" id="ld">${ldJson(m)}</script>
<noscript><style>.rv,.rvi{opacity:1!important;transform:none!important;clip-path:none!important}.w i{transform:none!important}.hero h1 i,.bdg,.hero p.s,.cta,.trust,.seal{opacity:1!important;transform:none!important;animation:none!important}.stage img:first-child{opacity:1;transform:none}</style></noscript>`;
}

// Keeps <head> in sync during client-side navigation.
export function applyMeta(pathname) {
  const m = getMeta(pathname);
  const url = U + normPath(pathname);
  const set = (sel, tag, attrs) => {
    let el = document.head.querySelector(sel);
    if (!el) { el = document.createElement(tag); document.head.appendChild(el); }
    Object.entries(attrs).forEach(([k, v]) => el.setAttribute(k, v));
  };
  document.title = m.title;
  set('meta[name="description"]', 'meta', { name: 'description', content: m.desc });
  set('link[rel="canonical"]', 'link', { rel: 'canonical', href: url });
  set('meta[name="robots"]', 'meta', { name: 'robots', content: m.noindex ? 'noindex,follow' : 'index,follow,max-image-preview:large' });
  set('meta[property="og:title"]', 'meta', { property: 'og:title', content: m.title });
  set('meta[property="og:description"]', 'meta', { property: 'og:description', content: m.desc });
  set('meta[property="og:url"]', 'meta', { property: 'og:url', content: url });
  set('meta[name="twitter:title"]', 'meta', { name: 'twitter:title', content: m.title });
  set('meta[name="twitter:description"]', 'meta', { name: 'twitter:description', content: m.desc });
  let ld = document.getElementById('ld');
  if (!ld) { ld = document.createElement('script'); ld.type = 'application/ld+json'; ld.id = 'ld'; document.head.appendChild(ld); }
  ld.textContent = ldJson(m);
}
