import type { Bilingual } from "./travel-content";

export type Tier = { label: Bilingual; bhd: number; sar: number };
export type Offer = {
  id: string;
  cat: "tour" | "madinah";
  title: Bilingual;
  sub: Bilingual;
  photo?: string;
  tiers: Tier[];
  perks: Bilingual[];
  vip?: boolean;
  details?: OfferDetails;
};
// Only facts published on the agency's Instagram posts. Dates are ISO (YYYY-MM-DD);
// past dates are hidden automatically on the site.
export type OfferDetails = {
  dates?: string[];
  leader?: Bilingual;
  hotel?: Bilingual;
  flight?: Bilingual;
  included?: Bilingual[];
  notes?: Bilingual[];
};

const d = (n: number): Bilingual => ({ ar: `${n} أيام`, en: `${n} days` });

export const offerCats = {
  tour: { ar: "رحلات سياحية", en: "Leisure trips" },
  madinah: { ar: "رحلات المدينة المنورة", en: "Madinah trips" },
};
export const offerCatNotes = {
  tour: {
    ar: "القاهرة والإسكندرية · طرابزون · أوردو، مع قائد رحلة بحريني",
    en: "Cairo & Alexandria · Trabzon · Ordu, with a Bahraini trip leader",
  },
  madinah: {
    ar: "رحلات دينية بفنادق قريبة من الحرم النبوي وبرامج زيارات",
    en: "Spiritual trips with hotels close to the Prophet's Mosque and visit programmes",
  },
};

export const offers: Offer[] = [
  {
    id: "trabzon",
    cat: "tour",
    photo: "/images/trabzon.jpg",
    title: { ar: "طرابزون", en: "Trabzon" },
    sub: { ar: "رحلات جماعية على طيران الخليج، أمتعة 46 كجم", en: "Group trips on Gulf Air, 46 kg baggage" },
    details: {
      dates: ["2026-12-04", "2026-12-18"],
      leader: { ar: "الكابتن صادق العالي", en: "Captain Sadiq Al-Ali" },
      hotel: { ar: "فندق وسط المدينة", en: "Central city hotel" },
      flight: { ar: "طيران الخليج، أمتعة 46 كجم", en: "Gulf Air, 46 kg baggage" },
      included: [
        { ar: "تذاكر الطيران", en: "Flight tickets" },
        { ar: "الفندق", en: "Hotel" },
        { ar: "الإفطار", en: "Breakfast" },
        { ar: "الجولات", en: "Tours" },
        { ar: "قائد رحلة بحريني", en: "Bahraini trip leader" },
      ],
    },
    tiers: [{ label: d(8), bhd: 259, sar: 2590 }],
    perks: [
      { ar: "طيران وفندق وسط المدينة", en: "Flights and a central hotel" },
      { ar: "إفطار وجولات", en: "Breakfast and tours" },
      { ar: "قائد رحلة بحريني", en: "Bahraini trip leader" },
    ],
  },
  {
    id: "trabzon-ordu",
    cat: "tour",
    title: { ar: "طرابزون وأوردو", en: "Trabzon & Ordu" },
    sub: { ar: "فنادق 5 نجوم، 8 أيام", en: "5-star hotels, 8 days" },
    vip: true,
    tiers: [
      { label: { ar: "نوفوتيل", en: "Novotel" }, bhd: 339, sar: 3390 },
      { label: { ar: "زورلو", en: "Zorlu" }, bhd: 359, sar: 3590 },
    ],
    perks: [
      { ar: "طيران وفندق وإفطار", en: "Flights, hotel and breakfast" },
      { ar: "جولات وقائد رحلة بحريني", en: "Tours and a Bahraini trip leader" },
    ],
  },
  {
    id: "cairo",
    cat: "tour",
    title: { ar: "القاهرة والإسكندرية", en: "Cairo & Alexandria" },
    sub: { ar: "طيران من البحرين، فندق وسط البلد", en: "Flying from Bahrain, downtown hotel" },
    photo: "/images/cairo-historic-skyline.jpg",
    details: {
      dates: ["2026-12-12", "2026-12-15"],
      leader: { ar: "الكابتن علي مهدي", en: "Captain Ali Mahdi" },
      hotel: { ar: "فندق كيميت تحرير 4 نجوم، وسط البلد", en: "Kemet Hotel Tahrir, 4 stars, downtown" },
      flight: { ar: "طيران من البحرين", en: "Flights from Bahrain" },
      included: [
        { ar: "تذاكر الطيران", en: "Flight tickets" },
        { ar: "الفنادق", en: "Hotels" },
        { ar: "الجولات", en: "Tours" },
        { ar: "الإفطار", en: "Breakfast" },
      ],
      notes: [{ ar: "عرض إجازة العيد الوطني", en: "National Day holiday offer" }],
    },
    tiers: [
      { label: d(5), bhd: 310, sar: 3100 },
      { label: d(8), bhd: 339, sar: 3390 },
    ],
    perks: [
      { ar: "تذاكر وفندق وإفطار", en: "Tickets, hotel and breakfast" },
      { ar: "جولات وقائد رحلة بحريني", en: "Tours and a Bahraini trip leader" },
    ],
  },
  {
    id: "grand-plaza",
    cat: "madinah",
    photo: "/images/hotel-grand-plaza.jpg",
    title: { ar: "جراند بلازا بدر المقام", en: "Grand Plaza Badr Al-Maqam" },
    sub: { ar: "دقيقة واحدة عن الحرم", en: "One minute from the Haram" },
    details: {
      dates: ["2026-12-11", "2026-12-12", "2026-12-13", "2026-12-14"],
      hotel: { ar: "جراند بلازا بدر المقام، دقيقة واحدة عن الحرم", en: "Grand Plaza Badr Al-Maqam, one minute from the Haram" },
      flight: { ar: "طيران من الدمام ومتوفر من البحرين", en: "Flights from Dammam, also available from Bahrain" },
      included: [{ ar: "زيارة مسجد قباء", en: "Visit to Quba Mosque" }],
      notes: [{ ar: "الأسعار المعروضة للغرفة الرباعية", en: "Prices shown are for a quad room" }],
    },
    tiers: [
      { label: d(4), bhd: 179, sar: 1790 },
      { label: d(6), bhd: 195, sar: 1950 },
      { label: d(8), bhd: 219, sar: 2190 },
    ],
    perks: [
      { ar: "طيران من البحرين أو الدمام", en: "Flights from Bahrain or Dammam" },
      { ar: "زيارات مثل مسجد قباء", en: "Visits such as Quba Mosque" },
    ],
  },
  {
    id: "madinah-vip",
    cat: "madinah",
    photo: "/images/hotel-anwar.jpg",
    title: { ar: "باقة VIP", en: "VIP package" },
    sub: { ar: "ميسان الحارثية · أنوار المدينة موفنبيك", en: "Misan Al Haritha · Anwar Al Madinah Movenpick" },
    vip: true,
    tiers: [
      { label: d(4), bhd: 219, sar: 2190 },
      { label: d(5), bhd: 245, sar: 2450 },
      { label: d(6), bhd: 269, sar: 2690 },
    ],
    perks: [
      { ar: "فنادق فاخرة قريبة من الحرم", en: "Premium hotels near the Haram" },
      { ar: "زيارات وبرنامج مرافق", en: "Visits and an accompanying programme" },
    ],
  },
];
