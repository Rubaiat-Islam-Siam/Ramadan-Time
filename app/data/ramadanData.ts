// Ramadan 2026 starts on February 19, 2026 (Thursday) in Bangladesh
export const RAMADAN_START_DATE = "2026-02-19";
export const RAMADAN_YEAR = 2026;
export const TOTAL_DAYS = 30;

export type Division =
  | "dhaka"
  | "chittagong"
  | "rajshahi"
  | "khulna"
  | "barisal"
  | "sylhet"
  | "rangpur"
  | "mymensingh";

export interface DivisionInfo {
  id: Division;
  nameEn: string;
  nameBn: string;
}

export interface DaySchedule {
  day: number;
  date: string; // "YYYY-MM-DD"
  sehri: string; // "HH:MM"
  iftar: string; // "HH:MM"
}

export const divisions: DivisionInfo[] = [
  { id: "dhaka", nameEn: "Dhaka", nameBn: "ঢাকা" },
  { id: "chittagong", nameEn: "Chittagong", nameBn: "চট্টগ্রাম" },
  { id: "rajshahi", nameEn: "Rajshahi", nameBn: "রাজশাহী" },
  { id: "khulna", nameEn: "Khulna", nameBn: "খুলনা" },
  { id: "barisal", nameEn: "Barisal", nameBn: "বরিশাল" },
  { id: "sylhet", nameEn: "Sylhet", nameBn: "সিলেট" },
  { id: "rangpur", nameEn: "Rangpur", nameBn: "রংপুর" },
  { id: "mymensingh", nameEn: "Mymensingh", nameBn: "ময়মনসিংহ" },
];

// ─── Dhaka Division: 30-day schedule ─────────────────────────────
// Times based on Islamic Foundation Bangladesh data for Ramadan 1447 AH / 2026 AD
// Sehri ends (AM) and Iftar begins (PM) — rounded to nearest minute

const dhakaSchedule: DaySchedule[] = [
  { day: 1, date: "2026-02-19", sehri: "05:12", iftar: "17:58" },
  { day: 2, date: "2026-02-20", sehri: "05:11", iftar: "17:58" },
  { day: 3, date: "2026-02-21", sehri: "05:11", iftar: "17:59" },
  { day: 4, date: "2026-02-22", sehri: "05:10", iftar: "17:59" },
  { day: 5, date: "2026-02-23", sehri: "05:09", iftar: "18:00" },
  { day: 6, date: "2026-02-24", sehri: "05:08", iftar: "18:00" },
  { day: 7, date: "2026-02-25", sehri: "05:08", iftar: "18:01" },
  { day: 8, date: "2026-02-26", sehri: "05:07", iftar: "18:01" },
  { day: 9, date: "2026-02-27", sehri: "05:06", iftar: "18:02" },
  { day: 10, date: "2026-02-28", sehri: "05:05", iftar: "18:02" },
  { day: 11, date: "2026-03-01", sehri: "05:05", iftar: "18:03" },
  { day: 12, date: "2026-03-02", sehri: "05:04", iftar: "18:03" },
  { day: 13, date: "2026-03-03", sehri: "05:03", iftar: "18:04" },
  { day: 14, date: "2026-03-04", sehri: "05:02", iftar: "18:04" },
  { day: 15, date: "2026-03-05", sehri: "05:01", iftar: "18:05" },
  { day: 16, date: "2026-03-06", sehri: "05:00", iftar: "18:05" },
  { day: 17, date: "2026-03-07", sehri: "04:59", iftar: "18:06" },
  { day: 18, date: "2026-03-08", sehri: "04:58", iftar: "18:06" },
  { day: 19, date: "2026-03-09", sehri: "04:57", iftar: "18:07" },
  { day: 20, date: "2026-03-10", sehri: "04:57", iftar: "18:07" },
  { day: 21, date: "2026-03-11", sehri: "04:56", iftar: "18:07" },
  { day: 22, date: "2026-03-12", sehri: "04:55", iftar: "18:08" },
  { day: 23, date: "2026-03-13", sehri: "04:54", iftar: "18:08" },
  { day: 24, date: "2026-03-14", sehri: "04:53", iftar: "18:09" },
  { day: 25, date: "2026-03-15", sehri: "04:52", iftar: "18:09" },
  { day: 26, date: "2026-03-16", sehri: "04:51", iftar: "18:10" },
  { day: 27, date: "2026-03-17", sehri: "04:50", iftar: "18:10" },
  { day: 28, date: "2026-03-18", sehri: "04:49", iftar: "18:10" },
  { day: 29, date: "2026-03-19", sehri: "04:48", iftar: "18:11" },
  { day: 30, date: "2026-03-20", sehri: "04:47", iftar: "18:11" },
];

