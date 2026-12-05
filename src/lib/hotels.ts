import type { Bilingual } from "./travel-content";

export type Hotel = { id: string; city: Bilingual; name: Bilingual; stars?: number; note: Bilingual; photo?: string; vip?: boolean };

export const hotels: Hotel[] = [
  { id: "nakin", city: { ar: "مشهد المقدسة", en: "Mashhad" }, name: { ar: "فندق نكين", en: "Nakin Hotel" }, stars: 5, vip: true, photo: "/images/hotel-nakin.jpg", note: { ar: "من أرقى وأقرب فنادق مشهد، شارع الشيرازي، 3 دقائق عن الحرم", en: "One of Mashhad's finest, Shirazi Street, 3 minutes from the Haram" } },
  { id: "omid", city: { ar: "مشهد المقدسة", en: "Mashhad" }, name: { ar: "فندق أوميد", en: "Omid Hotel" }, stars: 4, photo: "/images/hotel-omid.jpg", note: { ar: "شارع الشيرازي، دقيقة واحدة عن الحرم مع إطلالة مباشرة عليه", en: "Shirazi Street, one minute from the Haram with a direct view" } },
  { id: "grand-plaza", photo: "/images/hotel-grand-plaza.jpg", city: { ar: "المدينة المنورة", en: "Madinah" }, name: { ar: "جراند بلازا بدر المقام", en: "Grand Plaza Badr Al-Maqam" }, note: { ar: "دقيقة واحدة عن الحرم النبوي", en: "One minute from the Prophet's Mosque" } },
  { id: "misan", photo: "/images/hotel-misan.jpg", city: { ar: "المدينة المنورة", en: "Madinah" }, name: { ar: "ميسان الحارثية", en: "Misan Al Haritha" }, vip: true, note: { ar: "ضمن باقات VIP", en: "Part of the VIP packages" } },
  { id: "anwar", photo: "/images/hotel-anwar.jpg", city: { ar: "المدينة المنورة", en: "Madinah" }, name: { ar: "أنوار المدينة موفنبيك", en: "Anwar Al Madinah Movenpick" }, vip: true, note: { ar: "ضمن باقات VIP", en: "Part of the VIP packages" } },
  { id: "kemet", photo: "/images/hotel-kemet.jpg", city: { ar: "القاهرة", en: "Cairo" }, name: { ar: "كيميت تحرير", en: "Kemet Hotel Tahrir" }, stars: 4, note: { ar: "في وسط البلد", en: "In downtown Cairo" } },
  { id: "novotel", city: { ar: "طرابزون وأوردو", en: "Trabzon & Ordu" }, name: { ar: "نوفوتيل · زورلو", en: "Novotel · Zorlu" }, stars: 5, note: { ar: "فنادق 5 نجوم ضمن باقة VIP", en: "5-star hotels in the VIP package" } },
];
