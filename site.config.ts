import type { SiteConfig } from "@/lib/types";

export const site: SiteConfig = {
  name: "Fade Clippers",
  tagline: "Professional barber shop in Vaughan for fades, tapers, textured cuts and kids cuts.",
  category: "Barber shop",
  schemaType: "BarberShop",
  area: "Vaughan, ON",
  siteUrl: "https://fade-clippers-ca.vercel.app",

  theme: {
    preset: "barber-bold",
    colors: { accent: "#c9a14a" },
    wordmark: "display",
  },
  logo: "/images/logo.jpg",
  showNameWithLogo: true,

  hero: {
    eyebrow: "Barber shop in Vaughan",
    headline: "Clean fades, sharp tapers",
    subhead: "Fade Clippers is a professional barber shop at 3650 Langstaff Rd, Unit 16 in Vaughan, cutting fades, tapers, textured tops and kids cuts.",
    primaryCta: { label: "Get directions", href: "https://maps.app.goo.gl/74qdm51JjMxzpLNj9" },
    images: [
      { src: "/images/post-3.jpg", alt: "A side view of a fresh skin fade with a slicked back top at Fade Clippers", width: 1080, height: 1440 },
      { src: "/images/post-2.jpg", alt: "A textured cut with a low taper at Fade Clippers in Vaughan", width: 1080, height: 1440 },
      { src: "/images/post-6.jpg", alt: "A young client getting a kids cut at Fade Clippers", width: 1080, height: 1440 },
    ],
    secondaryCta: { label: "See the cuts", href: "#gallery" },
  },

  highlights: [
    "Fades and tapers",
    "Textured and long top cuts",
    "Kids cuts",
    "3650 Langstaff Rd, Unit 16, Vaughan",
  ],

  about: {
    title: "Welcome to Fade Clippers",
    body: [
      "Fade Clippers is a professional barber shop in Vaughan. Come in for a clean fade, a sharp taper, a textured top or a kids cut.",
      "Find us at 3650 Langstaff Rd, Unit 16, Vaughan, ON L4L 9A8.",
    ],
    image: { src: "/images/post-5.jpg", alt: "A barber finishing a fade at Fade Clippers in Vaughan", width: 1080, height: 1080 },
  },

  menu: {
    label: "Cuts",
    title: "What we do",
    variant: "list",
    showPrices: false,
    priceNote: "Visit the shop or DM us for details.",
    groups: [
      {
        title: "Haircuts",
        items: [
          { name: "Fades", description: "Clean skin and low fades." },
          { name: "Tapers", description: "Sharp, clean tapers." },
          { name: "Textured and long top cuts", description: "Textured tops and longer styles." },
          { name: "Kids cuts", description: "Fresh cuts for the young ones." },
        ],
      },
    ],
    footnote: "3650 Langstaff Rd, Unit 16, Vaughan, ON L4L 9A8.",
  },

  gallery: {
    title: "Fresh cuts",
    items: [
      { src: "/images/post-3.jpg", width: 1080, height: 1440, alt: "A side view of a fresh skin fade with a slicked back top at Fade Clippers", caption: "Skin fade", href: "https://www.instagram.com/p/DgvGVriy7sS/" },
      { src: "/images/post-2.jpg", width: 1080, height: 1440, alt: "A textured cut with a low taper at Fade Clippers in Vaughan", caption: "Textured top", href: "https://www.instagram.com/p/DgvGjAnS4Ln/" },
      { src: "/images/post-5.jpg", width: 1080, height: 1080, alt: "A barber finishing a fade at Fade Clippers in Vaughan", caption: "Fresh fade", href: "https://www.instagram.com/p/DgvGFZlyaIC/" },
      { src: "/images/post-6.jpg", width: 1080, height: 1440, alt: "A young client getting a kids cut at Fade Clippers", caption: "Kids cut", href: "https://www.instagram.com/p/Df0Wma6AvhT/" },
      { src: "/images/post-1.jpg", width: 480, height: 853, alt: "Inside the Fade Clippers barber shop with hexagon lights", caption: "The shop", href: "https://www.instagram.com/p/Dg0W7Dfy1tV/" },
      { src: "/images/post-12.jpg", width: 480, height: 853, alt: "A textured cut with a taper at Fade Clippers", caption: "Clean taper", href: "https://www.instagram.com/p/Df0XBsxACZ3/" },
    ],
  },

  reels: { items: [] },

  instagram: {
    handle: "fade_clippers",
    embeds: ["https://www.instagram.com/p/DgvGVriy7sS/", "https://www.instagram.com/p/DgvGjAnS4Ln/", "https://www.instagram.com/p/Df0Wma6AvhT/"],
  },

  order: {
    label: "Visit us",
    title: "Come in for a fresh cut",
    intro: "Find us at 3650 Langstaff Rd, Unit 16 in Vaughan. Get directions, or DM us on Instagram.",
    headerCtaLabel: "DM us",
    dmMessage: "Hi Fade Clippers! I would like to come in for a cut.\nCut:\nDay and time:",
    links: [
      { label: "Get directions", href: "https://maps.app.goo.gl/74qdm51JjMxzpLNj9" },
      { label: "Message on Instagram", href: "https://ig.me/m/fade_clippers" },
    ],
    note: "3650 Langstaff Rd, Unit 16, Vaughan, ON L4L 9A8.",
  },

  reviews: { items: [] },

  faq: [
    { q: "Where are you located?", a: "3650 Langstaff Rd, Unit 16, Vaughan, ON L4L 9A8." },
    { q: "What cuts do you do?", a: "Fades, tapers, textured and long top cuts, and kids cuts." },
    { q: "Do you cut kids hair?", a: "Yes, we do kids cuts." },
  ],

  contact: {
    title: "Contact",
    area: "Vaughan, ON",
    address: "3650 Langstaff Rd, Unit 16, Vaughan, ON L4L 9A8",
    socials: [
      { label: "Instagram", href: "https://www.instagram.com/fade_clippers/" },
      { label: "Google Maps", href: "https://maps.app.goo.gl/74qdm51JjMxzpLNj9" },
    ],
  },

  seo: {
    title: "Fade Clippers | Barber shop in Vaughan",
    description: "Professional barber shop at 3650 Langstaff Rd, Unit 16, Vaughan. Fades, tapers, textured cuts and kids cuts.",
    keywords: ["Fade Clippers", "barber Vaughan", "fade haircut Vaughan", "barber shop Langstaff Rd", "kids haircut Vaughan"],
    ogPhoto: "/images/og-photo.jpg",
  },
};
