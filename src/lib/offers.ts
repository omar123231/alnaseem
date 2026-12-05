import type { Bilingual } from "./travel-content";

export type Tier = { label: Bilingual; bhd: number; sar: number };
export type Offer = {
  id: string;
  cat: "tour" | "madinah";
  title: Bilingual;
  sub: Bilingual;
  photo?: "cairo" | "coast";
  tiers: Tier[];
  perks: Bilingual[];
  vip?: boolean;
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
    title: { ar: "طرابزون", en: "Trabzon" },
    sub: { ar: "رحلات جماعية على طيران الخليج، أمتعة 46 كجم", en: "Group trips on Gulf Air, 46 kg baggage" },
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
    photo: "cairo",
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
    title: { ar: "جراند بلازا بدر المقام", en: "Grand Plaza Badr Al-Maqam" },
    sub: { ar: "دقيقة واحدة عن الحرم", en: "One minute from the Haram" },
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
    id: "shaza",
    cat: "madinah",
    title: { ar: "شذى الريان", en: "Shaza Al Rayyan" },
    sub: { ar: "4 نجوم، 3 دقائق عن الحرم", en: "4 stars, 3 minutes from the Haram" },
    tiers: [
      { label: d(4), bhd: 156, sar: 1560 },
      { label: d(6), bhd: 177, sar: 1770 },
      { label: d(8), bhd: 195, sar: 1950 },
    ],
    perks: [
      { ar: "طيران من البحرين أو الدمام", en: "Flights from Bahrain or Dammam" },
      { ar: "زيارات مثل مسجد قباء", en: "Visits such as Quba Mosque" },
    ],
  },
  {
    id: "madinah-vip",
    cat: "madinah",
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