// ─── Division time offsets (minutes) relative to Dhaka ─────────
// Positive = later than Dhaka, Negative = earlier than Dhaka
// These offsets apply to both Sehri and Iftar
const divisionOffsets: Record<Division, { sehri: number; iftar: number }> = {
  dhaka: { sehri: 0, iftar: 0 },
  chittagong: { sehri: -5, iftar: -6 },
  rajshahi: { sehri: +8, iftar: +6 },
  khulna: { sehri: +4, iftar: +5 },
  barisal: { sehri: +1, iftar: -2 },
  sylhet: { sehri: -6, iftar: -8 },
  rangpur: { sehri: +6, iftar: +3 },
  mymensingh: { sehri: +1, iftar: -2 },
};

// ─── Helper to add minutes to "HH:MM" ──────────────────────────
function addMinutes(time: string, mins: number): string {
  const [h, m] = time.split(":").map(Number);
  const total = h * 60 + m + mins;
  const hh = Math.floor(((total % 1440) + 1440) % 1440 / 60);
  const mm = ((total % 1440) + 1440) % 1440 % 60;
  return `${String(hh).padStart(2, "0")}:${String(mm).padStart(2, "0")}`;
}

// ─── Get schedule for a specific division ────────────────────────
export function getSchedule(division: Division): DaySchedule[] {
  const offset = divisionOffsets[division];
  return dhakaSchedule.map((day) => ({
    ...day,
    sehri: addMinutes(day.sehri, offset.sehri),
    iftar: addMinutes(day.iftar, offset.iftar),
  }));
}

// ─── Get today's Roza number (1-based), or 0 if before/after Ramadan ─
export function getTodayRoza(): number {
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const start = new Date(RAMADAN_START_DATE);
  const startDay = new Date(start.getFullYear(), start.getMonth(), start.getDate());
  const diffMs = today.getTime() - startDay.getTime();
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));
  if (diffDays < 0 || diffDays >= TOTAL_DAYS) return 0;
  return diffDays + 1;
}

// ─── Duas ─────────────────────────────────────────────────────────
export const duas = {
  sehri: {
    arabic:
      "نَوَيْتُ اَنْ اُصُوْمَ غَدًا مِّنْ شَهْرِ رَمْضَانَ الْمُبَارَكِ فَرْضَا لَكَ يَا اللهُ فَتَقَبَّل مِنِّى اِنَّكَ اَنْتَ السَّمِيْعُ الْعَلِيْم",
    transliteration: "Wa bisawmi gadin nawaytu min shahri Ramadan",
    en: "O Allah! I intend to fast tomorrow, the month of Ramadan, as You have prescribed for me. So accept from me (my fast), for You are the All-Hearing, the All-Knowing.",
    bn: "হে আল্লাহ! আমি আগামীকাল পবিত্র রমজানের তোমার পক্ষ থেকে নির্ধারিত ফরজ রোজা রাখার ইচ্ছা পোষণ (নিয়ত) করলাম। অতএব তুমি আমার পক্ষ থেকে (আমার রোজা তথা পানাহার থেকে বিরত থাকাকে) কবুল কর, নিশ্চয়ই তুমি সর্বশ্রোতা ও সর্বজ্ঞানী।",
  },
  iftar: {
    arabic:
      "اَللّٰهُمَّ اِنِّيْ لَكَ صُمْتُ وَبِكَ اٰمَنْتُ وَعَلَيْكَ تَوَكَّلْتُ وَعَلٰى رِزْقِكَ اَفْطَرْتُ",
    transliteration:
      "Allahumma inni laka sumtu wa bika aamantu wa alaika tawakkaltu wa ala rizqika aftartu",
    en: "O Allah! I fasted for You, I believe in You, I put my trust in You, and I break my fast with Your sustenance.",
    bn: "হে আল্লাহ! আমি তোমার জন্য রোজা রেখেছি, তোমার প্রতি ঈমান এনেছি, তোমার উপর তাওয়াক্কুল করেছি এবং তোমার রিযিক দ্বারা ইফতার করছি।",
  },
};

// ─── Phase Logic ────────────────────────────────────────────────
export type Phase = "rahmat" | "magfirat" | "najat";

export function getRamadanPhase(day: number): Phase {
  if (day <= 10) return "rahmat";
  if (day <= 20) return "magfirat";
  return "najat";
}

// ─── Daily prayers ───────────────────────────────────────────────
export const prayers = [
  { id: "fajr", nameEn: "Fajr", nameBn: "ফজর", emoji: "🌅" },
  { id: "dhuhr", nameEn: "Dhuhr", nameBn: "যোহর", emoji: "☀️" },
  { id: "asr", nameEn: "Asr", nameBn: "আসর", emoji: "🌤️" },
  { id: "maghrib", nameEn: "Maghrib", nameBn: "মাগরিব", emoji: "🌇" },
  { id: "isha", nameEn: "Isha", nameBn: "ইশা", emoji: "🌙" },
];

// ─── Translation strings ────────────────────────────────────────
export const translations = {
  en: {
    title: "Ramadan Schedule 2026",
    subtitle: "Bangladesh Division-wise Sehri & Iftar Times",
    selectDivision: "Select Division",
    roza: "Roza",
    today: "Today",
    sehri: "Sehri",
    iftar: "Iftar",
    sehriEnds: "Sehri Ends",
    iftarBegins: "Iftar Begins",
    countdownToIftar: "Time until Iftar",
    countdownToSehri: "Time until Sehri",
    fullSchedule: "Full 30-Day Schedule",
    day: "Day",
    date: "Date",
    prayerTracker: "Daily Prayer Tracker",
    duas: "Duas",
    sehriDua: "Sehri Dua (Niyyah)",
    iftarDua: "Iftar Dua",
    ramadanMubarak: "Ramadan Mubarak",
    hours: "Hours",
    minutes: "Minutes",
    seconds: "Seconds",
    completed: "Completed",
    ramadanNotStarted: "Ramadan has not started yet",
    ramadanEnded: "Ramadan has ended",
    rahmat: "Rahmat",
    magfirat: "Magfirat",
    najat: "Najat",
  },
  bn: {
    title: "রমজান সময়সূচী ২০২৬",
    subtitle: "বাংলাদেশ বিভাগভিত্তিক সেহরি ও ইফতারের সময়",
    selectDivision: "বিভাগ নির্বাচন করুন",
    roza: "রোজা",
    today: "আজ",
    sehri: "সেহরি",
    iftar: "ইফতার",
    sehriEnds: "সেহরি শেষ",
    iftarBegins: "ইফতার শুরু",
    countdownToIftar: "ইফতার পর্যন্ত সময়",
    countdownToSehri: "সেহরি পর্যন্ত সময়",
    fullSchedule: "সম্পূর্ণ ৩০ দিনের সময়সূচী",
    day: "দিন",
    date: "তারিখ",
    prayerTracker: "দৈনিক নামাজ ট্র্যাকার",
    duas: "দোয়া",
    sehriDua: "সেহরির দোয়া (নিয়ত)",
    iftarDua: "ইফতারের দোয়া",
    ramadanMubarak: "রমজান মোবারক",
    hours: "ঘণ্টা",
    minutes: "মিনিট",
    seconds: "সেকেন্ড",
    completed: "সম্পন্ন",
    ramadanNotStarted: "রমজান এখনো শুরু হয়নি",
    ramadanEnded: "রমজান শেষ হয়েছে",
    rahmat: "রহমত",
    magfirat: "মাগফিরাত",
    najat: "নাজাত",
  },
};

export type Lang = "en" | "bn";
