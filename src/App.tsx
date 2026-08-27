import React, { useState, useEffect, useRef } from 'react';
import {
  Compass,
  Moon,
  Sun,
  Clock,
  Calendar,
  Sparkles,
  ChevronDown,
  ChevronUp,
  Sliders,
  Star,
  ShieldAlert,
  CheckCircle2,
  Info,
  Flame,
  Minus,
  Plus,
  Radio,
  Orbit,
  Scroll,
  Settings,
  Globe,
  MapPin,
  Loader2,
  Building2,
  X,
  RefreshCw,
  Search,
  Check,
  Bell,
  BellRing,
  BellOff,
  Volume2,
  VolumeX,
  Play,
  Square,
  AlertTriangle,
  CheckCheck,
  ListFilter
} from 'lucide-react';

// Crisp Owl Icon for Özel Vakitler Tab
function OwlIcon({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M12 2C7.5 2 4 5.5 4 10c0 5.5 3.5 10 8 10s8-4.5 8-10c0-4.5-3.5-8-8-8z" />
      <path d="M4.5 4.5l3.5 3.5" />
      <path d="M19.5 4.5l-3.5 3.5" />
      <circle cx="8.5" cy="10" r="2.2" />
      <circle cx="8.5" cy="10" r="0.8" fill="currentColor" />
      <circle cx="15.5" cy="10" r="2.2" />
      <circle cx="15.5" cy="10" r="0.8" fill="currentColor" />
      <path d="M12 11.5l-1 2h2z" fill="currentColor" />
      <path d="M9 16c1 .7 2 1 3 1s2-.3 3-1" />
      <path d="M9 20v2" />
      <path d="M15 20v2" />
    </svg>
  );
}

// Epic Realistic Scorpio (Qəmər-dər-Əqrəb / Scorpion & Crescent Moon) Icon
function ScorpioIcon({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="scorpioCrimson" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#fda4af" />
          <stop offset="40%" stopColor="#f43f5e" />
          <stop offset="100%" stopColor="#9f1239" />
        </linearGradient>
        <linearGradient id="scorpioMoonGlow" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#fef08a" />
          <stop offset="100%" stopColor="#eab308" />
        </linearGradient>
        <radialGradient id="venomGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#ffe4e6" />
          <stop offset="100%" stopColor="#e11d48" />
        </radialGradient>
      </defs>

      {/* Mystical Background Crescent Moon (Qamar) */}
      <path
        d="M26 6C16.6 6 9 13.6 9 23s7.6 17 17 17c3.4 0 6.6-1 9.3-2.8-6.1 1.1-11.9-3.5-11.9-10.4 0-6 4.4-11 10.2-12.1C31.2 7.1 28.7 6 26 6z"
        fill="url(#scorpioMoonGlow)"
        opacity="0.32"
      />

      {/* Realistic Scorpion Anatomy */}
      {/* Cephalothorax / Main Body Shield */}
      <path
        d="M24 15.5c-2.8 0-4.8 1.8-4.8 4.8 0 2.5 1.8 4.5 4.8 4.5 3 0 4.8-2 4.8-4.5 0-3-2-4.8-4.8-4.8z"
        fill="url(#scorpioCrimson)"
      />

      {/* Mesosoma / Segmented Torso */}
      <ellipse cx="24" cy="26.2" rx="3.8" ry="1.4" fill="url(#scorpioCrimson)" opacity="0.95" />
      <ellipse cx="24" cy="28.8" rx="3.4" ry="1.3" fill="url(#scorpioCrimson)" opacity="0.9" />
      <ellipse cx="24" cy="31.2" rx="2.9" ry="1.2" fill="url(#scorpioCrimson)" opacity="0.85" />
      <ellipse cx="24" cy="33.4" rx="2.3" ry="1.1" fill="url(#scorpioCrimson)" opacity="0.8" />

      {/* Metasoma / Segmented Arched Tail */}
      <path
        d="M24 34.5c0 2.8 1.8 5.2 4.2 5.8 2.8.7 5.8-.4 6.8-3 1-2.4.2-5.2-1.8-6.6-1.8-1.2-3.8-1.2-5-.1"
        stroke="url(#scorpioCrimson)"
        strokeWidth="2.5"
        strokeLinecap="round"
      />

      {/* Telson (Venom Bulb) & Curved Aculeus (Stinger) */}
      <path
        d="M28.2 30.8c2-1.8 4-.8 4.8 1 .7 1.6-.2 3.2-1.4 3.6"
        stroke="url(#scorpioCrimson)"
        strokeWidth="2.8"
        strokeLinecap="round"
      />
      <path
        d="M27.5 30.5l-2.8-2c-.7-.5-.2-1.6.7-1.3 1.5.4 3 1.5 3.3 2.8"
        fill="url(#venomGlow)"
        stroke="#fda4af"
        strokeWidth="0.8"
      />
      <circle cx="24.8" cy="27" r="1.3" fill="#ffffff" opacity="0.9" />

      {/* Chelae / Left Giant Pincer Claws */}
      <path
        d="M20 18c-3.2-2.2-7-1.8-9.8.8-2 2-2.4 4.8-1 7.2"
        stroke="url(#scorpioCrimson)"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M9.2 26c-1.6-2-2-5-.6-7.2 2-3.2 5.8-2.8 7.2-1.2"
        stroke="url(#scorpioCrimson)"
        strokeWidth="2"
        fill="url(#scorpioCrimson)"
        fillOpacity="0.4"
      />
      <path
        d="M7 23.2c-1.3-1.4-2-3.6-1-5.4 1.2-2.2 3.6-2.8 5-1.6"
        stroke="#fda4af"
        strokeWidth="1.8"
        strokeLinecap="round"
      />

      {/* Chelae / Right Giant Pincer Claws */}
      <path
        d="M28 18c3.2-2.2 7-1.8 9.8.8 2 2 2.4 4.8 1 7.2"
        stroke="url(#scorpioCrimson)"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M38.8 26c1.6-2 2-5 .6-7.2-2-3.2-5.8-2.8-7.2-1.2"
        stroke="url(#scorpioCrimson)"
        strokeWidth="2"
        fill="url(#scorpioCrimson)"
        fillOpacity="0.4"
      />
      <path
        d="M41 23.2c1.3-1.4 2-3.6 1-5.4-1.2-2.2-3.6-2.8-5-1.6"
        stroke="#fda4af"
        strokeWidth="1.8"
        strokeLinecap="round"
      />

      {/* 4 Pairs of Articulated Walking Legs */}
      {/* Left Legs */}
      <path d="M19.5 21.5c-3.5 1-6.2-.2-8-2.4" stroke="url(#scorpioCrimson)" strokeWidth="1.4" strokeLinecap="round" />
      <path d="M19 24.2c-3.8 1.4-7 .5-9-1.8" stroke="url(#scorpioCrimson)" strokeWidth="1.4" strokeLinecap="round" />
      <path d="M19 27c-3.8 1.8-6.8 1.4-8.8-.6" stroke="url(#scorpioCrimson)" strokeWidth="1.4" strokeLinecap="round" />
      <path d="M19.5 29.8c-3.2 2.2-5.8 2.8-7.5 1.6" stroke="url(#scorpioCrimson)" strokeWidth="1.4" strokeLinecap="round" />

      {/* Right Legs */}
      <path d="M28.5 21.5c3.5 1 6.2-.2 8-2.4" stroke="url(#scorpioCrimson)" strokeWidth="1.4" strokeLinecap="round" />
      <path d="M29 24.2c3.8 1.4 7 .5 9-1.8" stroke="url(#scorpioCrimson)" strokeWidth="1.4" strokeLinecap="round" />
      <path d="M29 27c3.8 1.8 6.8 1.4 8.8-.6" stroke="url(#scorpioCrimson)" strokeWidth="1.4" strokeLinecap="round" />
      <path d="M28.5 29.8c3.2 2.2 5.8 2.8 7.5 1.6" stroke="url(#scorpioCrimson)" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  );
}

// --- TYPE DEFINITIONS & CONSTANTS ---

const keldaniSira = [
  { ad: 'Satürn (Zühal)', gezegen: 'zuhal', symbol: '♄' },
  { ad: 'Jüpiter (Müşteri)', gezegen: 'musteri', symbol: '♃' },
  { ad: 'Mars (Merih)', gezegen: 'merih', symbol: '♂' },
  { ad: 'Güneş (Şems)', gezegen: 'sems', symbol: '☉' },
  { ad: 'Venüs (Zühre)', gezegen: 'zuhre', symbol: '♀' },
  { ad: 'Merkür (Utarit)', gezegen: 'utarid', symbol: '☿' },
  { ad: 'Ay (Kamer)', gezegen: 'kamer', symbol: '☽' }
];

const gunIlksaatIndeks: Record<string, number> = {
  pazar: 3,
  pazartesi: 6,
  sali: 2,
  carsamba: 5,
  persembe: 1,
  cuma: 4,
  cumartesi: 0
};

const gunGezegenleri: Record<string, { ad: string; arapca: string; sembol: string }> = {
  pazar: { ad: 'Güneş', arapca: 'Şems', sembol: '☉' },
  pazartesi: { ad: 'Ay', arapca: 'Kamer', sembol: '☽' },
  sali: { ad: 'Mars', arapca: 'Merih', sembol: '♂' },
  carsamba: { ad: 'Merkür', arapca: 'Utarit', sembol: '☿' },
  persembe: { ad: 'Jüpiter', arapca: 'Müşteri', sembol: '♃' },
  cuma: { ad: 'Venüs', arapca: 'Zühre', sembol: '♀' },
  cumartesi: { ad: 'Satürn', arapca: 'Zuhal', sembol: '♄' }
};

const geceIlksaatIndeks: Record<string, number> = {
  pazar: 5,     // Utarid (Merkür) - Cumartesi Akşam Ezanından sonra başlayan Pazar Gecesi 1. Saat
  pazartesi: 1, // Müşteri (Jüpiter) - Pazar Akşam Ezanından sonra başlayan Pazartesi Gecesi 1. Saat
  sali: 4,      // Zühre (Venüs) - Pazartesi Akşam Ezanından sonra başlayan Salı Gecesi 1. Saat
  carsamba: 0,  // Zuhal (Satürn) - Salı Akşam Ezanından sonra başlayan Çarşamba Gecesi 1. Saat
  persembe: 3,  // Şems (Güneş) - Çarşamba Akşam Ezanından sonra başlayan Perşembe Gecesi 1. Saat
  cuma: 6,      // Kamer (Ay) - Perşembe Akşam Ezanından sonra başlayan Cuma Gecesi 1. Saat
  cumartesi: 2  // Merih (Mars) - Cuma Akşam Ezanından sonra başlayan Cumartesi Gecesi 1. Saat
};

const geceGunuAdlari: Record<string, string> = {
  pazar: 'Pazar Gecesi',
  pazartesi: 'Pazartesi Gecesi',
  sali: 'Salı Gecesi',
  carsamba: 'Çarşamba Gecesi',
  persembe: 'Perşembe Gecesi',
  cuma: 'Cuma Gecesi',
  cumartesi: 'Cumartesi Gecesi'
};

const oncekiGunAdlari: Record<string, string> = {
  pazar: 'Cumartesi',
  pazartesi: 'Pazar',
  sali: 'Pazartesi',
  carsamba: 'Salı',
  persembe: 'Çarşamba',
  cuma: 'Perşembe',
  cumartesi: 'Cuma'
};

const gezegenBuhurlari: Record<string, string> = {
  pazar: 'Senderus (sandaruk) ve Misk',
  pazartesi: 'Lübân-ı zeker (Akgünlük)',
  sali: 'Kust ve topalak kabuğu',
  carsamba: 'Muklil ezrak',
  persembe: 'Sandal-ı asfer (sarı sandal ağacı)',
  cuma: 'Ud ağacı ve Mastaki (damla sakızı)',
  cumartesi: 'Meyatü saile (sıvı meya / storax)'
};

const veriTabani: Record<string, { gunduzSaid: string; gunduzNahis: string; geceSaid: string; geceNahis: string }> = {
  pazar: {
    gunduzSaid: "1. Şems Saati: Said (İyi). Sevgi, Muhabbet, Aşk için iyidir.\n3. Utarid Saati: Said tir. İş ve makamda yükselmek için.\n6. Müşteri Saati: Said dir. Tüm hayırlı ve iyi işler için.\n8. Şems Saati: Said dir. Her tür hayırlı işler için.\n9. Zühre Saati: Said dir. Sevgi, Aşk ve Muhabbet için.\n10. Utarid Saati: Said dir. Hayırlı her iş için.\n11. Kamer Saati: Said dir. Hayırlı işler için.",
    gunduzNahis: "2. Zühre Saati: Nahıs (kötü) ve uğursuz saattir.\n4. Kamer Saati: Nahıs dır. Alışveriş, yolculuk yapmak iyi değildir.\n5. Zuhal Saati: Nahıs dır. Kin düşmanlık ve şer işler için.\n7. Merih Saati: Nahıs dır. Hiç bir iş yapılmaz.\n12. Zuhal Saati: Nahıs dır. Düşmanlık için.",
    geceSaid: "1. Utarid Saati: Said, Sevgi muhabbet için.\n4. Müşteri Saati: Said, Her türlü iyi işler için.\n6. Şems Saati: Said, Yolculuğa çıkmak ve iyi işler için.\n7. Zühre Saati: Said, İyi işler için.\n8. Utarid Saati: Said, Cin daveti, Büyü iptali için.\n10. Zuhal Saati: Said, Hacet ve dilek talepleri için.\n11. Müşteri Saati: Said, Hayırlı işler için.",
    geceNahis: "2. Kamer Saati: Nahıs, Bir ameliyye yapılmaz.\n3. Zuhal Saati: Nahıs, Şer işler Hastalık verme, düşmanlık için.\n5. Merih Saati: Nahıs, Her türlü kötülük içindir.\n9. Kamer Saati: Nahıs, Hiç bir iş yapılamaması lazım.\n12. Merih Saati: Nahıs, Kötülük ve fenalıklar için."
  },
  pazartesi: {
    gunduzSaid: "1. Kamer Saati: Said dir, Sevgi ve muhabbet için.\n2. Zuhal Saati: Said dir, Yolculuğa çıkmak diğer ihtiyaçlar için.\n3. Müşteri Saati: Said dir, Dargınları barıştırma, sevgi, aşk için.\n5. Şems Saati: Said dir, İyi, Güzel işler için.\n6. Zühre Saati: Said dir, Her türlü iyi işler için.\n7. Utarid Saati: Said ve Nahıs dır, Kötülükleri engellemek için.\n8. Kamer Saati: Said dir, Hayırlı işler için.\n9. Zuhal Saati: Said dir, Kötü alışkanlıklardan vazgeçirmek için.\n10. Müşteri Saati: Said dir, İnsanların iyiliğine yapılacak işler için.\n12. Şems Saati: Said dir, Aile içi huzur, sevgi, muhabbet için.",
    gunduzNahis: "4. Merih Saati: Nahıs dır, Kötü ve şer işler için.\n11. Merih Saati: Nahıs dır, Kin ve düşmanlık için.",
    geceSaid: "1. Müşteri Saati: Said, Hayır ve muhabbet için.\n3. Şems Saati: Said, Devlet büyükleri ve dilek talepleri için.\n4. Zühre Saati: Said, Sevgi, aşk ve muhabbet için.\n5. Utarid Saati: Said, Rızık ve ticaret celbi için.\n7. Zuhal Saati: Said, Şifa ve hayırlı işler için.\n8. Müşteri Saati: Said, Her türlü hayırlı amel için.\n10. Şems Saati: Said, Muhabbet ve itibar için.\n11. Zühre Saati: Said, Sevgi ve muhabbet için.\n12. Utarid Saati: Said, Hacet talepleri için.",
    geceNahis: "2. Merih Saati: Nahıs, Şer işler ve düşmanlık için.\n6. Kamer Saati: Nahıs, Bir amel yapılmaz.\n9. Merih Saati: Nahıs, Kötü ve şer işler için."
  },
  sali: {
    gunduzSaid: "3. Zühre Saati: Said, Sevgi, muhabbet, Aşk için.\n4. Utarid Saati: Said, Rızık celbi, Müşteri çekmek için.\n7. Müşteri Saati: Said, Sevgi ve muhabbet için.\n9. Şems Saati: Said, Sevgi, Muhabbet için.",
    gunduzNahis: "1. Merih Saati: Nahıs, Şer işler için.\n2. Şems Saati: Nahıs, Hiç bir şey yapmamak iyidir.\n5. Kamer Saati: Nahıs, Hiç bir ameliyye yapılmaz.\n6. Zuhal Saati: Nahıs, Kötü ve şer işler için.\n8. Merih Saati: Nahıs, İntikam alma, Borç ödetmek için.\n10. Zühre Saati: Nahıs, Hiç bir iş yapılmaz.\n11. Utarid Saati: Nahıs, Ayırmak, intikam için.\n12. Kamer Saati: Nahıs, Ayırmak, kin, nefret için.",
    geceSaid: "1. Zühre Saati: Said, Sevgi, muhabbet, Aşk için.\n2. Utarid Saati: Said, Rızık celbi, Müşteri çekmek için.\n5. Müşteri Saati: Said, Sevgi ve hayır işleri için.\n7. Şems Saati: Said, İtibar ve duâlar için.\n8. Zühre Saati: Said, Muhabbet için.\n9. Utarid Saati: Said, Hayırlı talepler için.\n12. Müşteri Saati: Said, Hayırlı işler için.",
    geceNahis: "3. Kamer Saati: Nahıs, Hiç bir ameliyye yapılmaz.\n4. Zuhal Saati: Nahıs, Kötü ve şer işler için.\n6. Merih Saati: Nahıs, Şer işler için.\n10. Kamer Saati: Nahıs, Hiç bir şey yapılmaması lazım.\n11. Zuhal Saati: Nahıs, Kin ve nefret için."
  },
  carsamba: {
    gunduzSaid: "1. Utarid Saati: Said, Sevgi muhabbet için.\n4. Müşteri Saati: Said, Her türlü iyi işler için.\n6. Şems Saati: Said, Yolculuğa çıkmak ve iyi işler için.\n7. Zühre Saati: Said, İyi işler için.\n8. Utarid Saati: Said, Cin daveti, Büyü iptali için.\n10. Zuhal Saati: Said, Hacet ve dilek talepleri için.\n11. Müşteri Saati: Said, Hayırlı işler için.",
    gunduzNahis: "2. Kamer Saati: Nahıs, Bir ameliyye yapılmaz.\n3. Zuhal Saati: Nahıs, Şer işler Hastalık verme, düşmanlık için.\n5. Merih Saati: Nahıs, Her türlü kötülük içindir.\n9. Kamer Saati: Nahıs, Hiç bir iş yapılamaması lazım.\n12. Merih Saati: Nahıs, Kötülük ve fenalıklar için.",
    geceSaid: "2. Müşteri Saati: Said, Sulh, sevgi ve muhabbet için.\n4. Şems Saati: Said, Devlet erkanından hacet kabulü için.\n5. Zühre Saati: Said, Hayır ameller ve sevgi için.\n6. Utarid Saati: Said, Rızık ve hacet talebi için.\n9. Müşteri Saati: Said, Her türlü hayır işler için.\n11. Şems Saati: Said, Ailevi muhabbet ve sevgi için.\n12. Zühre Saati: Said, İyi ve güzel ameller için.",
    geceNahis: "1. Zuhal Saati: Nahıs, Şer işler için.\n3. Merih Saati: Nahıs, Düşmanlık ve fitne için.\n7. Kamer Saati: Nahıs, Bir ameliyye yapılmaz.\n8. Zuhal Saati: Nahıs, Hastalık ve buğz için.\n10. Merih Saati: Nahıs, Şer ameller için."
  },
  persembe: {
    gunduzSaid: "1. Müşteri Saati: Said, Rızık celbi, Bereket, kısmet için.\n3. Şems Saati: Said, Duâ lar için.\n4. Zühre Saati: Said, Sevgi, muhabbet temini için.\n5. Utarid Saati: Said, Sıcaklık, rızık, kaçanı getirmek için.\n6. Kamer Saati: Said, Hayırlı işler için.\n7. Zuhal Saati: Said, Hastalıklara şifa için.\n8. Müşteri Saati: Said, Müşteri celbi Rızık için.\n9. Merih Saati: Hakim, Savcı gibi kişilerden talep için.\n10. Şems Saati: Said, Talepler için.\n11. Zühre Saati: Said, Sevgi, muhabbet temini için.",
    gunduzNahis: "2. Merih Saati: Nahıs, Hiç bir amel yapılamaz.\n12. Utarid Saati: Nahıs, Bir şey yapılmaz.",
    geceSaid: "1. Şems Saati: Said, Duâ ve hacet talepleri için.\n2. Zühre Saati: Said, Sevgi, aşk ve muhabbet için.\n3. Utarid Saati: Said, Rızık celbi ve bereket için.\n6. Müşteri Saati: Said, Her türlü hayırlı amel için.\n8. Şems Saati: Said, İtibar ve duâlar için.\n9. Zühre Saati: Said, Sevgi ve muhabbet için.\n10. Utarid Saati: Said, Hayırlı hacetler için.",
    geceNahis: "4. Kamer Saati: Nahıs, Hiç bir amel yapılmaz.\n5. Zuhal Saati: Nahıs, Şer ve hastalık amelleri için.\n7. Merih Saati: Nahıs, Kötülük ve düşmanlık için.\n11. Kamer Saati: Nahıs, Bir şey yapılmaması lazım.\n12. Zuhal Saati: Nahıs, Düşmanlık ve ayrılık için."
  },
  cuma: {
    gunduzSaid: "1. Zühre Saati: Said, Sevgi ve muhabbet için.\n2. Utarid Saati: Said, Her türlü iyi işler için.\n4. Zuhal Saati: Said, Şifa için.\n5. Müşteri Saati: Said, Talep edilen hacetler için.\n6. Merih Saati: Said, Dilek ve dualar için.\n7. Şems Saati: Said, Aile içi huzur için.\n8. Zühre Saati: Said, Her türlü hayırlı iş için.\n9. Utarid Saati: Said, Yolculuğa çıkmak, Güzel Duâ lar için.\n10. Kamer Saati: Said, Hayırlı dilek ve maksatlar için.\n11. Zuhal Saati: Said, Her türlü iyi işler için.\n12. Müşteri Saati: Said, Hayırlı talep ve isteklere ulaşmak için.",
    gunduzNahis: "3. Kamer Saati: Nahıs, Bir şey yapılmaz.",
    geceSaid: "3. Müşteri Saati: Said, Bereket, rızık ve hacetler için.\n5. Şems Saati: Said, İtibar ve makam talepleri için.\n6. Zühre Saati: Said, Sevgi, muhabbet ve hayır için.\n7. Utarid Saati: Said, Yolculuk ve duâlar için.\n10. Müşteri Saati: Said, Her türlü hayırlı amel için.\n12. Şems Saati: Said, Ailevi huzur ve muhabbet için.",
    geceNahis: "1. Kamer Saati: Nahıs, Bir şey yapılmaması lazım.\n2. Zuhal Saati: Nahıs, Şer ve düşmanlık için.\n4. Merih Saati: Nahıs, Kötülük ve niza için.\n8. Kamer Saati: Nahıs, Bir amel yapılmaz.\n9. Zuhal Saati: Nahıs, Kin ve düşmanlık için.\n11. Merih Saati: Nahıs, Şer işler için."
  },
  cumartesi: {
    gunduzSaid: "1. Zuhal Saati: Said, Muhabbet, Sevgi, aşk için.\n2. Müşteri Saati: Said, Aile ler arası mutluluk için.\n4. Şems Saati: Said, Devlet büyüklerinden hacet için.\n5. Zuhal Saati: Said, Her türlü iyi işler için.\n6. Utarid Saati: Said, Rızık celbi, Müşteri çekmek için.\n8. Zuhal Saati: Said, Şifa için.\n9. Müşteri Saati: Said, Her türlü hayırlı iş için.\n11. Şems Saati: Said, Muhabbet, Sevgi Aşk için.\n12. Zühre Saati: Said, İyi işler için uygundur.",
    gunduzNahis: "3. Merih Saati: Kin düşmanlık için.\n7. Kamer Saati: Nahıs, Hiç bir iş yapmamak lazım.\n10. Merih Saati: Nahıs, Kötü ve Şer işler için.",
    geceSaid: "2. Şems Saati: Said, Makam ve hacet talepleri için.\n3. Zühre Saati: Said, Sevgi ve muhabbet için.\n4. Utarid Saati: Said, Ticaret ve rızık için.\n7. Müşteri Saati: Said, Her türlü hayırlı iş için.\n9. Şems Saati: Said, Muhabbet ve itibar için.\n10. Zühre Saati: Said, Sevgi ve aşk için.\n11. Utarid Saati: Said, Hayırlı maksatlar için.",
    geceNahis: "1. Merih Saati: Nahıs, Şer işler ve niza için.\n5. Kamer Saati: Nahıs, Bir amel yapılmaz.\n6. Zuhal Saati: Nahıs, Kin ve düşmanlık için.\n8. Merih Saati: Nahıs, Düşmanlık ve fenalıklar için.\n12. Kamer Saati: Nahıs, Hiç bir iş yapılmaması lazım."
  }
};

const hicriAylarListesi: Record<number, string> = {
  1: "Muharrem", 2: "Sefer", 3: "Rebiülevvel", 4: "Rebiülahir",
  5: "Cemaziyelevvel", 6: "Cemaziyelahir", 7: "Recep", 8: "Şaban",
  9: "Ramazan", 10: "Şevval", 11: "Zilkade", 12: "Zilhicce"
};

export interface CalculationMethod {
  id: number;
  name: string;
  subTitle: string;
  country: string;
}

export const HESAPLAMA_METODLARI: CalculationMethod[] = [
  {
    id: 0,
    name: 'Qum Leva müəssisəsi, Cəfəri (12 imami)',
    subTitle: 'Leva Tədqiqat İnstitutu, Qum (Cəfəri / Şiə)',
    country: 'İran / Qum'
  },
  {
    id: 1,
    name: 'Karaçi İslam Elmləri Universiteti',
    subTitle: 'University of Islamic Sciences, Karachi (Hənəfi)',
    country: 'Pakistan'
  },
  {
    id: 2,
    name: 'Şimali Amerika İslam Cəmiyyəti',
    subTitle: 'Islamic Society of North America (ISNA)',
    country: 'ABŞ / Kanada'
  },
  {
    id: 3,
    name: 'Müsəlman dünya liqası, Səudiyyə Ərəbistanı',
    subTitle: 'Muslim World League (MWL)',
    country: 'Səudiyyə Ərəbistanı'
  },
  {
    id: 4,
    name: 'Ummul-Qura Universiteti, Məkkə',
    subTitle: 'Umm Al-Qura University, Makkah',
    country: 'Məkkə, Səudiyyə Ərəbistanı'
  },
  {
    id: 5,
    name: 'Misir Baş Tədqiqat Təşkilatı',
    subTitle: 'Egyptian General Authority of Survey',
    country: 'Misir'
  },
  {
    id: 7,
    name: 'Geofizika İnstitutu, Tehran Universiteti',
    subTitle: 'Institute of Geophysics, University of Tehran',
    country: 'Tehran, İran'
  },
  {
    id: 13,
    name: 'Türkiyə Diyanət İşləri Başqanlığı',
    subTitle: 'Diyanet İşleri Başkanlığı',
    country: 'Türkiyə'
  }
];

export const POPULER_OLKELER: Record<string, string[]> = {
  'Azərbaycan': ['Bakı', 'Gəncə', 'Sumqayıt', 'Naxçıvan', 'Şəki', 'Mingəçevir', 'Lənkəran', 'Xırdalan', 'Şirvan', 'Quba', 'Qusar', 'Zaqatala', 'Şamaxı', 'Bərdə', 'Ağdam', 'Xankəndi', 'Şuşa', 'Qəbələ'],
  'Türkiyə': ['İstanbul', 'Ankara', 'İzmir', 'Bursa', 'Antalya', 'Adana', 'Konya', 'Trabzon', 'Diyarbakır', 'Gaziantep', 'Erzurum', 'Kayseri', 'Samsun', 'Mersin', 'Şanlıurfa', 'Van', 'Iğdır'],
  'Rusiya': ['Moskva', 'Sankt-Peterburq', 'Kazan', 'Mahaçqala', 'Dərbənd', 'Ufa', 'Samara', 'Novosibirsk', 'Yekaterinburq', 'Krasnodar', 'Tümen', 'Surgut', 'Həştərxan'],
  'İran': ['Təbriz', 'Tehran', 'Qum', 'Məşhəd', 'İsfahan', 'Ərdəbil', 'Urmiya', 'Zəncan', 'Xoy', 'Marağa'],
  'İraq': ['Bağdad', 'Nəcəf', 'Kərbəla', 'Bəsrə', 'Ərbil', 'Kərkük', 'Samarra', 'Mosul'],
  'Səudiyyə Ərəbistanı': ['Məkkə', 'Mədinə', 'Ər-Riyad', 'Ciddə', 'Dammam'],
  'Gürcüstan': ['Tbilisi', 'Batumi', 'Marneuli', 'Rustavi', 'Qardabani'],
  'Almaniya': ['Berlin', 'Köln', 'Frankfurt', 'Münhen', 'Hamburq', 'Düsseldorf', 'Ştutqart'],
  'Böyük Britaniya': ['London', 'Birmingem', 'Mançester', 'Qlazqo', 'Lids'],
  'ABŞ': ['Nyu-York', 'Çikaqo', 'Los-Anceles', 'Hyuston', 'Vaşinqton', 'Mayami']
};

// Helper: Format seconds to HH:MM
function formatSnToSaat(snVal: number): string {
  let totalM = Math.floor(snVal / 60);
  if (totalM < 0) totalM += 24 * 60;
  let h = Math.floor(totalM / 60) % 24;
  let m = totalM % 60;
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
}

// --- BİLDİRİM & SİNYAL SESLERİ SİSTEMİ (WEB AUDIO API SYNTHESIZER) ---
export interface NotificationSettings {
  enabled: boolean;
  soundEnabled: boolean;
  soundType: 'sinyal_klasik' | 'sinyal_pulse' | 'sinyal_ezan' | 'sinyal_tibetan';
  repeatMode: 'count' | 'continuous';
  repeatCount: number; // 1, 2, 3, 5, 10
  browserNotifications: boolean;
  // 17 Vakit & Gezegen Saati Bildirimi
  planetaryHours: boolean;   // Gezegen Saati Girişi Bildirimi (Hangi Gezegen Saatinin Girdiği)
  fajrTolerance: boolean;    // 1. İmsak Toleransı (Sabah Ezanı)
  sunrise: boolean;          // 2. Gün Doğumu
  dhuhr: boolean;            // 3. Zöhr Namazı
  asr: boolean;              // 4. Əsr Namazı
  sunset: boolean;           // 5. Güneş Batımı
  maghrib: boolean;          // 6. Akşam Ezanı
  midnight: boolean;         // 7. Gece Yarısı
  ricalulGayb: boolean;      // 8. Ricalül Gayb Yönü (Derecesiyle)
  israk: boolean;            // 9. İşrak Vakti (Sabah Kerahet Çıkışı)
  istiva: boolean;           // 10. İstiva / Zeval Vakti (Öğle Öncesi Kerahet)
  gurub: boolean;            // 11. Gurub Vakti (Akşam Keraheti)
  geceSonCeyrek: boolean;    // 12. Gecenin Son 1/4 Vakti (Dua & İcabet Vakti)
  seher: boolean;            // 13. Seher & Teheccüd Vakti (İmsak Öncesi)
  seriGeceYarisi: boolean;   // 14. Şer'i Gece Yarısı Vakti
  scorpioEntry: boolean;     // 15. ⏳ Akrep Burcuna Girişi
  scorpioExit: boolean;      // 16. ✨ Ayın Akrep Burcundan Çıkışı
}

const DEFAULT_NOTIFICATIONS: NotificationSettings = {
  enabled: true,
  soundEnabled: true,
  soundType: 'sinyal_klasik',
  repeatMode: 'continuous', // Kullanıcı durdurana kadar ve ya sinyal sayısı
  repeatCount: 3,
  browserNotifications: false,
  planetaryHours: true,
  fajrTolerance: true,
  sunrise: true,
  dhuhr: true,
  asr: true,
  sunset: true,
  maghrib: true,
  midnight: true,
  ricalulGayb: true,
  israk: true,
  istiva: true,
  gurub: true,
  geceSonCeyrek: true,
  seher: true,
  seriGeceYarisi: true,
  scorpioEntry: true,
  scorpioExit: true
};

class SignalAudioEngine {
  private ctx: AudioContext | null = null;
  private isLooping = false;
  private timerId: any = null;
  private onStopCallback: (() => void) | null = null;

  private initCtx(): AudioContext | null {
    try {
      if (!this.ctx) {
        const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
        if (AudioCtx) {
          this.ctx = new AudioCtx();
        }
      }
      if (this.ctx && this.ctx.state === 'suspended') {
        this.ctx.resume().catch(() => {});
      }
      return this.ctx;
    } catch (e) {
      console.warn('Web Audio error:', e);
      return null;
    }
  }

  playSingle(soundType: string = 'sinyal_klasik') {
    const ctx = this.initCtx();
    if (!ctx) return;
    const now = ctx.currentTime;

    try {
      if (soundType === 'sinyal_klasik') {
        // Klasik Çift Sinyal (Kristal Beep)
        [0, 0.2].forEach((offset, idx) => {
          const osc1 = ctx.createOscillator();
          const osc2 = ctx.createOscillator();
          const gain = ctx.createGain();

          osc1.type = 'sine';
          osc2.type = 'triangle';
          osc1.frequency.setValueAtTime(880 + (idx * 220), now + offset);
          osc2.frequency.setValueAtTime(1760 + (idx * 440), now + offset);

          gain.gain.setValueAtTime(0.001, now + offset);
          gain.gain.exponentialRampToValueAtTime(0.3, now + offset + 0.02);
          gain.gain.exponentialRampToValueAtTime(0.0001, now + offset + 0.17);

          osc1.connect(gain);
          osc2.connect(gain);
          gain.connect(ctx.destination);

          osc1.start(now + offset);
          osc2.start(now + offset);
          osc1.stop(now + offset + 0.18);
          osc2.stop(now + offset + 0.18);
        });
      } else if (soundType === 'sinyal_pulse') {
        // Nabız / Radar Kozmik Sinyal
        [0, 0.14, 0.28].forEach((offset) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(1046.5, now + offset);
          osc.frequency.exponentialRampToValueAtTime(1318.5, now + offset + 0.09);

          gain.gain.setValueAtTime(0.001, now + offset);
          gain.gain.exponentialRampToValueAtTime(0.32, now + offset + 0.02);
          gain.gain.exponentialRampToValueAtTime(0.0001, now + offset + 0.11);

          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start(now + offset);
          osc.stop(now + offset + 0.12);
        });
      } else if (soundType === 'sinyal_ezan') {
        // Sakinleştirici Polifonik Melodi Akoru
        const freqs = [523.25, 659.25, 783.99, 1046.5];
        freqs.forEach((freq, idx) => {
          const offset = idx * 0.16;
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(freq, now + offset);

          gain.gain.setValueAtTime(0.001, now + offset);
          gain.gain.exponentialRampToValueAtTime(0.26, now + offset + 0.03);
          gain.gain.exponentialRampToValueAtTime(0.0001, now + offset + 0.36);

          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start(now + offset);
          osc.stop(now + offset + 0.38);
        });
      } else {
        // Tibet & Resonant Gong Çanı
        const osc1 = ctx.createOscillator();
        const osc2 = ctx.createOscillator();
        const gain = ctx.createGain();
        osc1.type = 'sine';
        osc2.type = 'triangle';
        osc1.frequency.setValueAtTime(432, now);
        osc2.frequency.setValueAtTime(864, now);

        gain.gain.setValueAtTime(0.001, now);
        gain.gain.exponentialRampToValueAtTime(0.38, now + 0.04);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.9);

        osc1.connect(gain);
        osc2.connect(gain);
        gain.connect(ctx.destination);
        osc1.start(now);
        osc2.start(now);
        osc1.stop(now + 0.95);
        osc2.stop(now + 0.95);
      }
    } catch (err) {
      console.warn('Sound play error:', err);
    }
  }

  triggerLoop(soundType: string, repeatMode: 'count' | 'continuous', count: number, onStop?: () => void) {
    this.stop();
    this.isLooping = true;
    this.onStopCallback = onStop || null;

    let remaining = repeatMode === 'count' ? Math.max(1, count) : 9999999;

    const loopStep = () => {
      if (!this.isLooping || remaining <= 0) {
        this.stop();
        return;
      }
      this.playSingle(soundType);
      if (repeatMode === 'count') {
        remaining--;
        if (remaining <= 0) {
          this.timerId = setTimeout(() => {
            this.stop();
          }, 1400);
          return;
        }
      }
      this.timerId = setTimeout(loopStep, 1600);
    };

    loopStep();
  }

  stop() {
    this.isLooping = false;
    if (this.timerId) {
      clearTimeout(this.timerId);
      this.timerId = null;
    }
    if (this.onStopCallback) {
      const cb = this.onStopCallback;
      this.onStopCallback = null;
      cb();
    }
  }

  getIsPlaying() {
    return this.isLooping;
  }
}

const signalAudio = new SignalAudioEngine();

export interface ActiveAlarmInfo {
  id: string;
  title: string;
  message: string;
  time: string;
  iconType: string;
}

export default function App() {
  // --- STATES ---
  const [activeTab, setActiveTab] = useState<'ayarlar' | 'gezegen' | 'hicri' | 'rical' | 'ozel' | 'esref' | 'gunluk' | 'bildirim'>('ayarlar');

  // --- BİLDİRİM AYARLARI DURUMU (LOCAL STORAGE) ---
  const [notifConfig, setNotifConfig] = useState<NotificationSettings>(() => {
    try {
      const saved = localStorage.getItem('havas_notif_config');
      if (saved) {
        return { ...DEFAULT_NOTIFICATIONS, ...JSON.parse(saved) };
      }
    } catch (e) {
      console.warn('Failed to parse notif config:', e);
    }
    return DEFAULT_NOTIFICATIONS;
  });

  const saveNotifConfig = (newConfig: NotificationSettings) => {
    setNotifConfig(newConfig);
    try {
      localStorage.setItem('havas_notif_config', JSON.stringify(newConfig));
    } catch (e) {}
  };

  // Aktif Çalan Sinyal Alarmı & Bildirim Banner'ı
  const [activeAlarm, setActiveAlarm] = useState<ActiveAlarmInfo | null>(null);
  const [isAudioPlaying, setIsAudioPlaying] = useState<boolean>(false);
  const [browserPermStatus, setBrowserPermStatus] = useState<string>(() => {
    if (typeof window !== 'undefined' && 'Notification' in window) {
      return Notification.permission;
    }
    return 'unsupported';
  });

  // Service Worker Durumu
  const [swRegistered, setSwRegistered] = useState<boolean>(false);

  // 10 Dakikada Bir Otomatik Yenileme Motoru (600 saniye = 10 dakika)
  const AUTO_REFRESH_INTERVAL_SECONDS = 600;
  const [autoRefreshCountdown, setAutoRefreshCountdown] = useState<number>(600);
  const [autoRefreshEnabled, setAutoRefreshEnabled] = useState<boolean>(() => {
    const saved = localStorage.getItem('havas_auto_refresh_enabled');
    return saved !== null ? saved === 'true' : true; // Default: true (10 dakikada bir otomatik yenileme aktif)
  });
  const [lastAutoRefreshTime, setLastAutoRefreshTime] = useState<string>(() => {
    return localStorage.getItem('havas_last_auto_refresh_time') || new Date().toLocaleTimeString('tr-TR');
  });

  const toggleAutoRefresh = (val: boolean) => {
    setAutoRefreshEnabled(val);
    localStorage.setItem('havas_auto_refresh_enabled', String(val));
    if (val) {
      setAutoRefreshCountdown(AUTO_REFRESH_INTERVAL_SECONDS);
    }
  };

  // Service Worker Kaydı (Ekran kapalıyken ve arka planda bildirimlerin düşmesi için)
  useEffect(() => {
    if (typeof window !== 'undefined' && 'serviceWorker' in navigator) {
      navigator.serviceWorker
        .register('/sw.js', { scope: '/' })
        .then((reg) => {
          setSwRegistered(true);
          console.log('Havas ServiceWorker registered:', reg.scope);
        })
        .catch((err) => {
          console.warn('Havas ServiceWorker registration failed:', err);
        });
    }
  }, []);

  // Screen Wake Lock API (Ekranın ve timer'ın uykuya geçmesini engelleme desteği)
  const requestWakeLock = async () => {
    try {
      if (typeof navigator !== 'undefined' && 'wakeLock' in navigator) {
        await (navigator as any).wakeLock.request('screen');
      }
    } catch (e) {
      // Wake Lock might fail if tab is not focused or not allowed, ignore silently
    }
  };

  // Bildirim Geçmişi Logu
  const [notifHistory, setNotifHistory] = useState<ActiveAlarmInfo[]>(() => {
    try {
      const saved = localStorage.getItem('havas_notif_history');
      if (saved) return JSON.parse(saved);
    } catch (e) {}
    return [];
  });

  // Tetiklenen Bildirimlerin Tekrar Etmemesi İçin Set Ref (Saat:Dakika:ID bazlı)
  const triggeredRef = useRef<Set<string>>(new Set());

  // Tarayıcı Bildirim İzni İsteme Fonksiyonu
  const requestBrowserPermission = async () => {
    if (typeof window !== 'undefined' && 'Notification' in window) {
      try {
        const perm = await Notification.requestPermission();
        setBrowserPermStatus(perm);
        if (perm === 'granted') {
          saveNotifConfig({ ...notifConfig, browserNotifications: true });
        }
      } catch (e) {
        console.warn('Permission error:', e);
      }
    }
  };

  // Sinyali / Alarmı Durdur Fonksiyonu
  const handleStopAlarm = () => {
    signalAudio.stop();
    setIsAudioPlaying(false);
    setActiveAlarm(null);
  };

  // Sistem & Ekran Kapalı Bildirim Gönderici (Service Worker + Web Notification + Vibration)
  const dispatchSystemNotification = (title: string, message: string, id: string) => {
    requestWakeLock();

    // 1. Titreşim (Mobil cihazlar için)
    if (typeof navigator !== 'undefined' && 'vibrate' in navigator) {
      try {
        navigator.vibrate([400, 150, 400, 150, 600]);
      } catch (e) {}
    }

    // 2. Service Worker Bildirimi (Ekran kapalı / Kilit ekranı için en güvenilir yöntem)
    if (typeof window !== 'undefined' && 'serviceWorker' in navigator) {
      navigator.serviceWorker.ready
        .then((reg) => {
          reg.showNotification(title, {
            body: message,
            icon: '/favicon.ico',
            badge: '/favicon.ico',
            vibrate: [400, 150, 400, 150, 600],
            tag: id,
            renotify: true,
            requireInteraction: true,
            silent: false
          } as any);
        })
        .catch(() => {
          // Fallback to standard Notification if SW ready rejects
          if ('Notification' in window && Notification.permission === 'granted') {
            try {
              new Notification(title, { body: message, icon: '/favicon.ico' });
            } catch (e) {}
          }
        });
    } else if (typeof window !== 'undefined' && 'Notification' in window && Notification.permission === 'granted') {
      try {
        new Notification(title, { body: message, icon: '/favicon.ico' });
      } catch (e) {}
    }
  };

  // Test Sinyali Çalma Fonksiyonu
  const handleTestSignal = (customTitle?: string, customMsg?: string) => {
    const alertInfo: ActiveAlarmInfo = {
      id: 'test_' + Date.now(),
      title: customTitle || '🔔 Test Bildirimi & Sinyal Sesi',
      message: customMsg || 'Sinyal sesi ve bildirim sistemi ekran kapalıyken de başarıyla çalışır!',
      time: new Date().toLocaleTimeString('tr-TR'),
      iconType: 'bell'
    };

    setActiveAlarm(alertInfo);
    setIsAudioPlaying(true);

    if (notifConfig.soundEnabled) {
      signalAudio.triggerLoop(
        notifConfig.soundType,
        notifConfig.repeatMode,
        notifConfig.repeatCount,
        () => {
          setIsAudioPlaying(false);
        }
      );
    }

    if (notifConfig.browserNotifications) {
      dispatchSystemNotification(alertInfo.title, alertInfo.message, alertInfo.id);
    }
  };
  
  // Manuel Saatler (Local Storage ile saklanır)
  const [sunriseTime, setSunriseTime] = useState<string>(() => {
    return localStorage.getItem('havas_sunrise') || '06:00';
  });
  const [sunsetTime, setSunsetTime] = useState<string>(() => {
    return localStorage.getItem('havas_sunset') || '18:00';
  });
  const [maghribTime, setMaghribTime] = useState<string>(() => {
    return localStorage.getItem('havas_maghrib') || '18:15';
  });
  const [fajrTime, setFajrTime] = useState<string>(() => {
    return localStorage.getItem('havas_fajr') || '04:30';
  });
  const [fajrTolerance, setFajrTolerance] = useState<number>(() => {
    const saved = localStorage.getItem('havas_fajr_tolerance');
    return saved !== null ? Math.max(0, Math.min(25, parseInt(saved, 10) || 0)) : 0;
  });
  const [dhuhrTime, setDhuhrTime] = useState<string>(() => {
    return localStorage.getItem('havas_dhuhr') || '12:30';
  });
  const [asrTime, setAsrTime] = useState<string>(() => {
    return localStorage.getItem('havas_asr') || '16:00';
  });
  const [midnightTime, setMidnightTime] = useState<string>(() => {
    return localStorage.getItem('havas_midnight') || '00:00';
  });

  const handleSunriseChange = (val: string) => {
    setSunriseTime(val);
    localStorage.setItem('havas_sunrise', val);
  };
  const handleSunsetChange = (val: string) => {
    setSunsetTime(val);
    localStorage.setItem('havas_sunset', val);
  };
  const handleMaghribChange = (val: string) => {
    setMaghribTime(val);
    localStorage.setItem('havas_maghrib', val);
  };
  const handleFajrChange = (val: string) => {
    setFajrTime(val);
    localStorage.setItem('havas_fajr', val);
  };
  const handleFajrToleranceChange = (val: number) => {
    const clamped = Math.max(0, Math.min(25, val));
    setFajrTolerance(clamped);
    localStorage.setItem('havas_fajr_tolerance', String(clamped));
  };
  const handleDhuhrChange = (val: string) => {
    setDhuhrTime(val);
    localStorage.setItem('havas_dhuhr', val);
  };
  const handleAsrChange = (val: string) => {
    setAsrTime(val);
    localStorage.setItem('havas_asr', val);
  };
  const handleMidnightChange = (val: string) => {
    setMidnightTime(val);
    localStorage.setItem('havas_midnight', val);
  };

  // Auto Fetch Timings & University Method Modal States
  const [showAutoFetchModal, setShowAutoFetchModal] = useState<boolean>(false);
  const [selectedCountry, setSelectedCountry] = useState<string>(() => {
    return localStorage.getItem('havas_country') || 'Azərbaycan';
  });
  const [selectedCity, setSelectedCity] = useState<string>(() => {
    return localStorage.getItem('havas_city') || 'Bakı';
  });
  const [customCityInput, setCustomCityInput] = useState<string>('');
  const [selectedMethod, setSelectedMethod] = useState<number>(() => {
    const saved = localStorage.getItem('havas_calc_method');
    return saved !== null ? parseInt(saved, 10) : 0; // Default: Qum Leva müəssisəsi (Cəfəri)
  });
  const [isLoadingTimings, setIsLoadingTimings] = useState<boolean>(false);
  const [fetchStatusMessage, setFetchStatusMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  const [lastFetchedInfo, setLastFetchedInfo] = useState<string | null>(() => {
    return localStorage.getItem('havas_last_fetched_info') || null;
  });

  // Day of Week
  const [selectedGun, setSelectedGun] = useState<string>('pazar');
  const [filterSaidNahis, setFilterSaidNahis] = useState<'said' | 'nahis' | null>(null);

  // --- MANUALLY MANAGED HIJRI CALENDAR (STORED IN LOCAL STORAGE) ---
  const [hicriGun, setHicriGun] = useState<number>(() => {
    const saved = localStorage.getItem('havas_hicri_gun');
    return saved ? Math.max(1, Math.min(30, parseInt(saved, 10))) : 24;
  });
  const [hicriAy, setHicriAy] = useState<number>(() => {
    const saved = localStorage.getItem('havas_hicri_ay');
    return saved ? Math.max(1, Math.min(12, parseInt(saved, 10))) : 2; // 2 = Sefer
  });

  const handleGunChange = (newGun: number) => {
    const bounded = Math.max(1, Math.min(30, newGun || 1));
    setHicriGun(bounded);
    localStorage.setItem('havas_hicri_gun', String(bounded));
  };

  const handleAyChange = (newAy: number) => {
    const bounded = Math.max(1, Math.min(12, newAy || 1));
    setHicriAy(bounded);
    localStorage.setItem('havas_hicri_ay', String(bounded));
  };

  // --- AYIN AKREP BURCU (KAMER-DER-AKREP) GİRİŞ & ÇIKIŞ AYARLARI ---
  const [scorpioEntryDate, setScorpioEntryDate] = useState<string>(() => {
    return localStorage.getItem('havas_scorpio_entry_date') || new Date().toISOString().split('T')[0];
  });
  const [scorpioEntryTime, setScorpioEntryTime] = useState<string>(() => {
    return localStorage.getItem('havas_scorpio_entry_time') || '12:00';
  });
  const [scorpioExitDate, setScorpioExitDate] = useState<string>(() => {
    const future = new Date();
    future.setDate(future.getDate() + 2);
    return localStorage.getItem('havas_scorpio_exit_date') || future.toISOString().split('T')[0];
  });
  const [scorpioExitTime, setScorpioExitTime] = useState<string>(() => {
    return localStorage.getItem('havas_scorpio_exit_time') || '18:00';
  });
  const [scorpioTimezone, setScorpioTimezone] = useState<'local' | 'utc'>(() => {
    return (localStorage.getItem('havas_scorpio_tz') as 'local' | 'utc') || 'local';
  });

  const handleScorpioEntryDateChange = (val: string) => {
    setScorpioEntryDate(val);
    localStorage.setItem('havas_scorpio_entry_date', val);
  };
  const handleScorpioEntryTimeChange = (val: string) => {
    setScorpioEntryTime(val);
    localStorage.setItem('havas_scorpio_entry_time', val);
  };
  const handleScorpioExitDateChange = (val: string) => {
    setScorpioExitDate(val);
    localStorage.setItem('havas_scorpio_exit_date', val);
  };
  const handleScorpioExitTimeChange = (val: string) => {
    setScorpioExitTime(val);
    localStorage.setItem('havas_scorpio_exit_time', val);
  };
  const handleScorpioTimezoneChange = (val: 'local' | 'utc') => {
    setScorpioTimezone(val);
    localStorage.setItem('havas_scorpio_tz', val);
  };

  // Auto-Fetch Timings from Aladhan API
  const handleAutoFetchTimes = async (customLat?: number, customLng?: number, silent: boolean = false) => {
    if (!silent) {
      setIsLoadingTimings(true);
      setFetchStatusMessage(null);
    }
    try {
      let url = '';
      const activeCity = customCityInput.trim() || selectedCity;
      const activeCountry = selectedCountry;

      if (customLat !== undefined && customLng !== undefined) {
        const ts = Math.floor(Date.now() / 1000);
        url = `https://api.aladhan.com/v1/timings/${ts}?latitude=${customLat}&longitude=${customLng}&method=${selectedMethod}`;
      } else {
        url = `https://api.aladhan.com/v1/timingsByCity?city=${encodeURIComponent(activeCity)}&country=${encodeURIComponent(activeCountry)}&method=${selectedMethod}`;
      }

      const res = await fetch(url);
      if (!res.ok) {
        throw new Error(`API server xətası: ${res.status}`);
      }
      const json = await res.json();
      if (json && json.data && json.data.timings) {
        const timings = json.data.timings;
        const hijri = json.data.date?.hijri;

        const cleanTime = (t: string) => {
          if (!t) return '00:00';
          const m = t.match(/\b(\d{1,2}:\d{2})\b/);
          return m ? m[1].padStart(5, '0') : t.slice(0, 5);
        };

        const newFajr = cleanTime(timings.Imsak || timings.Fajr);
        const newSunrise = cleanTime(timings.Sunrise);
        const newDhuhr = cleanTime(timings.Dhuhr);
        const newAsr = cleanTime(timings.Asr);
        const newSunset = cleanTime(timings.Sunset);
        const newMaghrib = cleanTime(timings.Maghrib);
        const newMidnight = cleanTime(timings.Midnight);

        handleFajrChange(newFajr);
        handleSunriseChange(newSunrise);
        handleDhuhrChange(newDhuhr);
        handleAsrChange(newAsr);
        handleSunsetChange(newSunset);
        handleMaghribChange(newMaghrib);
        handleMidnightChange(newMidnight);

        let hijriInfoStr = '';
        if (hijri) {
          let dayNum = parseInt(hijri.day, 10);
          let monthNum = parseInt(hijri.month?.number, 10);

          // İslam qaydasına görə Hicri təqvimdə yeni gün Axşam Azanı (Məğrib) vaxtı ilə başlayır
          const now = new Date();
          const curSeconds = now.getHours() * 3600 + now.getMinutes() * 60 + now.getSeconds();
          const [mgH, mgM] = newMaghrib.split(':').map(Number);
          const mgSeconds = (mgH || 18) * 3600 + (mgM || 15) * 60;

          let isAfterMaghrib = false;
          if (curSeconds >= mgSeconds) {
            isAfterMaghrib = true;
            dayNum = dayNum + 1;
            if (dayNum > 30) {
              dayNum = 1;
              monthNum = (monthNum % 12) + 1;
            }
          }

          if (!isNaN(dayNum)) handleGunChange(dayNum);
          if (!isNaN(monthNum)) handleAyChange(monthNum);

          const monthName = hicriAylarListesi[monthNum] || hijri.month?.en || '';
          hijriInfoStr = ` (Hicri: ${dayNum} ${monthName}${isAfterMaghrib ? ' • Axşam sonrası yeni gün' : ''})`;
        }

        const methodName = HESAPLAMA_METODLARI.find(m => m.id === selectedMethod)?.name || 'Metod';
        const infoText = `${activeCity}, ${activeCountry} • ${methodName}${hijriInfoStr}`;
        setLastFetchedInfo(infoText);
        localStorage.setItem('havas_last_fetched_info', infoText);
        localStorage.setItem('havas_country', activeCountry);
        localStorage.setItem('havas_city', activeCity);
        localStorage.setItem('havas_calc_method', String(selectedMethod));

        const nowTimeStr = new Date().toLocaleTimeString('tr-TR');
        setLastAutoRefreshTime(nowTimeStr);
        localStorage.setItem('havas_last_auto_refresh_time', nowTimeStr);

        if (!silent) {
          setFetchStatusMessage({
            type: 'success',
            text: `✓ ${activeCity} üçün vaxtlar və Hicri təqvim uğurla yeniləndi!`
          });

          setTimeout(() => {
            setShowAutoFetchModal(false);
          }, 1200);
        }
      } else {
        throw new Error('Düzgün vaxt məlumatı tapılmadı.');
      }
    } catch (err: any) {
      if (!silent) {
        setFetchStatusMessage({
          type: 'error',
          text: `Məlumat alına bilmədi: ${err.message || 'Zəhmət olmasa internet əlaqənizi və şəhər adını yoxlayın.'}`
        });
      }
    } finally {
      if (!silent) {
        setIsLoadingTimings(false);
      }
    }
  };

  // GPS Geolocation Handler
  const handleGetGPSLocation = () => {
    if (!navigator.geolocation) {
      setFetchStatusMessage({ type: 'error', text: 'Cihazınızda GPS yer təyini dəstəklənmir.' });
      return;
    }
    setIsLoadingTimings(true);
    setFetchStatusMessage(null);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        handleAutoFetchTimes(pos.coords.latitude, pos.coords.longitude);
      },
      (err) => {
        setIsLoadingTimings(false);
        setFetchStatusMessage({ type: 'error', text: 'GPS koordinatları alına bilmədi: ' + err.message });
      },
      { timeout: 10000 }
    );
  };

  // Eşref Saati Box Toggle
  const [showEsrefBox, setShowEsrefBox] = useState<boolean>(false);

  // Details expand toggle for Gezegen List
  const [showGezegenList, setShowGezegenList] = useState<boolean>(true);

  // Clock ticker for real-time countdown updates
  const [currentTime, setCurrentTime] = useState<Date>(new Date());

  // Auto-refresh countdown ref for uninterrupted background ticking
  const autoRefreshCountdownRef = useRef<number>(600);

  // Set default day of week on mount & time calculations (Islamic day changes at Sunset / Akşam Ezanı)
  useEffect(() => {
    const updateActiveDay = () => {
      const simdi = new Date();
      const jsGun = simdi.getDay();
      const gunMap = ['pazar', 'pazartesi', 'sali', 'carsamba', 'persembe', 'cuma', 'cumartesi'];

      const sec = simdi.getHours() * 3600 + simdi.getMinutes() * 60 + simdi.getSeconds();
      const [ssH, ssM] = sunsetTime.split(':').map(Number);
      const sunsetSn = (ssH || 18) * 3600 + (ssM || 0) * 60;
      const [mgH, mgM] = maghribTime.split(':').map(Number);
      const maghribSn = (mgH || 18) * 3600 + (mgM || 15) * 60;

      // Akşam ezanı olduğunda gün sonraki güne geçer (Örn: Miladi Perşembe akşam ezanı olduğunda Cuma başlar)
      let activeDayIdx = jsGun;
      if (sec >= maghribSn) {
        activeDayIdx = (jsGun + 1) % 7;
      }
      setSelectedGun(gunMap[activeDayIdx]);
    };

    updateActiveDay();

    // 1-Second Timer Tick Handler with 10-Minute Auto-Refresh
    const onTick = () => {
      const now = new Date();
      setCurrentTime(now);
      updateActiveDay();

      // 10 Dakikada bir otomatik yenileme sayacı
      if (autoRefreshEnabled) {
        autoRefreshCountdownRef.current -= 1;
        if (autoRefreshCountdownRef.current <= 0) {
          autoRefreshCountdownRef.current = AUTO_REFRESH_INTERVAL_SECONDS;
          setAutoRefreshCountdown(AUTO_REFRESH_INTERVAL_SECONDS);
          // Otomatik olarak Manuel Saat Ayarlarındaki Yenile butonunu tetikle
          handleAutoFetchTimes(undefined, undefined, true);
        } else {
          setAutoRefreshCountdown(autoRefreshCountdownRef.current);
        }
      }
    };

    // Arka Planda ve Ekran Kapalıyken Uykuya Geçmeyen Web Worker Ticker
    let worker: Worker | null = null;
    try {
      const workerBlob = new Blob([
        `let timer = null;
         self.onmessage = function(e) {
           if (e.data === 'start') {
             if (!timer) {
               timer = setInterval(() => {
                 self.postMessage('tick');
               }, 1000);
             }
           } else if (e.data === 'stop') {
             if (timer) {
               clearInterval(timer);
               timer = null;
             }
           }
         };`
      ], { type: 'application/javascript' });
      const workerUrl = URL.createObjectURL(workerBlob);
      worker = new Worker(workerUrl);
      worker.onmessage = () => {
        onTick();
      };
      worker.postMessage('start');
    } catch (e) {
      console.warn('Web worker unavailable, fallback to main thread timer:', e);
    }

    const fallbackTimer = setInterval(onTick, 1000);

    return () => {
      if (worker) {
        worker.postMessage('stop');
        worker.terminate();
      }
      clearInterval(fallbackTimer);
    };
  }, [sunsetTime, maghribTime, autoRefreshEnabled, selectedCity, selectedCountry, selectedMethod]);

  // --- CALCULATIONS FOR GEZEGEN SAATLERI ---

  const simdiSaniye = currentTime.getHours() * 3600 + currentTime.getMinutes() * 60 + currentTime.getSeconds();
  const [srH, srM] = sunriseTime.split(':').map(Number);
  const [ssH, ssM] = sunsetTime.split(':').map(Number);
  const [mgH, mgM] = maghribTime.split(':').map(Number);
  const [fjH, fjM] = fajrTime.split(':').map(Number);
  const sunriseSn = (srH || 6) * 3600 + (srM || 0) * 60;
  const sunsetSn = (ssH || 18) * 3600 + (ssM || 0) * 60;
  const maghribSn = (mgH || 18) * 3600 + (mgM || 15) * 60;
  const rawFajrSn = (fjH || 4) * 3600 + (fjM || 30) * 60;
  const fajrSn = (rawFajrSn + (fajrTolerance * 60)) % (24 * 3600);

  // Gündüz: Gün Doğumu ile Gün Batışı arası (12 Gezegen Saati)
  let gunduzSuresiSn = sunsetSn - sunriseSn;
  if (gunduzSuresiSn < 0) gunduzSuresiSn += 24 * 3600;
  const gunduzBirSaatSn = gunduzSuresiSn / 12;

  // Gece: Gün Batımı ile ertesi günün Gün Doğumu arası (12 Gezegen Saati)
  let geceSuresiSn = sunriseSn - sunsetSn;
  if (geceSuresiSn < 0) geceSuresiSn += 24 * 3600;
  const geceBirSaatSn = geceSuresiSn / 12;

  // Gündüz ve Gece 1 saatin kaç dakika ve saniye sürdüğü
  const gunduzSaatDk = Math.floor(gunduzBirSaatSn / 60);
  const gunduzSaatEkSn = Math.round(gunduzBirSaatSn % 60);
  const geceSaatDk = Math.floor(geceBirSaatSn / 60);
  const geceSaatEkSn = Math.round(geceBirSaatSn % 60);

  // Detaylı Gezegen Saati Uzunluğu Formatlayıcı (Saat, Dakika, Saniye)
  function formatGezegenSaatiUzunluk(totalSeconds: number) {
    const roundedSec = Math.round(totalSeconds);
    const hours = Math.floor(roundedSec / 3600);
    const remainingSec = roundedSec % 3600;
    const minutes = Math.floor(remainingSec / 60);
    const seconds = remainingSec % 60;
    const totalMinutes = Math.floor(roundedSec / 60);

    let tamMetin = '';
    if (hours > 0) {
      tamMetin = `${hours} saat ${minutes} dk ${seconds > 0 ? `${seconds} saniyedir` : 'dir'}`;
    } else {
      tamMetin = `${minutes} dakika ${seconds > 0 ? `${seconds} saniyedir` : 'dir'}`;
    }

    let kisaMetin = '';
    if (hours > 0) {
      kisaMetin = `${hours} sa ${minutes} dk ${seconds > 0 ? `${seconds} sn` : ''}`.trim();
    } else {
      kisaMetin = `${minutes} dk ${seconds > 0 ? `${seconds} sn` : ''}`.trim();
    }

    return {
      hours,
      minutes,
      seconds,
      totalMinutes,
      tamMetin, // Örn: "1 saat 6 dk 40 saniyedir"
      kisaMetin // Örn: "1 sa 6 dk 40 sn"
    };
  }

  function formatToplamSure(totalSeconds: number) {
    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;
    const totalMinutes = Math.floor(totalSeconds / 60);
    let parts: string[] = [];
    if (hours > 0) parts.push(`${hours} saat`);
    if (minutes > 0) parts.push(`${minutes} dk`);
    if (seconds > 0) parts.push(`${seconds} sn`);
    return {
      metin: parts.join(' ') || '0 dk',
      totalMinutes,
      hours,
      minutes,
      seconds
    };
  }

  const gunduzToplamSure = formatToplamSure(gunduzSuresiSn);
  const geceToplamSure = formatToplamSure(geceSuresiSn);
  const gunduzSaatUzunluk = formatGezegenSaatiUzunluk(gunduzBirSaatSn);
  const geceSaatUzunluk = formatGezegenSaatiUzunluk(geceBirSaatSn);

  const gunduzBaslangicIndeks = gunIlksaatIndeks[selectedGun] ?? 0;
  const geceBaslangicIndeks = geceIlksaatIndeks[selectedGun] ?? 0;

  interface PlanetHour {
    no: number;
    tip: 'Gündüz' | 'Gece';
    baslangic: number;
    bitis: number;
    gezegen: string;
    durum: 'said' | 'nahis';
  }

  function getSaatDurumu(gunKey: string, tip: 'Gündüz' | 'Gece', saatNo: number): 'said' | 'nahis' {
    const dbVeri = veriTabani[gunKey];
    if (!dbVeri) return 'said';
    let metin = (tip === 'Gündüz') ? dbVeri.gunduzNahis : dbVeri.geceNahis;
    if (metin && metin.toLowerCase().includes(`${saatNo}. `)) {
      return 'nahis';
    }
    return 'said';
  }

  let saatlerArray: PlanetHour[] = [];
  let aktifIndex = -1;

  // 1. ÖNCE GECE SAATLERİ (1 - 12): Akşam Ezanı Vakti ile Başlar -> Gün Doğumu
  for (let i = 0; i < 12; i++) {
    let baslangic = (maghribSn + (i * geceBirSaatSn)) % (24 * 3600);
    let bitis = (maghribSn + ((i + 1) * geceBirSaatSn)) % (24 * 3600);
    let gezegen = keldaniSira[(geceBaslangicIndeks + i) % 7].ad;
    let durum = getSaatDurumu(selectedGun, 'Gece', i + 1);

    let simdiAktifMi = (baslangic < bitis)
      ? (simdiSaniye >= baslangic && simdiSaniye < bitis)
      : (simdiSaniye >= baslangic || simdiSaniye < bitis);

    saatlerArray.push({ no: i + 1, tip: 'Gece', baslangic, bitis, gezegen, durum });

    if (simdiAktifMi) {
      aktifIndex = i;
    }
  }

  // 2. SONRA GÜNDÜZ SAATLERİ (1 - 12): Gün Doğumu -> Gün Batımı
  for (let i = 0; i < 12; i++) {
    let baslangic = (sunriseSn + (i * gunduzBirSaatSn)) % (24 * 3600);
    let bitis = (sunriseSn + ((i + 1) * gunduzBirSaatSn)) % (24 * 3600);
    let gezegen = keldaniSira[(gunduzBaslangicIndeks + i) % 7].ad;
    let durum = getSaatDurumu(selectedGun, 'Gündüz', i + 1);

    let simdiAktifMi = (baslangic < bitis)
      ? (simdiSaniye >= baslangic && simdiSaniye < bitis)
      : (simdiSaniye >= baslangic || simdiSaniye < bitis);

    saatlerArray.push({ no: i + 1, tip: 'Gündüz', baslangic, bitis, gezegen, durum });

    if (simdiAktifMi) {
      aktifIndex = i + 12;
    }
  }

  // Active Hour Summary
  let aktifSaat = aktifIndex !== -1 ? saatlerArray[aktifIndex] : null;
  let kalanSn = 0;
  if (aktifSaat) {
    if (aktifSaat.baslangic < aktifSaat.bitis) {
      kalanSn = Math.floor(aktifSaat.bitis - simdiSaniye);
    } else {
      let diff = aktifSaat.bitis - simdiSaniye;
      if (diff < 0) diff += 24 * 3600;
      kalanSn = Math.floor(diff);
    }
  }

  // --- CALCULATIONS FOR ARABI / MOON & RICALUL GAYB ---
  const ayIsmi = hicriAylarListesi[hicriAy] || "Bilinmeyen Ay";

  // Moon Phase Name & SVG path calculation
  let moonPhaseName = (hicriGun >= 1 && hicriGun <= 13) ? "Hilal (Büyüme Evresi)" :
                       (hicriGun === 14 || hicriGun === 15) ? "Dolunay / Bedr (Badr - 🌕)" :
                       (hicriGun >= 16 && hicriGun <= 27) ? "Küçülme Evresi (Tenâkus)" : "Karanlık / Görünmez Evre (Muhaq)";

  function renderMoonSvgPath(gunVal: number) {
    let r = 42, cx = 50, cy = 50;
    if (gunVal === 14 || gunVal === 15) {
      return <circle cx={cx} cy={cy} r={r} fill="#e2e8f0" className="drop-shadow-[0_0_12px_rgba(255,255,255,0.8)]" />;
    }
    if (gunVal >= 28) {
      return <circle cx={cx} cy={cy} r={r} fill="#0b0e21" stroke="#334155" strokeWidth="2" />;
    }
    let oran = Math.cos(((gunVal - 1) / 29.5) * 2 * Math.PI - Math.PI);
    let isBuyuyen = gunVal < 15;
    let dx = Math.abs(oran) * r;
    let lightPath = `M ${cx} ${cy - r} A ${r} ${r} 0 0 ${isBuyuyen ? 1 : 0} ${cx} ${cy + r} A ${dx} ${r} 0 0 ${(oran < 0) ? (isBuyuyen ? 0 : 1) : (isBuyuyen ? 1 : 0)} ${cx} ${cy - r} Z`;

    return (
      <>
        <circle cx={cx} cy={cy} r={r} fill="#0c0e22" stroke="#1e293b" strokeWidth="1" />
        <path d={lightPath} fill="#cbd5e1" className="drop-shadow-[0_0_8px_rgba(203,213,225,0.5)]" />
      </>
    );
  }

  // Large Interactive Celestial Emblem SVG for Ay Əqrəb Bürcündə (Qəmər-dər-Əqrəb)
  function renderScorpioSvgPath(status: 'before' | 'active' | 'passed') {
    const r = 42, cx = 50, cy = 50;
    return (
      <>
        <defs>
          <radialGradient id="scorpioSpaceBg" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#1e102d" />
            <stop offset="70%" stopColor="#0b081a" />
            <stop offset="100%" stopColor="#05030d" />
          </radialGradient>
          <linearGradient id="scorpioMoonArc" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#fef08a" />
            <stop offset="50%" stopColor="#f59e0b" />
            <stop offset="100%" stopColor="#b45309" />
          </linearGradient>
          <linearGradient id="scorpioBodyGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#fda4af" />
            <stop offset="35%" stopColor="#f43f5e" />
            <stop offset="75%" stopColor="#e11d48" />
            <stop offset="100%" stopColor="#881337" />
          </linearGradient>
          <radialGradient id="stingerVenomGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="40%" stopColor="#fda4af" />
            <stop offset="100%" stopColor="#e11d48" />
          </radialGradient>
          <radialGradient id="antaresStar" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="30%" stopColor="#f87171" />
            <stop offset="100%" stopColor="#dc2626" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Outer Celestial Sphere */}
        <circle
          cx={cx}
          cy={cy}
          r={r}
          fill="url(#scorpioSpaceBg)"
          stroke={status === 'active' ? "#f43f5e" : "#6366f1"}
          strokeWidth={status === 'active' ? "2" : "1.2"}
          className={status === 'active' ? "drop-shadow-[0_0_16px_rgba(244,63,94,0.7)] animate-pulse" : "drop-shadow-[0_0_10px_rgba(99,102,241,0.4)]"}
        />

        {/* Orbit Rings / Astrological Geometry */}
        <circle cx={cx} cy={cy} r="38" fill="none" stroke="#6366f1" strokeWidth="0.5" strokeDasharray="2 3" opacity="0.35" />
        <circle cx={cx} cy={cy} r="41" fill="none" stroke={status === 'active' ? "#f43f5e" : "#818cf8"} strokeWidth="0.6" opacity="0.4" />

        {/* Scorpio Constellation Lines & Stars */}
        <path
          d="M24 64 L30 58 L38 60 L45 54 L52 56 L62 50 L70 42 L72 32 L66 26"
          fill="none"
          stroke="#fda4af"
          strokeWidth="0.8"
          strokeDasharray="1.5 1.5"
          opacity="0.4"
        />
        {/* Background Star Points */}
        <circle cx="24" cy="64" r="1" fill="#fbcfe8" opacity="0.7" />
        <circle cx="30" cy="58" r="1.1" fill="#fbcfe8" opacity="0.7" />
        <circle cx="38" cy="60" r="1.2" fill="#fbcfe8" opacity="0.7" />
        <circle cx="45" cy="54" r="1.3" fill="#fbcfe8" opacity="0.8" />
        <circle cx="52" cy="56" r="1.1" fill="#fbcfe8" opacity="0.7" />
        <circle cx="62" cy="50" r="1.2" fill="#fbcfe8" opacity="0.7" />
        <circle cx="70" cy="42" r="1.3" fill="#fbcfe8" opacity="0.8" />
        <circle cx="72" cy="32" r="1.4" fill="#fbcfe8" opacity="0.8" />
        <circle cx="66" cy="26" r="1.2" fill="#fbcfe8" opacity="0.7" />

        {/* Antares (Qalb al-Aqrab - Heart of Scorpio / Red Supergiant) */}
        <circle cx="45" cy="54" r="4.5" fill="url(#antaresStar)" />
        <circle cx="45" cy="54" r="1.2" fill="#ffffff" />

        {/* Astrological Luminous Crescent Moon (Qamar) */}
        <path
          d="M50 14 C32 14 18 28 18 48 C18 68 32 82 50 82 C55 82 60 80.5 64.5 78 C52 76 43 64 43 50 C43 36 52 24 64.5 22 C60 19.5 55 14 50 14 Z"
          fill="url(#scorpioMoonArc)"
          opacity="0.45"
          className="drop-shadow-[0_0_8px_rgba(234,179,8,0.5)]"
        />

        {/* Centered Majestic Realistic Scorpio Figure */}
        <g transform="translate(2, 0)">
          {/* Cephalothorax Shield */}
          <path
            d="M48 37 C43 37 40 40 40 45 C40 49 43 52 48 52 C53 52 56 49 56 45 C56 40 53 37 48 37 Z"
            fill="url(#scorpioBodyGrad)"
            stroke="#ffe4e6"
            strokeWidth="0.4"
            className="drop-shadow-[0_0_4px_rgba(244,63,94,0.6)]"
          />

          {/* Eyes / Carapace Highlights */}
          <circle cx="46.5" cy="40" r="0.7" fill="#ffffff" />
          <circle cx="49.5" cy="40" r="0.7" fill="#ffffff" />

          {/* Mesosoma Segments (Body Plates) */}
          <ellipse cx="48" cy="54.5" rx="6.5" ry="2.2" fill="url(#scorpioBodyGrad)" stroke="#fda4af" strokeWidth="0.3" />
          <ellipse cx="48" cy="58.5" rx="5.8" ry="2" fill="url(#scorpioBodyGrad)" stroke="#fda4af" strokeWidth="0.3" />
          <ellipse cx="48" cy="62" rx="5" ry="1.8" fill="url(#scorpioBodyGrad)" stroke="#fda4af" strokeWidth="0.3" />
          <ellipse cx="48" cy="65.2" rx="4" ry="1.6" fill="url(#scorpioBodyGrad)" stroke="#fda4af" strokeWidth="0.3" />

          {/* Metasoma Tail Arcing Upwards */}
          <path
            d="M48 67 C48 71.5 51.5 75 55.5 75.5 C60 76 64.5 74 66 70 C67.5 66 66 61.5 63 59 C60 56.5 56.5 56.5 54.5 58"
            stroke="url(#scorpioBodyGrad)"
            strokeWidth="3.8"
            strokeLinecap="round"
            fill="none"
          />
          {/* Tail Segment Bands */}
          <path
            d="M54.5 58 C57 55 60.5 56.5 62.5 59.5"
            stroke="#ffe4e6"
            strokeWidth="0.8"
            fill="none"
          />

          {/* Telson (Venom Bulb) & Sharp Stinger */}
          <ellipse cx="54.2" cy="57.5" rx="3" ry="2.2" fill="url(#scorpioBodyGrad)" stroke="#fda4af" strokeWidth="0.5" />
          {/* Venom Aculeus (Stinger needle) */}
          <path
            d="M52.5 56.5 C50 54 48 49 50.5 47 C52 46 54.5 48 54 52"
            fill="url(#stingerVenomGlow)"
            stroke="#ffe4e6"
            strokeWidth="0.6"
          />
          {/* Pulsing Venom Light Spark */}
          <circle cx="50" cy="48" r="1.5" fill="#ffffff" className="animate-ping" opacity="0.85" />
          <circle cx="50" cy="48" r="1.8" fill="#ffffff" />

          {/* Giant Left Chelae (Claw) */}
          <path
            d="M42 41 C36 37 30 38 25 42 C22 45 21.5 49 23.5 52.5"
            stroke="url(#scorpioBodyGrad)"
            strokeWidth="3.2"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M23.5 52.5 C21 49 20.5 44 23 40.5 C25.5 37 31 36 34 38.5"
            stroke="url(#scorpioBodyGrad)"
            strokeWidth="2.8"
            fill="url(#scorpioBodyGrad)"
            fillOpacity="0.5"
          />
          <path
            d="M20 48 C18 45.5 17 41.5 19 38 C21 34.5 25.5 33.5 28 35.5"
            stroke="#fda4af"
            strokeWidth="2"
            strokeLinecap="round"
            fill="none"
          />

          {/* Giant Right Chelae (Claw) */}
          <path
            d="M54 41 C60 37 66 38 71 42 C74 45 74.5 49 72.5 52.5"
            stroke="url(#scorpioBodyGrad)"
            strokeWidth="3.2"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M72.5 52.5 C75 49 75.5 44 73 40.5 C70.5 37 65 36 62 38.5"
            stroke="url(#scorpioBodyGrad)"
            strokeWidth="2.8"
            fill="url(#scorpioBodyGrad)"
            fillOpacity="0.5"
          />
          <path
            d="M76 48 C78 45.5 79 41.5 77 38 C75 34.5 70.5 33.5 68 35.5"
            stroke="#fda4af"
            strokeWidth="2"
            strokeLinecap="round"
            fill="none"
          />

          {/* 8 Articulated Walking Legs */}
          {/* Left Legs */}
          <path d="M41 46 C35 48 30 46 27 42" stroke="url(#scorpioBodyGrad)" strokeWidth="1.8" strokeLinecap="round" fill="none" />
          <path d="M41 50 C34 53 29 51 25 47" stroke="url(#scorpioBodyGrad)" strokeWidth="1.8" strokeLinecap="round" fill="none" />
          <path d="M42 55 C34 58 29 57 26 53" stroke="url(#scorpioBodyGrad)" strokeWidth="1.8" strokeLinecap="round" fill="none" />
          <path d="M43 60 C36 64 31 65 28 62" stroke="url(#scorpioBodyGrad)" strokeWidth="1.8" strokeLinecap="round" fill="none" />

          {/* Right Legs */}
          <path d="M55 46 C61 48 66 46 69 42" stroke="url(#scorpioBodyGrad)" strokeWidth="1.8" strokeLinecap="round" fill="none" />
          <path d="M55 50 C62 53 67 51 71 47" stroke="url(#scorpioBodyGrad)" strokeWidth="1.8" strokeLinecap="round" fill="none" />
          <path d="M54 55 C62 58 67 57 70 53" stroke="url(#scorpioBodyGrad)" strokeWidth="1.8" strokeLinecap="round" fill="none" />
          <path d="M53 60 C60 64 65 65 68 62" stroke="url(#scorpioBodyGrad)" strokeWidth="1.8" strokeLinecap="round" fill="none" />
        </g>
      </>
    );
  }

  // Arabi Status Badge (Mekruh / Said / Nahis)
  const sariGunler = [3, 5, 13, 16, 17, 24, 25];
  let arabiDurumText = "";
  let arabiDurumClass = "";

  if (sariGunler.includes(hicriGun)) {
    arabiDurumClass = "bg-amber-500/15 text-amber-300 border-amber-500/30";
    arabiDurumText = `${ayIsmi} Ayı ${hicriGun}. Gün — Mekruh Gün (Sakınmalı Vakit)`;
  } else if (hicriGun <= 14) {
    arabiDurumClass = "bg-emerald-500/15 text-emerald-300 border-emerald-500/30";
    arabiDurumText = `${ayIsmi} Ayı ${hicriGun}. Gün — Hayırlı (Said Evre)`;
  } else {
    arabiDurumClass = "bg-rose-500/15 text-rose-300 border-rose-500/30";
    arabiDurumText = `${ayIsmi} Ayı ${hicriGun}. Gün — Şer (Nahıs Evre)`;
  }

  // Ricalül Gayb Compass Calculation
  let ricalulGaybYon = "Doğu (E)";
  let ricalulGaybAci = 90;

  if ([6, 21, 28].includes(hicriGun)) { ricalulGaybYon = "Kuzey Doğu (NE)"; ricalulGaybAci = 45; }
  else if ([3, 15, 23, 30].includes(hicriGun)) { ricalulGaybYon = "Kuzey (N)"; ricalulGaybAci = 0; }
  else if ([5, 13, 20].includes(hicriGun)) { ricalulGaybYon = "Kuzey Batı (NW)"; ricalulGaybAci = 315; }
  else if ([4, 12, 19, 27].includes(hicriGun)) { ricalulGaybYon = "Batı (W)"; ricalulGaybAci = 270; }
  else if ([2, 10, 17, 25].includes(hicriGun)) { ricalulGaybYon = "Güney Batı (SW)"; ricalulGaybAci = 225; }
  else if ([8, 11, 18, 26].includes(hicriGun)) { ricalulGaybYon = "Güney (S)"; ricalulGaybAci = 180; }
  else if ([9, 16, 24].includes(hicriGun)) { ricalulGaybYon = "Güney Doğu (SE)"; ricalulGaybAci = 135; }

  // --- CALCULATIONS FOR SPECIAL TIMES & LIVE COUNTDOWNS BASED ON MANUAL INPUTS ---

  // Helper for computing countdown and active status for any time window
  function getVakitStatus(baslangicSn: number, bitisSn: number, currentSn: number) {
    let isActive = false;
    if (baslangicSn <= bitisSn) {
      isActive = currentSn >= baslangicSn && currentSn < bitisSn;
    } else {
      // Overnight window (crosses midnight)
      isActive = currentSn >= baslangicSn || currentSn < bitisSn;
    }

    if (isActive) {
      let kalan = bitisSn - currentSn;
      if (kalan < 0) kalan += 24 * 3600;
      const dk = Math.floor(kalan / 60);
      const sn = kalan % 60;
      return {
        isActive: true,
        kalanSaniye: kalan,
        statusBadge: "🔴 AKTİF",
        badgeColor: "bg-rose-500/20 text-rose-300 border-rose-500/40",
        countdownText: `Bitişine ${dk} dk ${String(sn).padStart(2, '0')} sn kaldı`
      };
    } else {
      let baslamayaKalan = baslangicSn - currentSn;
      if (baslamayaKalan < 0) baslamayaKalan += 24 * 3600;
      const sa = Math.floor(baslamayaKalan / 3600);
      const dk = Math.floor((baslamayaKalan % 3600) / 60);
      const sn = baslamayaKalan % 60;
      const sureText = sa > 0 ? `${sa} sa ${dk} dk` : `${dk} dk ${String(sn).padStart(2, '0')} sn`;
      return {
        isActive: false,
        kalanSaniye: baslamayaKalan,
        statusBadge: "⏳ Beklemede",
        badgeColor: "bg-indigo-950 text-indigo-300 border-indigo-700/40",
        countdownText: `Başlamasına ${sureText} kaldı`
      };
    }
  }

  // 1. İşrak Vakti (Güneş Doğumu + 45 dk kerahet bitişi)
  const israkBaslangicSn = sunriseSn;
  const israkBitisSn = (sunriseSn + (45 * 60)) % (24 * 3600);
  const israkStatus = getVakitStatus(israkBaslangicSn, israkBitisSn, simdiSaniye);

  // 2. İstiva / Zeval Vakti (Gündüz ortası keraheti: zevalden 35 dk önce -> zeval + 5 dk)
  const zevalSn = (sunriseSn + (gunduzSuresiSn / 2)) % (24 * 3600);
  const istivaBaslangicSn = (zevalSn - (35 * 60) + 24 * 3600) % (24 * 3600);
  const istivaBitisSn = (zevalSn + (5 * 60)) % (24 * 3600);
  const istivaStatus = getVakitStatus(istivaBaslangicSn, istivaBitisSn, simdiSaniye);

  // 3. Gurub Vakti (Güneş Batışından 45 dk önce -> Akşam Ezanı)
  const gurubBaslangicSn = (sunsetSn - (45 * 60) + 24 * 3600) % (24 * 3600);
  const gurubBitisSn = maghribSn;
  const gurubStatus = getVakitStatus(gurubBaslangicSn, gurubBitisSn, simdiSaniye);

  // 4. Gecenin Son 1/4 Vakti (Akşam Ezanı ile Güneş Doğumu arası son çeyrek)
  const dordteBirSn = geceSuresiSn / 4;
  const geceSonCeyrekBaslangicSn = (maghribSn + (dordteBirSn * 3)) % (24 * 3600);
  const geceSonCeyrekBitisSn = sunriseSn;
  const geceCeyrekStatus = getVakitStatus(geceSonCeyrekBaslangicSn, geceSonCeyrekBitisSn, simdiSaniye);

  // 5. Seher & Teheccüd Vakti (İmsak / Fecr öncesi son 45 dk)
  const seherBaslangicSn = (fajrSn - (45 * 60) + 24 * 3600) % (24 * 3600);
  const seherBitisSn = fajrSn;
  const seherStatus = getVakitStatus(seherBaslangicSn, seherBitisSn, simdiSaniye);

  // 6. Gece Yarısı Vakti (Manuel Gece Yarısı saati)
  const [mnH, mnM] = midnightTime.split(':').map(Number);
  const midnightSn = (mnH || 0) * 3600 + (mnM || 0) * 60;
  const midnightBitisSn = (midnightSn + (20 * 60)) % (24 * 3600);
  const midnightStatus = getVakitStatus(midnightSn, midnightBitisSn, simdiSaniye);

  // 7. Eşref Saatleri Tespiti (Gezegen Saatlerinden Canlı Alınır - Sadece Said Saatler)
  const musteriSaatleri = saatlerArray.filter(s => s.gezegen.includes('Müşteri') && s.durum === 'said');
  const zuhreSaatleri = saatlerArray.filter(s => s.gezegen.includes('Zühre') && s.durum === 'said');
  const saidSemsSaatleri = saatlerArray.filter(s => s.gezegen.includes('Şems') && s.durum === 'said');
  const gununIlkSaati = saatlerArray[0];

  // 8. Ayın Əqrəb Bürcünə Giriş & Çıxış Vaxtı Hesablamaları (Kəmər-dər-Əqrəb Canlı Sayğacı)
  const getScorpioDateObj = (dateStr: string, timeStr: string, tz: 'local' | 'utc'): Date | null => {
    if (!dateStr || !timeStr) return null;
    const dateParts = dateStr.split('-').map(Number);
    const timeParts = timeStr.split(':').map(Number);
    if (dateParts.length !== 3 || timeParts.length < 2) return null;
    const [y, m, d] = dateParts;
    const [hh, mm] = timeParts;
    if (!y || !m || !d || isNaN(hh) || isNaN(mm)) return null;

    if (tz === 'utc') {
      return new Date(Date.UTC(y, m - 1, d, hh, mm, 0));
    } else {
      return new Date(y, m - 1, d, hh, mm, 0);
    }
  };

  const scorpioEntryObj = getScorpioDateObj(scorpioEntryDate, scorpioEntryTime, scorpioTimezone);
  const scorpioExitObj = getScorpioDateObj(scorpioExitDate, scorpioExitTime, scorpioTimezone);

  const nowMs = currentTime.getTime();
  const scorpioEntryMs = scorpioEntryObj ? scorpioEntryObj.getTime() : 0;
  const scorpioExitMs = scorpioExitObj ? scorpioExitObj.getTime() : 0;

  let scorpioStatus: 'before' | 'active' | 'passed' = 'before';
  if (scorpioEntryMs && scorpioExitMs) {
    if (nowMs < scorpioEntryMs) {
      scorpioStatus = 'before';
    } else if (nowMs >= scorpioEntryMs && nowMs <= scorpioExitMs) {
      scorpioStatus = 'active';
    } else {
      scorpioStatus = 'passed';
    }
  }

  const formatScorpioDuration = (diffMs: number) => {
    if (diffMs <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0, totalSeconds: 0 };
    const totalSec = Math.floor(diffMs / 1000);
    const days = Math.floor(totalSec / 86400);
    const hours = Math.floor((totalSec % 86400) / 3600);
    const minutes = Math.floor((totalSec % 3600) / 60);
    const seconds = totalSec % 60;
    return { days, hours, minutes, seconds, totalSeconds: totalSec };
  };

  const scorpioEntryCountdown = scorpioEntryMs > nowMs ? formatScorpioDuration(scorpioEntryMs - nowMs) : null;
  const scorpioExitCountdown = scorpioExitMs > nowMs ? formatScorpioDuration(scorpioExitMs - nowMs) : null;

  // --- REAL-TIME NOTIFICATION EVENT FIRING ENGINE ---
  const fireNotificationEvent = (id: string, title: string, message: string, iconType: string = 'bell') => {
    const alertInfo: ActiveAlarmInfo = {
      id: id + '_' + Date.now(),
      title,
      message,
      time: new Date().toLocaleTimeString('tr-TR'),
      iconType
    };

    setActiveAlarm(alertInfo);
    setIsAudioPlaying(true);

    // Save to local storage history
    setNotifHistory((prev) => {
      const updated = [alertInfo, ...prev.filter(p => p.title !== alertInfo.title).slice(0, 19)];
      try {
        localStorage.setItem('havas_notif_history', JSON.stringify(updated));
      } catch (e) {}
      return updated;
    });

    if (notifConfig.soundEnabled) {
      signalAudio.triggerLoop(
        notifConfig.soundType,
        notifConfig.repeatMode,
        notifConfig.repeatCount,
        () => {
          setIsAudioPlaying(false);
        }
      );
    }

    if (notifConfig.browserNotifications) {
      dispatchSystemNotification(title, message, id);
    }
  };

  // Real-time Event Checker Loop
  useEffect(() => {
    if (!notifConfig.enabled) return;

    const curHour = currentTime.getHours();
    const curMin = currentTime.getMinutes();
    const curSec = currentTime.getSeconds();
    const todayStr = currentTime.toISOString().split('T')[0];

    const isMinuteMatch = (targetTimeString: string) => {
      if (!targetTimeString) return false;
      const [th, tm] = targetTimeString.split(':').map(Number);
      return curHour === th && curMin === tm && curSec <= 2;
    };

    // 1. İmsak Toleransı (Sabah Ezanı)
    if (notifConfig.fajrTolerance) {
      const target = formatSnToSaat(fajrSn);
      const key = `${todayStr}_fajr_${target}`;
      if (isMinuteMatch(target) && !triggeredRef.current.has(key)) {
        triggeredRef.current.add(key);
        fireNotificationEvent(
          'fajr',
          `📢 Sabah Ezanı Vakti (İmsak Toleransı: +${fajrTolerance} dk)`,
          `Sabah Ezanı vakti girdi. Fecr: ${fajrTime}, İmsak Toleranslı Ezan Saati: ${target}.`,
          'fajr'
        );
      }
    }

    // 2. Gün Doğumu
    if (notifConfig.sunrise) {
      const key = `${todayStr}_sunrise_${sunriseTime}`;
      if (isMinuteMatch(sunriseTime) && !triggeredRef.current.has(key)) {
        triggeredRef.current.add(key);
        fireNotificationEvent(
          'sunrise',
          '☀️ Gün Doğumu Vakti',
          `Güneş doğdu (${sunriseTime}). Sabah Kerahet vakti başladı (45 dk).`,
          'sunrise'
        );
      }
    }

    // 3. Zöhr Namazı
    if (notifConfig.dhuhr) {
      const key = `${todayStr}_dhuhr_${dhuhrTime}`;
      if (isMinuteMatch(dhuhrTime) && !triggeredRef.current.has(key)) {
        triggeredRef.current.add(key);
        fireNotificationEvent(
          'dhuhr',
          '🕌 Zöhr (Öğle) Namazı Vakti',
          `Zöhr / Öğle namazı vakti girdi (${dhuhrTime}).`,
          'dhuhr'
        );
      }
    }

    // 4. Əsr Namazı
    if (notifConfig.asr) {
      const key = `${todayStr}_asr_${asrTime}`;
      if (isMinuteMatch(asrTime) && !triggeredRef.current.has(key)) {
        triggeredRef.current.add(key);
        fireNotificationEvent(
          'asr',
          '🕌 Əsr (İkindi) Namazı Vakti',
          `Əsr / İkindi namazı vakti girdi (${asrTime}).`,
          'asr'
        );
      }
    }

    // 5. Güneş Batımı
    if (notifConfig.sunset) {
      const key = `${todayStr}_sunset_${sunsetTime}`;
      if (isMinuteMatch(sunsetTime) && !triggeredRef.current.has(key)) {
        triggeredRef.current.add(key);
        fireNotificationEvent(
          'sunset',
          '🌇 Güneş Batımı Vakti (Qürub)',
          `Güneş batımı vakti girdi (${sunsetTime}).`,
          'sunset'
        );
      }
    }

    // 6. Akşam Ezanı
    if (notifConfig.maghrib) {
      const key = `${todayStr}_maghrib_${maghribTime}`;
      if (isMinuteMatch(maghribTime) && !triggeredRef.current.has(key)) {
        triggeredRef.current.add(key);
        fireNotificationEvent(
          'maghrib',
          '🌙 Akşam Ezanı Vakti (Məğrib)',
          `Akşam ezanı okundu (${maghribTime}). Yeni İslami gün başladı!`,
          'maghrib'
        );
      }
    }

    // 7. Gece Yarısı
    if (notifConfig.midnight) {
      const key = `${todayStr}_midnight_${midnightTime}`;
      if (isMinuteMatch(midnightTime) && !triggeredRef.current.has(key)) {
        triggeredRef.current.add(key);
        fireNotificationEvent(
          'midnight',
          '🌌 Gece Yarısı Vakti',
          `Gece yarısı vakti girdi (${midnightTime}).`,
          'midnight'
        );
      }
    }

    // 8. Ricalül Gayb Yönü (Derecesiyle)
    if (notifConfig.ricalulGayb) {
      const key = `${todayStr}_rical_${maghribTime}`;
      if (isMinuteMatch(maghribTime) && !triggeredRef.current.has(key)) {
        triggeredRef.current.add(key);
        fireNotificationEvent(
          'ricalulGayb',
          '🧭 Ricalül Gayb Yönü',
          `Bugünkü Rical-ül Gayb Yönü: ${ricalulGaybYon} (${ricalulGaybAci}° derece). Amellerde arkanıza alınız.`,
          'compass'
        );
      }
    }

    // 9. İşrak Vakti (Sabah Kerahet Çıkışı)
    if (notifConfig.israk) {
      const target = formatSnToSaat(israkBitisSn);
      const key = `${todayStr}_israk_${target}`;
      if (isMinuteMatch(target) && !triggeredRef.current.has(key)) {
        triggeredRef.current.add(key);
        fireNotificationEvent(
          'israk',
          '✨ İşrak Vakti (Sabah Kerahet Çıkışı)',
          `Sabah keraheti çıktı (${target}). İşrak ve Kuşluk (Duha) namazı vakti girdi.`,
          'israk'
        );
      }
    }

    // 10. İstiva / Zeval Vakti (Öğle Öncesi Kerahet)
    if (notifConfig.istiva) {
      const target = formatSnToSaat(istivaBaslangicSn);
      const key = `${todayStr}_istiva_${target}`;
      if (isMinuteMatch(target) && !triggeredRef.current.has(key)) {
        triggeredRef.current.add(key);
        fireNotificationEvent(
          'istiva',
          '⚠️ İstiva / Zeval Vakti (Öğle Öncesi Kerahet)',
          `Öğle öncesi İstiva keraheti girdi (${target}). Namaz kılınması mekruhtur.`,
          'istiva'
        );
      }
    }

    // 11. Gurub Vakti (Akşam Keraheti)
    if (notifConfig.gurub) {
      const target = formatSnToSaat(gurubBaslangicSn);
      const key = `${todayStr}_gurub_${target}`;
      if (isMinuteMatch(target) && !triggeredRef.current.has(key)) {
        triggeredRef.current.add(key);
        fireNotificationEvent(
          'gurub',
          '⚠️ Gurub Vakti (Akşam Keraheti)',
          `Akşam keraheti girdi (${target}). Güneş batışına 45 dk kaldı.`,
          'gurub'
        );
      }
    }

    // 12. Gecenin Son 1/4 Vakti (Dua & İcabet Vakti)
    if (notifConfig.geceSonCeyrek) {
      const target = formatSnToSaat(geceSonCeyrekBaslangicSn);
      const key = `${todayStr}_geceSonCeyrek_${target}`;
      if (isMinuteMatch(target) && !triggeredRef.current.has(key)) {
        triggeredRef.current.add(key);
        fireNotificationEvent(
          'geceSonCeyrek',
          '🤲 Gecenin Son 1/4 Vakti (Dua & İcabet)',
          `Gecenin son 1/4 vakti girdi (${target}). Duaların ve hacetlerin kabul olduğu feyizli zamandır.`,
          'dua'
        );
      }
    }

    // 13. Seher & Teheccüd Vakti (İmsak Öncesi)
    if (notifConfig.seher) {
      const target = formatSnToSaat(seherBaslangicSn);
      const key = `${todayStr}_seher_${target}`;
      if (isMinuteMatch(target) && !triggeredRef.current.has(key)) {
        triggeredRef.current.add(key);
        fireNotificationEvent(
          'seher',
          '🌟 Seher & Teheccüd Vakti (İmsak Öncesi)',
          `Seher & Teheccüd vakti girdi (${target}). Fecr/İmsak öncesi son 45 dk.`,
          'seher'
        );
      }
    }

    // 14. Gece Yarısı Vakti (Şer'i Gece Yarısı)
    if (notifConfig.seriGeceYarisi) {
      const seriMidnightSn = (maghribSn + (geceSuresiSn / 2)) % (24 * 3600);
      const target = formatSnToSaat(seriMidnightSn);
      const key = `${todayStr}_seriGece_${target}`;
      if (isMinuteMatch(target) && !triggeredRef.current.has(key)) {
        triggeredRef.current.add(key);
        fireNotificationEvent(
          'seriGeceYarisi',
          '🌙 Şer\'i Gece Yarısı Vakti',
          `Şer'i gece yarısı vakti girdi (${target}). Yatsı namazının son vaktidir.`,
          'seriGece'
        );
      }
    }

    // 15. ⏳ Akrep Burcuna Girişi
    if (notifConfig.scorpioEntry && scorpioEntryObj) {
      const diffMs = Math.abs(currentTime.getTime() - scorpioEntryObj.getTime());
      const key = `scorpio_entry_${scorpioEntryDate}_${scorpioEntryTime}`;
      if (diffMs <= 3000 && !triggeredRef.current.has(key)) {
        triggeredRef.current.add(key);
        fireNotificationEvent(
          'scorpioEntry',
          '⏳ Ay Akrep Burcuna Girdi (Qəmər-dər-Əqrəb)!',
          `Ay Akrep burcuna girdi (${scorpioEntryDate} ${scorpioEntryTime} ${scorpioTimezone.toUpperCase()}). Mühim amel, nikah ve seyahatlerden sakınınız.`,
          'scorpio'
        );
      }
    }

    // 16. ✨ Ayın Akrep Burcundan Çıkışı
    if (notifConfig.scorpioExit && scorpioExitObj) {
      const diffMs = Math.abs(currentTime.getTime() - scorpioExitObj.getTime());
      const key = `scorpio_exit_${scorpioExitDate}_${scorpioExitTime}`;
      if (diffMs <= 3000 && !triggeredRef.current.has(key)) {
        triggeredRef.current.add(key);
        fireNotificationEvent(
          'scorpioExit',
          '✨ Ay Akrep Burcundan Çıktı!',
          `Ay Akrep burcundan çıktı (${scorpioExitDate} ${scorpioExitTime} ${scorpioTimezone.toUpperCase()}). Qəmər-dər-Əqrəb menzili tamamlandı, hayırlı işler başlayabilir.`,
          'scorpioExit'
        );
      }
    }

    // 17. 🪐 Gezegen Saati Girişi Bildirimi (Hangi Gezegen Saatinin Girdiği)
    if (notifConfig.planetaryHours && saatlerArray && saatlerArray.length > 0) {
      for (const s of saatlerArray) {
        const startStr = formatSnToSaat(s.baslangic);
        const endStr = formatSnToSaat(s.bitis);
        const key = `${todayStr}_planet_${selectedGun}_${s.tip}_${s.no}_${s.gezegen}_${startStr}`;
        if (isMinuteMatch(startStr) && !triggeredRef.current.has(key)) {
          triggeredRef.current.add(key);
          const durumText = s.durum === 'said' ? 'Hayırlı (Said) Saat ✨' : 'Sakınılması Gereken (Nahıs) Saat ⚠️';
          fireNotificationEvent(
            'planetHour',
            `🪐 Gezegen Saati Girdi: ${s.gezegen}`,
            `${selectedGun.toUpperCase()} günü, ${s.tip} ${s.no}. Saati başladı (${startStr} - ${endStr}). Durum: ${durumText}.`,
            'orbit'
          );
          break;
        }
      }
    }
  }, [currentTime, notifConfig, fajrSn, sunriseTime, dhuhrTime, asrTime, sunsetTime, maghribTime, midnightTime, israkBitisSn, istivaBaslangicSn, gurubBaslangicSn, geceSonCeyrekBaslangicSn, seherBaslangicSn, scorpioEntryObj, scorpioExitObj, ricalulGaybYon, ricalulGaybAci, fajrTolerance, fajrTime, geceSuresiSn, scorpioEntryDate, scorpioEntryTime, scorpioExitDate, scorpioExitTime, scorpioTimezone, saatlerArray, selectedGun]);

  return (
    <div className="cosmic-bg text-slate-100 min-h-screen pb-16 pt-3 px-3 sm:px-6">
      <div className="max-w-md mx-auto space-y-4">

        {/* --- LIVE ACTIVE ALARM FLOATING BANNER --- */}
        {activeAlarm && (
          <div className="bg-gradient-to-r from-rose-950 via-rose-900 to-red-950 border-2 border-rose-500 rounded-2xl p-3.5 shadow-2xl shadow-rose-900/80 animate-bounce relative z-40 overflow-hidden">
            <div className="absolute top-0 right-0 -mr-6 -mt-6 w-20 h-20 bg-rose-500/30 rounded-full blur-xl pointer-events-none" />
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-start gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-rose-600/40 border border-rose-400/60 flex items-center justify-center text-rose-200 shrink-0 mt-0.5 animate-pulse">
                  <BellRing className="w-5 h-5 text-rose-300" />
                </div>
                <div className="space-y-0.5">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-black text-white tracking-wide flex items-center gap-1.5">
                      🚨 AKTİF BİLDİRİM & SİNYAL
                    </span>
                    <span className="text-[10px] bg-rose-800 text-rose-200 px-1.5 py-0.2 rounded font-mono font-bold">
                      {activeAlarm.time}
                    </span>
                  </div>
                  <h4 className="text-xs font-bold text-amber-200 leading-tight">
                    {activeAlarm.title}
                  </h4>
                  <p className="text-[11px] text-rose-100 leading-snug">
                    {activeAlarm.message}
                  </p>
                </div>
              </div>

              {/* Stop Signal Button */}
              <button
                type="button"
                onClick={handleStopAlarm}
                className="bg-white text-rose-900 hover:bg-rose-100 px-3 py-2 rounded-xl text-xs font-black shrink-0 shadow-lg shadow-black/40 flex items-center gap-1.5 border border-rose-200 active:scale-95 transition"
              >
                <Square className="w-3.5 h-3.5 fill-rose-900" />
                SİNYALİ DURDUR
              </button>
            </div>
          </div>
        )}

        {/* --- HEADER PROFILE & TITLE BAR --- */}
        <header className="cosmic-card rounded-2xl p-4 flex flex-col gap-3 relative overflow-hidden border border-indigo-500/30">
          <div className="absolute top-0 right-0 -mr-8 -mt-8 w-28 h-28 bg-indigo-500/20 rounded-full blur-2xl pointer-events-none" />
          
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-indigo-600 to-purple-600 flex items-center justify-center shadow-lg shadow-indigo-500/30 border border-indigo-300/40">
                <Sparkles className="w-5 h-5 text-amber-300 animate-pulse" />
              </div>
              <div>
                <h1 className="text-base font-bold text-white tracking-tight leading-tight">
                  Havas & Gökyüzü Rehberi
                </h1>
                <p className="text-xs text-indigo-300/80 font-medium">
                  Ricalül Gayb • Gezegen Saatleri
                </p>
              </div>
            </div>

            {/* Live Clock & Quick Bell Badge */}
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setActiveTab('bildirim')}
                title="Bildirim & Sinyal Ayarları"
                className={`p-2 rounded-xl border transition flex items-center justify-center relative ${
                  notifConfig.enabled
                    ? 'bg-amber-950/60 border-amber-500/40 text-amber-300 hover:bg-amber-900/70'
                    : 'bg-indigo-950/60 border-indigo-800/40 text-slate-400 hover:text-white'
                }`}
              >
                {notifConfig.enabled ? (
                  <Bell className="w-4 h-4 text-amber-400 animate-bounce" />
                ) : (
                  <BellOff className="w-4 h-4" />
                )}
                {isAudioPlaying && (
                  <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-rose-500 rounded-full ring-2 ring-rose-300 animate-ping" />
                )}
              </button>

              <div className="bg-indigo-950/80 border border-indigo-500/30 px-3 py-1.5 rounded-xl text-right">
                <div className="text-xs font-mono font-bold text-amber-300 tracking-wider">
                  {currentTime.toLocaleTimeString('tr-TR')}
                </div>
                <div className="text-[10px] text-slate-400 capitalize">
                  {selectedGun}
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* --- TOP CIRCULAR NAVIGATION BAR (8 Tabs with circular icon buttons) --- */}
        <div className="space-y-1.5">
          <nav className="flex items-center justify-between bg-indigo-950/80 p-2 rounded-2xl border border-indigo-800/50 gap-1 sm:gap-1.5 shadow-xl shadow-indigo-950/60 overflow-x-auto custom-scrollbar">
            {/* Tab 1: Manuel Saat Ayarları & Hicri Takvim (1. Sekme) */}
            <button
              onClick={() => setActiveTab('ayarlar')}
              title="Manuel Saat Ayarları & Hicri Takvim Seçimi"
              className={`w-9 h-9 sm:w-10 sm:h-10 shrink-0 rounded-full flex items-center justify-center transition-all duration-300 ${
                activeTab === 'ayarlar'
                  ? 'bg-gradient-to-tr from-amber-500 to-yellow-400 text-indigo-950 shadow-lg shadow-amber-500/40 ring-2 ring-amber-300 scale-105'
                  : 'bg-indigo-900/60 hover:bg-indigo-800/80 text-indigo-300 hover:text-white border border-indigo-700/40'
              }`}
            >
              <Sliders className="w-4 h-4" />
            </button>

            {/* Tab 2: Gezegen Saatleri (Gezegen Logosu) */}
            <button
              onClick={() => setActiveTab('gezegen')}
              title="Gezegen Saatleri (Aktif Saat & 24 Saatlik Liste)"
              className={`w-9 h-9 sm:w-10 sm:h-10 shrink-0 rounded-full flex items-center justify-center transition-all duration-300 ${
                activeTab === 'gezegen'
                  ? 'bg-gradient-to-tr from-indigo-500 via-purple-500 to-pink-500 text-white shadow-lg shadow-purple-500/40 ring-2 ring-purple-300 scale-105'
                  : 'bg-indigo-900/60 hover:bg-indigo-800/80 text-indigo-300 hover:text-white border border-indigo-700/40'
              }`}
            >
              <Orbit className="w-4 h-4" />
            </button>

            {/* Tab 3: Hicri Takvim & Ay Fazı (Ay Logosu) */}
            <button
              onClick={() => setActiveTab('hicri')}
              title="Hicri Ay & Fazı"
              className={`w-9 h-9 sm:w-10 sm:h-10 shrink-0 rounded-full flex items-center justify-center transition-all duration-300 ${
                activeTab === 'hicri'
                  ? 'bg-gradient-to-tr from-cyan-500 to-blue-600 text-white shadow-lg shadow-cyan-500/40 ring-2 ring-cyan-300 scale-105'
                  : 'bg-indigo-900/60 hover:bg-indigo-800/80 text-indigo-300 hover:text-white border border-indigo-700/40'
              }`}
            >
              <Moon className="w-4 h-4" />
            </button>

            {/* Tab 4: Rical-ül Gayb Pusulası (Pusula Logosu) */}
            <button
              onClick={() => setActiveTab('rical')}
              title="Rical-ül Gayb Pusulası"
              className={`w-9 h-9 sm:w-10 sm:h-10 shrink-0 rounded-full flex items-center justify-center transition-all duration-300 ${
                activeTab === 'rical'
                  ? 'bg-gradient-to-tr from-rose-500 to-orange-500 text-white shadow-lg shadow-rose-500/40 ring-2 ring-rose-300 scale-105'
                  : 'bg-indigo-900/60 hover:bg-indigo-800/80 text-indigo-300 hover:text-white border border-indigo-700/40'
              }`}
            >
              <Compass className="w-4 h-4" />
            </button>

            {/* Tab 5: Özel Vakitler (Baykuş Logosu) */}
            <button
              onClick={() => setActiveTab('ozel')}
              title="Özel Vakitler & Canlı Sayaçlar"
              className={`w-9 h-9 sm:w-10 sm:h-10 shrink-0 rounded-full flex items-center justify-center transition-all duration-300 ${
                activeTab === 'ozel'
                  ? 'bg-gradient-to-tr from-emerald-500 to-teal-500 text-white shadow-lg shadow-emerald-500/40 ring-2 ring-emerald-300 scale-105'
                  : 'bg-indigo-900/60 hover:bg-indigo-800/80 text-indigo-300 hover:text-white border border-indigo-700/40'
              }`}
            >
              <OwlIcon className="w-4 h-4" />
            </button>

            {/* Tab 6: Eşref Saati ve Faziletli Vakitler Tablosu (Altın Parşömen Logosu) */}
            <button
              onClick={() => setActiveTab('esref')}
              title="Eşref Saati ve Faziletli Vakitler Tablosu"
              className={`w-9 h-9 sm:w-10 sm:h-10 shrink-0 rounded-full flex items-center justify-center transition-all duration-300 ${
                activeTab === 'esref'
                  ? 'bg-gradient-to-tr from-yellow-500 via-amber-400 to-yellow-300 text-indigo-950 shadow-lg shadow-amber-500/50 ring-2 ring-yellow-200 scale-105'
                  : 'bg-indigo-900/60 hover:bg-indigo-800/80 text-amber-300/80 hover:text-amber-200 border border-amber-500/30'
              }`}
            >
              <Scroll className="w-4 h-4" />
            </button>

            {/* Tab 7: Günlük Etkiler (Takvim Logosu) */}
            <button
              onClick={() => setActiveTab('gunluk')}
              title="Günlük Etkiler & Said-Nahıs"
              className={`w-9 h-9 sm:w-10 sm:h-10 shrink-0 rounded-full flex items-center justify-center transition-all duration-300 ${
                activeTab === 'gunluk'
                  ? 'bg-gradient-to-tr from-violet-600 to-indigo-600 text-white shadow-lg shadow-indigo-600/40 ring-2 ring-indigo-300 scale-105'
                  : 'bg-indigo-900/60 hover:bg-indigo-800/80 text-indigo-300 hover:text-white border border-indigo-700/40'
              }`}
            >
              <Calendar className="w-4 h-4" />
            </button>

            {/* Tab 8: Bildirim & Sinyal Ayarları (Zil Logosu) */}
            <button
              onClick={() => setActiveTab('bildirim')}
              title="Bildirim & Sinyal Ayarları (16 Vakit & Akrep Burcu)"
              className={`w-9 h-9 sm:w-10 sm:h-10 shrink-0 rounded-full flex items-center justify-center transition-all duration-300 relative ${
                activeTab === 'bildirim'
                  ? 'bg-gradient-to-tr from-amber-500 via-orange-500 to-red-500 text-white shadow-lg shadow-orange-500/40 ring-2 ring-amber-300 scale-105'
                  : notifConfig.enabled
                  ? 'bg-amber-950/70 hover:bg-amber-900 text-amber-300 border border-amber-500/40'
                  : 'bg-indigo-900/60 hover:bg-indigo-800/80 text-indigo-300 hover:text-white border border-indigo-700/40'
              }`}
            >
              <BellRing className="w-4 h-4" />
              {isAudioPlaying && (
                <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-rose-500 rounded-full animate-ping" />
              )}
            </button>
          </nav>

          {/* Active Tab Subtitle Indicator */}
          <div className="flex flex-col items-center justify-center gap-1">
            <span className="text-[11px] font-semibold text-indigo-300/90 bg-indigo-950/60 px-3 py-0.5 rounded-full border border-indigo-800/40">
              {activeTab === 'ayarlar' && '⚙️ Manuel Saat & Hicri Takvim Ayarları'}
              {activeTab === 'gezegen' && '🪐 Gezegen Saatleri & 24 Saatlik Liste'}
              {activeTab === 'hicri' && '🌙 Hicri Ay Fazı & Arabi Durum'}
              {activeTab === 'rical' && '🧭 Rical-ül Gayb Yön Pusulası'}
              {activeTab === 'ozel' && '🦉 Özel Vakitler & Canlı Sayaçlar'}
              {activeTab === 'esref' && '📜 Eşref Saati & Faziletli Vakitler Tablosu'}
              {activeTab === 'gunluk' && '📅 Günlük Havas Etkisi & Said-Nahıs'}
              {activeTab === 'bildirim' && '🔔 Bildirimler & Sinyal Sesleri (16 Vakit)'}
            </span>
            {(activeTab === 'ayarlar' || activeTab === 'bildirim') && (
              <span className="text-[10px] text-slate-400 font-mono">
                💾 Otomatik Kayıtlı
              </span>
            )}
          </div>
        </div>

        {/* ====================================================================== */}
        {/* TAB 1: MANUEL SAAT AYARLARI & HİCRİ TAKVİM SEÇİMİ                      */}
        {/* ====================================================================== */}
        {activeTab === 'ayarlar' && (
          <div className="space-y-4">
            {/* Ayın Akrep Burcu (Kamer-der-Akrep) Giriş & Çıkış Ayarları Card */}
            <div className="cosmic-card rounded-2xl p-4 space-y-3 border border-rose-500/40">
              <div className="flex items-center justify-between border-b border-indigo-800/40 pb-2">
                <span className="text-xs font-bold text-rose-300 flex items-center gap-1.5">
                  <span className="text-sm">♏</span>
                  <ScorpioIcon className="w-3.5 h-3.5 text-rose-400" />
                  Ay Akrep burcu ayarı
                </span>
              </div>

              {/* Saat Dilimi (UTC / Yerel Saat) Seçimi */}
              <div className="bg-indigo-950/80 border border-indigo-700/40 rounded-xl p-2 flex items-center justify-between gap-2">
                <span className="text-[11px] font-medium text-slate-300 flex items-center gap-1">
                  <Globe className="w-3.5 h-3.5 text-cyan-400" /> Saat Formatı:
                </span>
                <div className="flex items-center gap-1 bg-indigo-900/80 p-0.5 rounded-lg border border-indigo-700/60">
                  <button
                    type="button"
                    onClick={() => handleScorpioTimezoneChange('local')}
                    className={`px-2.5 py-1 rounded-md text-[10px] font-bold transition ${
                      scorpioTimezone === 'local'
                        ? 'bg-amber-500 text-indigo-950 shadow'
                        : 'text-indigo-200 hover:text-white'
                    }`}
                  >
                    Yerel / Normal Saat
                  </button>
                  <button
                    type="button"
                    onClick={() => handleScorpioTimezoneChange('utc')}
                    className={`px-2.5 py-1 rounded-md text-[10px] font-bold transition ${
                      scorpioTimezone === 'utc'
                        ? 'bg-cyan-500 text-indigo-950 shadow'
                        : 'text-indigo-200 hover:text-white'
                    }`}
                  >
                    UTC (Greenwich)
                  </button>
                </div>
              </div>

              {/* 4 Adet Giriş (2 Tarih + 2 Saat) */}
              <div className="grid grid-cols-2 gap-2.5">
                {/* 1. Giriş Tarihi */}
                <div>
                  <label className="block text-[10px] font-medium text-amber-200 mb-1 flex items-center gap-1">
                    <Calendar className="w-3 h-3 text-amber-400" /> Akrebe Giriş Tarihi:
                  </label>
                  <input
                    type="date"
                    value={scorpioEntryDate}
                    onChange={(e) => handleScorpioEntryDateChange(e.target.value)}
                    className="w-full bg-indigo-950/80 border border-indigo-700/50 rounded-xl px-2.5 py-1.5 text-xs text-white focus:outline-none focus:border-amber-400 font-mono"
                  />
                </div>

                {/* 2. Giriş Saati */}
                <div>
                  <label className="block text-[10px] font-medium text-amber-200 mb-1 flex items-center gap-1">
                    <Clock className="w-3 h-3 text-amber-400" /> Akrebe Giriş Saati ({scorpioTimezone === 'utc' ? 'UTC' : 'Yerel'}):
                  </label>
                  <input
                    type="time"
                    value={scorpioEntryTime}
                    onChange={(e) => handleScorpioEntryTimeChange(e.target.value)}
                    className="w-full bg-indigo-950/80 border border-indigo-700/50 rounded-xl px-2.5 py-1.5 text-xs text-white focus:outline-none focus:border-amber-400 font-mono"
                  />
                </div>

                {/* 3. Çıkış Tarihi */}
                <div>
                  <label className="block text-[10px] font-medium text-rose-200 mb-1 flex items-center gap-1">
                    <Calendar className="w-3 h-3 text-rose-400" /> Akrepten Çıkış Tarihi:
                  </label>
                  <input
                    type="date"
                    value={scorpioExitDate}
                    onChange={(e) => handleScorpioExitDateChange(e.target.value)}
                    className="w-full bg-indigo-950/80 border border-indigo-700/50 rounded-xl px-2.5 py-1.5 text-xs text-white focus:outline-none focus:border-rose-400 font-mono"
                  />
                </div>

                {/* 4. Çıkış Saati */}
                <div>
                  <label className="block text-[10px] font-medium text-rose-200 mb-1 flex items-center gap-1">
                    <Clock className="w-3 h-3 text-rose-400" /> Akrepten Çıkış Saati ({scorpioTimezone === 'utc' ? 'UTC' : 'Yerel'}):
                  </label>
                  <input
                    type="time"
                    value={scorpioExitTime}
                    onChange={(e) => handleScorpioExitTimeChange(e.target.value)}
                    className="w-full bg-indigo-950/80 border border-indigo-700/50 rounded-xl px-2.5 py-1.5 text-xs text-white focus:outline-none focus:border-rose-400 font-mono"
                  />
                </div>
              </div>
            </div>

            {/* Manuel Saat Ayarları Card */}
            <div className="cosmic-card rounded-2xl p-4 space-y-3 border border-amber-500/40">
              <div className="flex items-center justify-between gap-2 text-xs font-semibold text-indigo-300 border-b border-indigo-800/40 pb-2">
                <span className="flex items-center gap-1.5 font-bold text-amber-300 shrink-0">
                  <Clock className="w-3.5 h-3.5 text-amber-400" /> Manuel Saat Ayarları
                </span>
                <span className="text-[10px] text-slate-400 font-mono">
                  💾 Vakitler & Namaz Saatleri
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                {/* 1. İmsak / Fecr */}
                <div>
                  <label className="block text-[10px] font-medium text-indigo-200 mb-1 flex items-center gap-1">
                    <Clock className="w-3 h-3 text-indigo-400" /> İmsak / Fecr:
                  </label>
                  <input
                    type="time"
                    value={fajrTime}
                    onChange={(e) => handleFajrChange(e.target.value)}
                    className="w-full bg-indigo-950/80 border border-indigo-700/50 rounded-xl px-2.5 py-1.5 text-xs text-white focus:outline-none focus:border-indigo-400 font-mono"
                  />
                </div>

                {/* 2. İmsak Toleransı: (İmsak / Fecr-dən dərhal sonrakı sekme) */}
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <label className="text-[10px] font-medium text-amber-200 flex items-center gap-1">
                      <Clock className="w-3 h-3 text-amber-400" /> İmsak Toleransı:
                    </label>
                    {fajrTolerance > 0 && (
                      <span className="text-[9px] font-mono font-bold text-emerald-300" title="Toleranslı Net İmsak">
                        ({formatSnToSaat(fajrSn)})
                      </span>
                    )}
                  </div>
                  <div className="flex items-center gap-1 w-full bg-indigo-950/80 border border-amber-500/40 rounded-xl px-2 py-1 h-[31px]">
                    <button
                      type="button"
                      onClick={() => handleFajrToleranceChange(Math.max(0, fajrTolerance - 1))}
                      disabled={fajrTolerance <= 0}
                      className="w-5 h-5 rounded bg-indigo-900 hover:bg-rose-900 disabled:opacity-30 text-white font-bold text-xs flex items-center justify-center border border-indigo-700/60 active:scale-95 transition shrink-0"
                      title="1 dəqiqə azaldın"
                    >
                      -
                    </button>
                    <div className="flex-1 text-center font-mono font-bold text-xs text-amber-300 truncate">
                      +{fajrTolerance}m
                    </div>
                    <button
                      type="button"
                      onClick={() => handleFajrToleranceChange(Math.min(25, fajrTolerance + 1))}
                      disabled={fajrTolerance >= 25}
                      className="w-5 h-5 rounded bg-indigo-900 hover:bg-emerald-900 disabled:opacity-30 text-white font-bold text-xs flex items-center justify-center border border-indigo-700/60 active:scale-95 transition shrink-0"
                      title="1 dəqiqə artırın (maks 25)"
                    >
                      +
                    </button>
                  </div>
                </div>

                {/* 3. Gün Doğumu */}
                <div>
                  <label className="block text-[10px] font-medium text-amber-200 mb-1 flex items-center gap-1">
                    <Sun className="w-3 h-3 text-amber-400" /> Gün Doğumu:
                  </label>
                  <input
                    type="time"
                    value={sunriseTime}
                    onChange={(e) => handleSunriseChange(e.target.value)}
                    className="w-full bg-indigo-950/80 border border-indigo-700/50 rounded-xl px-2.5 py-1.5 text-xs text-white focus:outline-none focus:border-amber-400 font-mono"
                  />
                </div>

                {/* 4. Zöhr Namazı */}
                <div>
                  <label className="block text-[10px] font-medium text-yellow-200 mb-1 flex items-center gap-1">
                    <Sun className="w-3 h-3 text-yellow-400" /> Zöhr Namazı:
                  </label>
                  <input
                    type="time"
                    value={dhuhrTime}
                    onChange={(e) => handleDhuhrChange(e.target.value)}
                    className="w-full bg-indigo-950/80 border border-indigo-700/50 rounded-xl px-2.5 py-1.5 text-xs text-white focus:outline-none focus:border-yellow-400 font-mono"
                  />
                </div>

                {/* 5. Əsr Namazı */}
                <div>
                  <label className="block text-[10px] font-medium text-amber-300 mb-1 flex items-center gap-1">
                    <Sun className="w-3 h-3 text-amber-400" /> Əsr Namazı:
                  </label>
                  <input
                    type="time"
                    value={asrTime}
                    onChange={(e) => handleAsrChange(e.target.value)}
                    className="w-full bg-indigo-950/80 border border-indigo-700/50 rounded-xl px-2.5 py-1.5 text-xs text-white focus:outline-none focus:border-amber-400 font-mono"
                  />
                </div>

                {/* 6. Güneş Batımı */}
                <div>
                  <label className="block text-[10px] font-medium text-orange-200 mb-1 flex items-center gap-1">
                    <Sun className="w-3 h-3 text-orange-400" /> Güneş Batımı:
                  </label>
                  <input
                    type="time"
                    value={sunsetTime}
                    onChange={(e) => handleSunsetChange(e.target.value)}
                    className="w-full bg-indigo-950/80 border border-indigo-700/50 rounded-xl px-2.5 py-1.5 text-xs text-white focus:outline-none focus:border-orange-400 font-mono"
                  />
                </div>

                {/* 7. Akşam Ezanı */}
                <div>
                  <label className="block text-[10px] font-medium text-purple-200 mb-1 flex items-center gap-1">
                    <Moon className="w-3 h-3 text-purple-400" /> Akşam Ezanı:
                  </label>
                  <input
                    type="time"
                    value={maghribTime}
                    onChange={(e) => handleMaghribChange(e.target.value)}
                    className="w-full bg-indigo-950/80 border border-indigo-700/50 rounded-xl px-2.5 py-1.5 text-xs text-white focus:outline-none focus:border-purple-400 font-mono"
                  />
                </div>

                {/* 8. Gece Yarısı */}
                <div>
                  <label className="block text-[10px] font-medium text-indigo-200 mb-1 flex items-center gap-1">
                    <Clock className="w-3 h-3 text-indigo-400" /> Gece Yarısı:
                  </label>
                  <input
                    type="time"
                    value={midnightTime}
                    onChange={(e) => handleMidnightChange(e.target.value)}
                    className="w-full bg-indigo-950/80 border border-indigo-700/50 rounded-xl px-2.5 py-1.5 text-xs text-white focus:outline-none focus:border-indigo-400 font-mono"
                  />
                </div>

                {/* 9. Otomatik Doldurma Butonu (Gece Yarısının Yanında) */}
                <div className="flex flex-col justify-end">
                  <label className="block text-[10px] font-medium text-amber-300 mb-1 flex items-center gap-1">
                    <Sparkles className="w-3 h-3 text-amber-400 animate-pulse" /> Şəhər & Universitet:
                  </label>
                  <button
                    type="button"
                    onClick={() => {
                      setFetchStatusMessage(null);
                      setShowAutoFetchModal(true);
                    }}
                    className="w-full bg-gradient-to-r from-amber-500/25 via-indigo-600/40 to-purple-600/30 hover:from-amber-500/35 hover:to-purple-600/50 border border-amber-400/60 hover:border-amber-300 text-amber-200 hover:text-white rounded-xl px-2 py-1.5 text-xs font-bold flex items-center justify-center gap-1.5 transition-all shadow-md active:scale-95 group h-[31px]"
                    title="Şəhər, ölkə və universitet seçərək vaxtları və Hicri tarixi avtomatik doldurun"
                  >
                    <Globe className="w-3.5 h-3.5 text-amber-400 group-hover:rotate-12 transition-transform shrink-0" />
                    <span className="text-[10px] font-bold truncate">🌐 Otomatik Çək</span>
                  </button>
                </div>
              </div>

              {/* Son Yenilənən Məkan, Metod & 10 Dəqiqəlik Otomatik Yeniləmə Barı */}
              <div className="bg-indigo-950/75 border border-indigo-700/50 rounded-xl p-2.5 text-xs space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5 truncate">
                    <MapPin className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                    <span className="truncate text-slate-300 text-[11px]">
                      <strong className="text-amber-300">Aktiv Məkan:</strong> {lastFetchedInfo || `${selectedCity}, ${selectedCountry}`}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleAutoFetchTimes()}
                    disabled={isLoadingTimings}
                    className="text-[11px] text-amber-300 hover:text-amber-200 font-bold flex items-center gap-1.5 shrink-0 px-2.5 py-1 rounded-lg bg-indigo-900/80 border border-indigo-600/50 hover:bg-indigo-800 transition shadow-sm active:scale-95"
                    title="Eyni şəhər və metodla vaxtları indi əl ilə yenilə"
                  >
                    {isLoadingTimings ? (
                      <Loader2 className="w-3.5 h-3.5 animate-spin text-amber-400" />
                    ) : (
                      <RefreshCw className="w-3.5 h-3.5 text-amber-400" />
                    )}
                    Yenilə
                  </button>
                </div>

                {/* 10 Dk Otomatik Yeniləmə Vəziyyəti & Sayğac */}
                <div className="flex items-center justify-between pt-1.5 border-t border-indigo-800/40 text-[10px]">
                  <div className="flex items-center gap-1.5">
                    <span className={`w-2 h-2 rounded-full ${autoRefreshEnabled ? 'bg-emerald-400 animate-pulse' : 'bg-slate-500'}`} />
                    <span className="text-slate-300 font-medium">
                      10 Dk Otomatik Yeniləmə:
                    </span>
                    <span className={`font-bold ${autoRefreshEnabled ? 'text-emerald-300' : 'text-slate-400'}`}>
                      {autoRefreshEnabled ? 'Aktiv' : 'Deaktiv'}
                    </span>
                  </div>

                  <div className="flex items-center gap-2 font-mono">
                    {autoRefreshEnabled && (
                      <span className="text-amber-300 font-semibold bg-indigo-900/60 px-2 py-0.5 rounded border border-indigo-700/50">
                        ⏳ Sıradakı: {Math.floor(autoRefreshCountdown / 60).toString().padStart(2, '0')}:{(autoRefreshCountdown % 60).toString().padStart(2, '0')}
                      </span>
                    )}
                    <span className="text-slate-400">
                      (Son: {lastAutoRefreshTime})
                    </span>
                  </div>
                </div>
              </div>

              {/* Hesaplanan Gezegen Saati Süreleri Bilgi Rozeti */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
                <div className="bg-amber-950/40 border border-amber-500/30 rounded-xl p-2.5 text-[11px] space-y-1">
                  <div className="text-amber-300 font-bold flex items-center justify-between">
                    <span className="flex items-center gap-1">☀️ Gündüz 1 Gezegen Saati:</span>
                    <span className="text-white font-mono font-bold bg-amber-900/60 px-2 py-0.5 rounded border border-amber-500/40">
                      {gunduzSaatUzunluk.tamMetin}
                    </span>
                  </div>
                  <div className="text-[10px] text-amber-200/80">
                    Toplam Gündüz: <strong>{gunduzToplamSure.metin}</strong> ({gunduzToplamSure.totalMinutes} dk ÷ 12)
                  </div>
                  <div className="text-[9px] text-slate-400">
                    (Doğuş {sunriseTime} – Gün Batışı {sunsetTime})
                  </div>
                </div>

                <div className="bg-purple-950/40 border border-purple-500/30 rounded-xl p-2.5 text-[11px] space-y-1">
                  <div className="text-purple-300 font-bold flex items-center justify-between">
                    <span className="flex items-center gap-1">🌙 Gece 1 Gezegen Saati:</span>
                    <span className="text-white font-mono font-bold bg-purple-900/60 px-2 py-0.5 rounded border border-purple-500/40">
                      {geceSaatUzunluk.tamMetin}
                    </span>
                  </div>
                  <div className="text-[10px] text-purple-200/80">
                    Toplam Gece: <strong>{geceToplamSure.metin}</strong> ({geceToplamSure.totalMinutes} dk ÷ 12)
                  </div>
                  <div className="text-[9px] text-slate-400">
                    (Gün Batımı {sunsetTime} – Gün Doğumu {sunriseTime})
                  </div>
                </div>
              </div>
            </div>

            {/* Hicri Takvim Seçimi (Manuel) Card */}
            <div className="cosmic-card rounded-2xl p-4 space-y-3 border border-indigo-500/40">
              <div className="flex items-center justify-between border-b border-indigo-800/40 pb-2">
                <span className="text-xs font-bold text-amber-300 flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 text-amber-400" /> Hicri Takvim Seçimi (Manuel)
                </span>
                <span className="bg-amber-500/20 text-amber-300 border border-amber-500/40 px-2 py-0.5 rounded-full text-[10px] font-bold flex items-center gap-1">
                  💾 Kayıtlı
                </span>
              </div>

              {/* Editable Hijri Controls */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {/* Hijri Month Selector */}
                <div>
                  <label className="block text-[11px] font-semibold text-indigo-200 mb-1">
                    Hicri Ay:
                  </label>
                  <select
                    value={hicriAy}
                    onChange={(e) => handleAyChange(Number(e.target.value))}
                    className="w-full bg-indigo-950/80 border border-indigo-700/50 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-indigo-400"
                  >
                    {Object.entries(hicriAylarListesi).map(([key, name]) => (
                      <option key={key} value={key}>
                        {key}. {name}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Hijri Day Input with + / - Buttons */}
                <div>
                  <label className="block text-[11px] font-semibold text-indigo-200 mb-1">
                    Hicri Gün (1-30):
                  </label>
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => handleGunChange(hicriGun - 1)}
                      className="bg-indigo-900/80 hover:bg-indigo-800 text-white p-2 rounded-xl border border-indigo-700/50 text-xs font-bold"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <input
                      type="number"
                      min="1"
                      max="30"
                      value={hicriGun}
                      onChange={(e) => handleGunChange(Number(e.target.value))}
                      className="w-full bg-indigo-950/80 border border-indigo-700/50 rounded-xl px-3 py-2 text-xs text-center text-amber-300 font-bold font-mono focus:outline-none focus:border-indigo-400"
                    />
                    <button
                      type="button"
                      onClick={() => handleGunChange(hicriGun + 1)}
                      className="bg-indigo-900/80 hover:bg-indigo-800 text-white p-2 rounded-xl border border-indigo-700/50 text-xs font-bold"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Slider Quick Picker */}
              <div>
                <div className="flex justify-between text-[10px] text-indigo-300 mb-1">
                  <span>1. Gün</span>
                  <span className="font-bold text-amber-300">{hicriGun}. Gün Seçili</span>
                  <span>30. Gün</span>
                </div>
                <input
                  type="range"
                  min="1"
                  max="30"
                  value={hicriGun}
                  onChange={(e) => handleGunChange(Number(e.target.value))}
                  className="w-full accent-amber-400 bg-indigo-950 h-2 rounded-lg cursor-pointer"
                />
              </div>
            </div>
          </div>
        )}

        {/* ====================================================================== */}
        {/* TAB 2: GEZEGEN SAATLERİ (AKTİF SAAT & 24 SAATLİK LİSTE)                */}
        {/* ====================================================================== */}
        {activeTab === 'gezegen' && (
          <div className="space-y-4">
            {/* Active Planet Hour Card */}
            <div className="cosmic-card rounded-2xl p-4 relative overflow-hidden border border-indigo-500/40 glow-purple space-y-3">
              {/* Day Planet Badge & Info */}
              <div className="flex items-center justify-between bg-gradient-to-r from-indigo-950/90 via-purple-950/70 to-indigo-950/90 border border-indigo-500/40 px-3.5 py-2 rounded-xl">
                <div className="flex items-center gap-2 text-xs text-slate-200">
                  <Sparkles className="w-3.5 h-3.5 text-amber-400 animate-pulse" />
                  <span className="font-medium">Günün Gezegeni <span className="text-indigo-300 capitalize">({selectedGun})</span>:</span>
                </div>
                <div className="text-xs font-bold text-amber-300 flex items-center gap-1.5">
                  <span className="text-sm">{gunGezegenleri[selectedGun]?.sembol}</span>
                  <span>{gunGezegenleri[selectedGun]?.ad}</span>
                  <span className="text-amber-200/80">({gunGezegenleri[selectedGun]?.arapca})</span>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 bg-indigo-500/20 text-indigo-300 border border-indigo-400/30 px-2.5 py-1 rounded-full text-xs font-semibold">
                  <Star className="w-3 h-3 text-amber-300 animate-spin" />
                  Aktif Gezegen Saati
                </span>
                <span className="text-xs text-slate-400 font-mono">
                  {aktifSaat ? `${aktifSaat.tip} ${aktifSaat.no}. Saat` : '—'}
                </span>
              </div>

              {aktifSaat ? (
                <div className="space-y-2 pt-1">
                  <div className="text-2xl font-black text-amber-300 tracking-wide flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span>{aktifSaat.gezegen}</span>
                      <span className={`text-xs px-2 py-0.5 rounded-full font-bold border ${
                        aktifSaat.durum === 'nahis' 
                          ? 'bg-rose-500/20 text-rose-300 border-rose-500/40' 
                          : 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
                      }`}>
                        {aktifSaat.durum === 'nahis' ? 'Şer / Nahıs' : 'Hayır / Said'}
                      </span>
                    </div>

                    <span className="text-xs font-mono font-bold text-slate-300 bg-indigo-900/60 px-2.5 py-1 rounded-lg border border-indigo-700/50">
                      Süre: {aktifSaat.tip === 'Gündüz' ? gunduzSaatUzunluk.tamMetin : geceSaatUzunluk.tamMetin}
                    </span>
                  </div>

                  <div className="flex items-center justify-between text-xs text-indigo-200 pt-1">
                    <span className="font-mono">
                      Aralık: {formatSnToSaat(aktifSaat.baslangic)} – {formatSnToSaat(aktifSaat.bitis)}
                    </span>
                    <span className="bg-indigo-600 text-white font-mono px-2.5 py-1 rounded-lg font-bold shadow shadow-indigo-600/50">
                      Kalan: {Math.floor(kalanSn / 60)} dk {String(kalanSn % 60).padStart(2, '0')} sn
                    </span>
                  </div>
                </div>
              ) : (
                <div className="text-xs text-slate-400 py-3 text-center">
                  Gezegen saati hesaplanıyor...
                </div>
              )}
            </div>

            {/* Gezegen Saati Uzunluğu & Hesaplama Formülü Kartı */}
            <div className="cosmic-card rounded-2xl p-4 space-y-3 border border-amber-500/40 bg-gradient-to-b from-indigo-950/90 to-purple-950/80">
              <div className="flex items-center justify-between border-b border-indigo-800/40 pb-2">
                <span className="text-xs font-bold text-amber-300 flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-amber-400" /> Gezegen Saati Uzunluğu & Hesabı
                </span>
                <span className="text-[10px] bg-amber-500/20 text-amber-300 border border-amber-500/40 px-2 py-0.5 rounded-full font-bold">
                  Gündüz / Gece ÷ 12
                </span>
              </div>

              <div className="space-y-3 text-xs">
                {/* 1. GÜNDÜZ HESABI */}
                <div className="bg-amber-950/40 border border-amber-500/30 rounded-xl p-3 space-y-1.5">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-amber-300 flex items-center gap-1.5">
                      <Sun className="w-3.5 h-3.5 text-amber-400" /> Gündüz Gezegen Saati:
                    </span>
                    <span className="font-mono font-bold text-amber-200 text-[11px] bg-amber-900/60 px-2 py-0.5 rounded border border-amber-500/30">
                      {gunduzSaatUzunluk.tamMetin}
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-300 leading-relaxed">
                    Gün Doğumu (<strong className="text-amber-200">{sunriseTime}</strong>) ile Gün Batışı (<strong className="text-amber-200">{sunsetTime}</strong>) arası toplam gündüz süresi <strong className="text-white">{gunduzToplamSure.metin}</strong> ({gunduzToplamSure.totalMinutes} dakika) 12 eşit parçaya bölünür.
                  </p>
                  <div className="bg-indigo-950/80 rounded-lg p-2 border border-indigo-800/60 text-[11px] text-amber-300 font-medium">
                    👉 <strong>Cevap:</strong> Gündüzün her gezegen saati <span className="font-bold text-white underline decoration-amber-400">{gunduzSaatUzunluk.tamMetin}</span> ({gunduzSaatUzunluk.totalMinutes} dk {gunduzSaatUzunluk.seconds > 0 ? `${gunduzSaatUzunluk.seconds} sn` : ''}).
                  </div>
                </div>

                {/* 2. GECE HESABI */}
                <div className="bg-purple-950/40 border border-purple-500/30 rounded-xl p-3 space-y-1.5">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-purple-300 flex items-center gap-1.5">
                      <Moon className="w-3.5 h-3.5 text-purple-400" /> Gece Gezegen Saati:
                    </span>
                    <span className="font-mono font-bold text-purple-200 text-[11px] bg-purple-900/60 px-2 py-0.5 rounded border border-purple-500/30">
                      {geceSaatUzunluk.tamMetin}
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-300 leading-relaxed">
                    Gün Batımı (<strong className="text-purple-200">{sunsetTime}</strong>) ile ertesi Gün Doğumu (<strong className="text-purple-200">{sunriseTime}</strong>) arası toplam gece süresi <strong className="text-white">{geceToplamSure.metin}</strong> ({geceToplamSure.totalMinutes} dakika) 12 eşit parçaya bölünür.
                  </p>
                  <div className="bg-indigo-950/80 rounded-lg p-2 border border-indigo-800/60 text-[11px] text-purple-300 font-medium">
                    👉 <strong>Cevap:</strong> Gecenin her gezegen saati <span className="font-bold text-white underline decoration-purple-400">{geceSaatUzunluk.tamMetin}</span> ({geceSaatUzunluk.totalMinutes} dk {geceSaatUzunluk.seconds > 0 ? `${geceSaatUzunluk.seconds} sn` : ''}).
                  </div>
                </div>
              </div>
            </div>

            {/* Full 24 Hour Planet Table */}
            <div className="cosmic-card rounded-2xl p-4 space-y-3">
              <div className="flex items-center justify-between border-b border-indigo-800/40 pb-2">
                <span className="text-xs font-bold text-indigo-200 flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-indigo-400" /> 24 Saatlik Gezegen Listesi ({selectedGun.toUpperCase()})
                </span>
                <button
                  onClick={() => setShowGezegenList(!showGezegenList)}
                  className="text-xs text-indigo-400 hover:text-white flex items-center gap-1"
                >
                  {showGezegenList ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                </button>
              </div>

              {showGezegenList && (
                <div className="space-y-3 text-xs max-h-96 overflow-y-auto pr-1">
                  {/* 1. Nighttime hours FIRST */}
                  <div className="font-bold text-purple-300 text-[11px] uppercase tracking-wider flex items-center justify-between">
                    <span className="flex items-center gap-1">
                      <Moon className="w-3.5 h-3.5 text-purple-400" /> 🌙 {geceGunuAdlari[selectedGun] || 'Gece'} Saatleri (1 - 12)
                    </span>
                    <span className="text-[10px] text-purple-200/90 font-mono font-bold">
                      1 Saat = {geceSaatUzunluk.tamMetin}
                    </span>
                  </div>
                  <div className="text-[10px] text-purple-300/80 italic pb-0.5">
                    ({oncekiGunAdlari[selectedGun] || 'Önceki gün'} akşam ezanı [{maghribTime}] ile başlar)
                  </div>

                  <div className="space-y-1">
                    {saatlerArray.slice(0, 12).map((item, idx) => {
                      const isAktif = idx === aktifIndex;
                      const blinkClass = isAktif
                        ? (item.durum === 'nahis' ? 'blink-nahis ring-1 ring-rose-400' : 'blink-said ring-1 ring-emerald-400')
                        : 'bg-indigo-950/40 text-slate-300 hover:bg-indigo-900/30';

                      return (
                        <div
                          key={`gece-${idx}`}
                          className={`p-2 rounded-xl flex items-center justify-between transition border ${
                            isAktif ? 'border-amber-400/80 font-bold shadow-md shadow-indigo-950' : 'border-indigo-900/30'
                          } ${blinkClass}`}
                        >
                          <div className="flex items-center gap-2">
                            {isAktif && <span className="text-amber-300 text-xs animate-bounce">👉</span>}
                            <span className="font-mono font-semibold w-14 text-slate-200">{item.no}. Gece</span>
                            <span className="font-semibold text-purple-200">{item.gezegen}</span>
                          </div>
                          <div className="flex items-center gap-2 font-mono text-[11px]">
                            <span className="text-slate-300">{formatSnToSaat(item.baslangic)} - {formatSnToSaat(item.bitis)}</span>
                            <span className={`text-[10px] px-1.5 py-0.5 rounded font-bold ${
                              item.durum === 'nahis' ? 'bg-rose-950/80 text-rose-300 border border-rose-500/40' : 'bg-emerald-950/80 text-emerald-300 border border-emerald-500/40'
                            }`}>
                              {item.durum === 'nahis' ? 'Nahıs' : 'Said'}
                            </span>
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {/* 2. Daytime hours SECOND */}
                  <div className="font-bold text-amber-300 text-[11px] uppercase tracking-wider flex items-center justify-between pt-2">
                    <span className="flex items-center gap-1">
                      <Sun className="w-3.5 h-3.5 text-amber-400" /> ☀️ Gündüz Saatleri (1 - 12)
                    </span>
                    <span className="text-[10px] text-amber-200/90 font-mono font-bold">
                      1 Saat = {gunduzSaatUzunluk.tamMetin}
                    </span>
                  </div>
                  <div className="text-[10px] text-amber-300/80 italic pb-0.5">
                    ({selectedGun.charAt(0).toUpperCase() + selectedGun.slice(1)} gün doğumu [{sunriseTime}] ile başlar)
                  </div>

                  <div className="space-y-1">
                    {saatlerArray.slice(12, 24).map((item, idx) => {
                      const absoluteIdx = idx + 12;
                      const isAktif = absoluteIdx === aktifIndex;
                      const blinkClass = isAktif
                        ? (item.durum === 'nahis' ? 'blink-nahis ring-1 ring-rose-400' : 'blink-said ring-1 ring-emerald-400')
                        : 'bg-indigo-950/40 text-slate-300 hover:bg-indigo-900/30';

                      return (
                        <div
                          key={`gunduz-${idx}`}
                          className={`p-2 rounded-xl flex items-center justify-between transition border ${
                            isAktif ? 'border-amber-400/80 font-bold shadow-md shadow-indigo-950' : 'border-indigo-900/30'
                          } ${blinkClass}`}
                        >
                          <div className="flex items-center gap-2">
                            {isAktif && <span className="text-amber-300 text-xs animate-bounce">👉</span>}
                            <span className="font-mono font-semibold w-14 text-slate-200">{item.no}. Gündüz</span>
                            <span className="font-semibold text-amber-200">{item.gezegen}</span>
                          </div>
                          <div className="flex items-center gap-2 font-mono text-[11px]">
                            <span className="text-slate-300">{formatSnToSaat(item.baslangic)} - {formatSnToSaat(item.bitis)}</span>
                            <span className={`text-[10px] px-1.5 py-0.5 rounded font-bold ${
                              item.durum === 'nahis' ? 'bg-rose-950/80 text-rose-300 border border-rose-500/40' : 'bg-emerald-950/80 text-emerald-300 border border-emerald-500/40'
                            }`}>
                              {item.durum === 'nahis' ? 'Nahıs' : 'Said'}
                            </span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* ====================================================================== */}
        {/* TAB 3: HİCRİ AY FAZI & ARABİ GÜN HAVAS DURUMU                           */}
        {/* ====================================================================== */}
        {activeTab === 'hicri' && (
          <div className="space-y-4">
            {/* 3D Interactive Moon Phase Card */}
            <div className="cosmic-card rounded-2xl p-5 flex flex-col items-center justify-center space-y-3 text-center border border-cyan-500/40 glow-purple">
              <div className="w-28 h-28 my-1 relative flex items-center justify-center">
                <svg width="110" height="110" viewBox="0 0 100 100">
                  {renderMoonSvgPath(hicriGun)}
                </svg>
              </div>

              <div className="text-base font-bold text-white tracking-wide">
                {moonPhaseName}
              </div>
              <div className="text-xs text-cyan-300 font-medium">
                {ayIsmi} Ayı {hicriGun}. Gün
              </div>

              {/* Arabi Durum Banner */}
              <div className={`w-full py-2 px-3 rounded-xl border text-xs font-bold text-center mt-2 ${arabiDurumClass}`}>
                {arabiDurumText}
              </div>
            </div>

            {/* Ayın Əqrəb Bürcü (Qəmər-dər-Əqrəb) 3D / Celestial Interactive Card */}
            <div className={`cosmic-card rounded-2xl p-5 flex flex-col items-center justify-center space-y-3 text-center border transition-all ${
              scorpioStatus === 'active'
                ? 'border-rose-500 shadow-xl shadow-rose-950/60 bg-rose-950/25 glow-purple'
                : 'border-rose-500/40 glow-purple'
            }`}>
              {/* Large Epic Animated Scorpio Celestial Emblem */}
              <div className="w-28 h-28 my-1 relative flex items-center justify-center">
                <svg width="110" height="110" viewBox="0 0 100 100">
                  {renderScorpioSvgPath(scorpioStatus)}
                </svg>
              </div>

              <div className="text-base font-bold text-white tracking-wide flex items-center justify-center gap-1.5">
                <span className="text-rose-400 text-lg">♏</span> Ay Akrep Burcunda
              </div>
              <div className="text-xs text-rose-300/90 font-medium">
                Zodyak Burcu: Akrep (Scorpio) • {scorpioTimezone === 'utc' ? 'UTC (Greenwich) Saati' : 'Yerel Saat Formatı'}
              </div>

              {/* Status Banner in exact same style as Arabi Durum Banner */}
              <div className={`w-full py-2 px-3 rounded-xl border text-xs font-bold text-center mt-2 ${
                scorpioStatus === 'active'
                  ? 'bg-rose-500/20 text-rose-300 border-rose-500/60 shadow-[0_0_12px_rgba(244,63,94,0.3)] animate-pulse'
                  : scorpioStatus === 'before'
                  ? 'bg-amber-500/15 text-amber-300 border-amber-500/40'
                  : 'bg-emerald-500/15 text-emerald-300 border-emerald-500/40'
              }`}>
                {scorpioStatus === 'active'
                  ? '⚠️ Ay Akrep Burcunda Aktiftir (Olumsuz / Önemli İşlerden Kaçınma Vakti)'
                  : scorpioStatus === 'before'
                  ? '⏳ Akrep Burcuna Giriş Bekleniyor (Henüz Girmedi)'
                  : '✓ Akrep Burcu Dönemi Tamamlandı (Çıkış Gerçekleşti)'}
              </div>

              {/* Live Countdowns Grid / Cards */}
              <div className="w-full space-y-2.5 pt-1 text-left">
                {/* Girmesine Kalan Zaman Sayacı */}
                <div className="bg-indigo-950/80 border border-indigo-700/40 rounded-xl p-2.5 space-y-1.5">
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="text-amber-200 font-semibold flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-amber-400" /> Akrebe Girmesine Kalan Zaman:
                    </span>
                    <span className="text-[10px] text-slate-400 font-mono">
                      {scorpioEntryDate} {scorpioEntryTime}
                    </span>
                  </div>

                  {scorpioEntryCountdown ? (
                    <div className="grid grid-cols-4 gap-1.5 pt-0.5">
                      <div className="bg-indigo-900/80 border border-amber-500/30 rounded-lg py-1 px-1 text-center">
                        <div className="text-sm font-mono font-bold text-amber-300">{scorpioEntryCountdown.days}</div>
                        <div className="text-[9px] text-slate-400 font-medium">Gün</div>
                      </div>
                      <div className="bg-indigo-900/80 border border-amber-500/30 rounded-lg py-1 px-1 text-center">
                        <div className="text-sm font-mono font-bold text-amber-300">{String(scorpioEntryCountdown.hours).padStart(2, '0')}</div>
                        <div className="text-[9px] text-slate-400 font-medium">Saat</div>
                      </div>
                      <div className="bg-indigo-900/80 border border-amber-500/30 rounded-lg py-1 px-1 text-center">
                        <div className="text-sm font-mono font-bold text-amber-300">{String(scorpioEntryCountdown.minutes).padStart(2, '0')}</div>
                        <div className="text-[9px] text-slate-400 font-medium">Dakika</div>
                      </div>
                      <div className="bg-indigo-900/80 border border-amber-500/30 rounded-lg py-1 px-1 text-center">
                        <div className="text-sm font-mono font-bold text-amber-300 animate-pulse">{String(scorpioEntryCountdown.seconds).padStart(2, '0')}</div>
                        <div className="text-[9px] text-slate-400 font-medium">Saniye</div>
                      </div>
                    </div>
                  ) : (
                    <div className="text-xs font-semibold text-emerald-300 py-0.5 flex items-center gap-1">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> Giriş gerçekleşti (Akrep başladı)
                    </div>
                  )}
                </div>

                {/* Çıkmasına Kalan Zaman Sayacı */}
                <div className="bg-indigo-950/80 border border-indigo-700/40 rounded-xl p-2.5 space-y-1.5">
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="text-rose-200 font-semibold flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-rose-400" /> Akrepten Çıkmasına Kalan Zaman:
                    </span>
                    <span className="text-[10px] text-slate-400 font-mono">
                      {scorpioExitDate} {scorpioExitTime}
                    </span>
                  </div>

                  {scorpioStatus === 'before' ? (
                    <div className="text-xs font-semibold text-amber-200/90 py-1 flex items-center gap-1.5 bg-indigo-900/60 rounded-lg px-2.5 border border-indigo-700/40">
                      <Clock className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                      Giriş gerçekleştikten sonra sayılacak (Henüz girmedi)
                    </div>
                  ) : scorpioStatus === 'active' && scorpioExitCountdown ? (
                    <div className="grid grid-cols-4 gap-1.5 pt-0.5">
                      <div className="bg-indigo-900/80 border border-rose-500/30 rounded-lg py-1 px-1 text-center">
                        <div className="text-sm font-mono font-bold text-rose-300">{scorpioExitCountdown.days}</div>
                        <div className="text-[9px] text-slate-400 font-medium">Gün</div>
                      </div>
                      <div className="bg-indigo-900/80 border border-rose-500/30 rounded-lg py-1 px-1 text-center">
                        <div className="text-sm font-mono font-bold text-rose-300">{String(scorpioExitCountdown.hours).padStart(2, '0')}</div>
                        <div className="text-[9px] text-slate-400 font-medium">Saat</div>
                      </div>
                      <div className="bg-indigo-900/80 border border-rose-500/30 rounded-lg py-1 px-1 text-center">
                        <div className="text-sm font-mono font-bold text-rose-300">{String(scorpioExitCountdown.minutes).padStart(2, '0')}</div>
                        <div className="text-[9px] text-slate-400 font-medium">Dakika</div>
                      </div>
                      <div className="bg-indigo-900/80 border border-rose-500/30 rounded-lg py-1 px-1 text-center">
                        <div className="text-sm font-mono font-bold text-rose-300 animate-pulse">{String(scorpioExitCountdown.seconds).padStart(2, '0')}</div>
                        <div className="text-[9px] text-slate-400 font-medium">Saniye</div>
                      </div>
                    </div>
                  ) : (
                    <div className="text-xs font-semibold text-slate-300 py-0.5 flex items-center gap-1">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> Çıkış vakti geçti (Akrep tamamlandı)
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Hicri Takvim & İslam Gün Keçidi Məlumat və Otomatik Çək Kartı */}
            <div className="cosmic-card rounded-2xl p-4 space-y-3 border border-indigo-500/40">
              <div className="flex items-center justify-between border-b border-indigo-800/40 pb-2">
                <span className="text-xs font-bold text-amber-300 flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 text-amber-400" /> İslam Təqvimi & Avtomatik Sinxronizasiya
                </span>
                <span className="text-[10px] font-mono text-cyan-300 font-bold bg-indigo-950/80 border border-cyan-500/30 px-2 py-0.5 rounded-full">
                  {ayIsmi} • {hicriGun}. Gün
                </span>
              </div>

              {/* İslam Gün Qaydası Göstəricisi */}
              <div className="bg-indigo-950/80 border border-indigo-700/40 rounded-xl p-2.5 text-xs space-y-1">
                <div className="flex items-center justify-between text-[11px]">
                  <span className="text-slate-300 font-medium flex items-center gap-1">
                    <Moon className="w-3 h-3 text-purple-400" /> Akşam Ezanı:
                  </span>
                  <span className="font-mono font-bold text-amber-300">
                    {maghribTime}
                  </span>
                </div>
                <div className="text-[10.5px] leading-relaxed pt-0.5">
                  {simdiSaniye >= maghribSn ? (
                    <span className="text-emerald-300 font-semibold flex items-center gap-1">
                      ✓ Akşam azanı daxil olduğu üçün İslami qaydaya görə növbəti Hicri gün qüvvədədir.
                    </span>
                  ) : (
                    <span className="text-amber-200/90 flex items-center gap-1">
                      ⏳ Akşam azanından ({maghribTime}) sonra avtomatik olaraq növbəti Hicri günə keçəcək.
                    </span>
                  )}
                </div>
              </div>

              {/* Otomatik Çək Düyməsi */}
              <button
                type="button"
                onClick={() => handleAutoFetchTimes()}
                disabled={isLoadingTimings}
                className="w-full bg-gradient-to-r from-amber-500/30 via-indigo-600/50 to-purple-600/40 hover:from-amber-500/40 hover:to-purple-600/60 border border-amber-400/60 text-amber-200 hover:text-white rounded-xl px-3 py-2 text-xs font-bold flex items-center justify-center gap-2 transition-all shadow-md active:scale-95"
              >
                {isLoadingTimings ? (
                  <>
                    <Loader2 className="w-3.5 h-3.5 animate-spin text-amber-400" />
                    <span>Hicri Tarix Yenilənir...</span>
                  </>
                ) : (
                  <>
                    <Globe className="w-3.5 h-3.5 text-amber-400" />
                    <span>🌐 Hicri Təqvimi Avtomatik Çək & Yenilə</span>
                  </>
                )}
              </button>
            </div>
          </div>
        )}

        {/* ====================================================================== */}
        {/* TAB 4: RİCALÜL GAYB PUSULASI                                          */}
        {/* ====================================================================== */}
        {activeTab === 'rical' && (
          <div className="space-y-4">
            {/* Ricalül Gayb Compass Card */}
            <div className="cosmic-card rounded-2xl p-4 space-y-3 border border-rose-500/40">
              <div className="flex items-center justify-between border-b border-indigo-800/40 pb-2">
                <span className="text-xs font-bold text-indigo-200 flex items-center gap-1.5">
                  <Compass className="w-4 h-4 text-rose-400" /> Ricalül Gayb Yön Pusulası
                </span>
                <span className="text-xs font-mono font-bold text-amber-300">
                  {ricalulGaybAci}°
                </span>
              </div>

              {/* Celestial Compass Visual */}
              <div className="flex flex-col items-center justify-center py-2">
                <div className="w-52 h-52 rounded-full border-2 border-indigo-700/60 relative flex items-center justify-center bg-gradient-to-b from-indigo-950/90 to-slate-950 shadow-inner">
                  {/* Compass Points */}
                  <span className="absolute top-2 text-[10px] font-bold text-indigo-300">N (0°)</span>
                  <span className="absolute top-6 right-7 text-[9px] font-bold text-slate-400">NE</span>
                  <span className="absolute right-2 text-[10px] font-bold text-indigo-300">E (90°)</span>
                  <span className="absolute bottom-6 right-7 text-[9px] font-bold text-slate-400">SE</span>
                  <span className="absolute bottom-2 text-[10px] font-bold text-indigo-300">S (180°)</span>
                  <span className="absolute bottom-6 left-7 text-[9px] font-bold text-slate-400">SW</span>
                  <span className="absolute left-2 text-[10px] font-bold text-indigo-300">W (270°)</span>
                  <span className="absolute top-6 left-7 text-[9px] font-bold text-slate-400">NW</span>

                  {/* Compass Needle */}
                  <div
                    className="w-1.5 h-22 bg-gradient-to-b from-rose-500 via-rose-400 to-indigo-200 absolute top-4 left-[calc(50%-3px)] rounded-full origin-[50%_88px] transition-transform duration-1000 shadow-lg shadow-rose-500/50"
                    style={{ transform: `rotate(${ricalulGaybAci}deg)` }}
                  />

                  {/* Center Dot */}
                  <div className="w-3.5 h-3.5 bg-amber-300 rounded-full z-10 shadow-md shadow-amber-300/80 border border-white" />
                </div>

                <div className="mt-3 text-xs font-bold text-amber-300">
                  Ricalül Gayb Yönü: <span className="text-white">{ricalulGaybYon}</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ====================================================================== */}
        {/* TAB 5: ÖZEL VAKİTLER & CANLI SAYAÇLAR (BAYKUŞ LOGOSU)                  */}
        {/* ====================================================================== */}
        {activeTab === 'ozel' && (
          <div className="space-y-4">
            {/* Canlı Özel Vakitler Kartı */}
            <div className="cosmic-card rounded-2xl p-4 space-y-3 border border-emerald-500/40">
              <div className="flex items-center justify-between border-b border-indigo-800/40 pb-2">
                <span className="text-xs font-bold text-indigo-200 flex items-center gap-1.5">
                  <OwlIcon className="w-4 h-4 text-emerald-400" /> Özel Vakitler & Canlı Sayaçlar
                </span>
                <span className="text-[10px] text-amber-300 font-mono">
                  ⏱️ 5 Manuel Vakte Göre Canlı
                </span>
              </div>

              <div className="grid grid-cols-1 gap-2.5 text-xs">
                {/* 1. İşrak Vakti */}
                <div className={`p-3 rounded-xl border transition-all ${
                  israkStatus.isActive
                    ? 'bg-rose-950/40 border-rose-500/50 shadow-md shadow-rose-900/20'
                    : 'bg-indigo-950/60 border-indigo-800/40'
                }`}>
                  <div className="flex items-center justify-between">
                    <div className="font-bold text-white flex items-center gap-1.5">
                      <Sun className="w-3.5 h-3.5 text-amber-400" />
                      İşrak Vakti (Sabah Kerahet Çıkışı)
                    </div>
                    <span className={`px-2 py-0.5 rounded-md text-[10px] font-bold border ${israkStatus.badgeColor}`}>
                      {israkStatus.statusBadge}
                    </span>
                  </div>
                  <div className="flex items-center justify-between mt-1 text-[11px]">
                    <span className="text-amber-200/90 font-mono">
                      {sunriseTime} – {formatSnToSaat(israkBitisSn)}
                    </span>
                    <span className="font-mono font-bold text-amber-300">
                      {israkStatus.countdownText}
                    </span>
                  </div>
                  <p className="text-[10px] text-slate-400 mt-1">
                    Güneş doğduktan sonraki ilk 45 dakika kerahettir. Bitişinde İşrak/Duha ibadeti başlar.
                  </p>
                </div>

                {/* 2. İstiva / Zeval Vakti */}
                <div className={`p-3 rounded-xl border transition-all ${
                  istivaStatus.isActive
                    ? 'bg-rose-950/40 border-rose-500/50 shadow-md shadow-rose-900/20'
                    : 'bg-indigo-950/60 border-indigo-800/40'
                }`}>
                  <div className="flex items-center justify-between">
                    <div className="font-bold text-white flex items-center gap-1.5">
                      <Sun className="w-3.5 h-3.5 text-orange-400" />
                      İstiva / Zeval Vakti (Öğle Öncesi Kerahet)
                    </div>
                    <span className={`px-2 py-0.5 rounded-md text-[10px] font-bold border ${istivaStatus.badgeColor}`}>
                      {istivaStatus.statusBadge}
                    </span>
                  </div>
                  <div className="flex items-center justify-between mt-1 text-[11px]">
                    <span className="text-orange-200/90 font-mono">
                      {formatSnToSaat(istivaBaslangicSn)} – {formatSnToSaat(istivaBitisSn)}
                    </span>
                    <span className="font-mono font-bold text-amber-300">
                      {istivaStatus.countdownText}
                    </span>
                  </div>
                  <p className="text-[10px] text-slate-400 mt-1">
                    Gündüzün tam ortasında (Öğle zevali öncesi ~35 dk) namaz ve ameller için kerahet vaktidir.
                  </p>
                </div>

                {/* 3. Gurub Vakti */}
                <div className={`p-3 rounded-xl border transition-all ${
                  gurubStatus.isActive
                    ? 'bg-rose-950/40 border-rose-500/50 shadow-md shadow-rose-900/20'
                    : 'bg-indigo-950/60 border-indigo-800/40'
                }`}>
                  <div className="flex items-center justify-between">
                    <div className="font-bold text-white flex items-center gap-1.5">
                      <Sun className="w-3.5 h-3.5 text-rose-400" />
                      Gurub Vakti (Akşam Keraheti)
                    </div>
                    <span className={`px-2 py-0.5 rounded-md text-[10px] font-bold border ${gurubStatus.badgeColor}`}>
                      {gurubStatus.statusBadge}
                    </span>
                  </div>
                  <div className="flex items-center justify-between mt-1 text-[11px]">
                    <span className="text-rose-200/90 font-mono">
                      {formatSnToSaat(gurubBaslangicSn)} – {maghribTime}
                    </span>
                    <span className="font-mono font-bold text-amber-300">
                      {gurubStatus.countdownText}
                    </span>
                  </div>
                  <p className="text-[10px] text-slate-400 mt-1">
                    Güneş batmadan 45 dakika öncesinden Akşam Ezanına kadar olan kerahet vaktidir.
                  </p>
                </div>

                {/* 4. Gecenin Son 1/4 Vakti */}
                <div className={`p-3 rounded-xl border transition-all ${
                  geceCeyrekStatus.isActive
                    ? 'bg-emerald-950/50 border-emerald-500/50 shadow-md shadow-emerald-900/20'
                    : 'bg-indigo-950/60 border-indigo-800/40'
                }`}>
                  <div className="flex items-center justify-between">
                    <div className="font-bold text-emerald-300 flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
                      Gecenin Son 1/4 Vakti (Dua & İcabet Vakti)
                    </div>
                    <span className={`px-2 py-0.5 rounded-md text-[10px] font-bold border ${
                      geceCeyrekStatus.isActive 
                        ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40' 
                        : geceCeyrekStatus.badgeColor
                    }`}>
                      {geceCeyrekStatus.statusBadge}
                    </span>
                  </div>
                  <div className="flex items-center justify-between mt-1 text-[11px]">
                    <span className="text-emerald-200/90 font-mono">
                      {formatSnToSaat(geceSonCeyrekBaslangicSn)} – {sunriseTime}
                    </span>
                    <span className="font-mono font-bold text-emerald-300">
                      {geceCeyrekStatus.countdownText}
                    </span>
                  </div>
                  <p className="text-[10px] text-slate-400 mt-1">
                    Akşam Ezanı ({maghribTime}) ile Gün Doğumu ({sunriseTime}) arasındaki gecenin son çeyreği; duaların kabul olduğu zirve vakittir.
                  </p>
                </div>

                {/* 5. Seher & Teheccüd Vakti */}
                <div className={`p-3 rounded-xl border transition-all ${
                  seherStatus.isActive
                    ? 'bg-purple-950/50 border-purple-500/50 shadow-md shadow-purple-900/20'
                    : 'bg-indigo-950/60 border-indigo-800/40'
                }`}>
                  <div className="flex items-center justify-between">
                    <div className="font-bold text-purple-300 flex items-center gap-1.5">
                      <Moon className="w-3.5 h-3.5 text-purple-400" />
                      Seher & Teheccüd Vakti (İmsak Öncesi)
                    </div>
                    <span className={`px-2 py-0.5 rounded-md text-[10px] font-bold border ${
                      seherStatus.isActive 
                        ? 'bg-purple-500/20 text-purple-300 border-purple-500/40' 
                        : seherStatus.badgeColor
                    }`}>
                      {seherStatus.statusBadge}
                    </span>
                  </div>
                  <div className="flex items-center justify-between mt-1 text-[11px]">
                    <span className="text-purple-200/90 font-mono">
                      {formatSnToSaat(seherBaslangicSn)} – {fajrTime}
                    </span>
                    <span className="font-mono font-bold text-purple-300">
                      {seherStatus.countdownText}
                    </span>
                  </div>
                  <p className="text-[10px] text-slate-400 mt-1">
                    İmsak vaktinden önceki 45 dakikalık istiğfar ve teheccüd vakti.
                  </p>
                </div>

                {/* 6. Gece Yarısı Vakti */}
                <div className={`p-3 rounded-xl border transition-all ${
                  midnightStatus.isActive
                    ? 'bg-indigo-900/50 border-indigo-500/50 shadow-md shadow-indigo-900/20'
                    : 'bg-indigo-950/60 border-indigo-800/40'
                }`}>
                  <div className="flex items-center justify-between">
                    <div className="font-bold text-indigo-200 flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-indigo-400" />
                      Gece Yarısı Vakti (Şer'i Gece Yarısı)
                    </div>
                    <span className={`px-2 py-0.5 rounded-md text-[10px] font-bold border ${midnightStatus.badgeColor}`}>
                      {midnightStatus.statusBadge}
                    </span>
                  </div>
                  <div className="flex items-center justify-between mt-1 text-[11px]">
                    <span className="text-indigo-200/90 font-mono">
                      {midnightTime} – {formatSnToSaat(midnightBitisSn)}
                    </span>
                    <span className="font-mono font-bold text-amber-300">
                      {midnightStatus.countdownText}
                    </span>
                  </div>
                  <p className="text-[10px] text-slate-400 mt-1">
                    Manuel girilen gece yarısı saati ve yatsı namazının kerahatsiz son hudududur.
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ====================================================================== */}
        {/* TAB 6: EŞREF SAATİ VE FAZİLETLİ VAKİTLER TABLOSU (ALTIN PARŞÖMEN)     */}
        {/* ====================================================================== */}
        {activeTab === 'esref' && (
          <div className="space-y-4">
            <div className="cosmic-card rounded-2xl p-4 space-y-4 border border-amber-500/50 glow-purple">
              <div className="flex items-center justify-between border-b border-amber-500/40 pb-2">
                <span className="text-xs font-bold text-amber-300 flex items-center gap-2">
                  <Scroll className="w-4 h-4 text-amber-400" />
                  Eşref Saati ve Faziletli Vakitler Tablosu
                </span>
                <span className="text-[10px] bg-amber-950/80 text-amber-300 px-2.5 py-0.5 rounded-full border border-amber-400/40 font-mono font-bold">
                  {selectedGun.toUpperCase()}
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 font-mono text-[11px]">
                {/* Müşteri Saatleri */}
                <div className="bg-amber-950/50 border border-amber-500/40 rounded-xl p-3">
                  <div className="font-bold text-amber-300 mb-2 flex items-center gap-1.5 text-xs">
                    🌟 Müşteri Saatleri:
                  </div>
                  {musteriSaatleri.length > 0 ? (
                    <div className="space-y-1.5">
                      {musteriSaatleri.map((s, idx) => {
                        const isAktif = (s.baslangic < s.bitis)
                          ? (simdiSaniye >= s.baslangic && simdiSaniye < s.bitis)
                          : (simdiSaniye >= s.baslangic || simdiSaniye < s.bitis);
                        return (
                          <div
                            key={idx}
                            className={`py-1.5 px-2 rounded-lg transition-all duration-300 ${
                              isAktif
                                ? 'bg-emerald-950/90 border-2 border-emerald-400 text-emerald-100 shadow-lg shadow-emerald-500/50 ring-2 ring-emerald-400/80 animate-pulse'
                                : 'text-slate-200 border-b border-amber-500/20 last:border-0'
                            }`}
                          >
                            <div className="flex items-center justify-between">
                              <span className="flex items-center gap-1.5">
                                {isAktif && (
                                  <span className="relative flex h-2.5 w-2.5">
                                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                                    <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
                                  </span>
                                )}
                                • {s.tip} {s.no}. Saat:
                              </span>
                              <span className={`font-bold ${isAktif ? 'text-emerald-300 text-xs font-black' : 'text-amber-200'}`}>
                                {formatSnToSaat(s.baslangic)} - {formatSnToSaat(s.bitis)}
                              </span>
                            </div>
                            {isAktif && (
                              <div className="text-[10px] text-emerald-300 font-bold text-right mt-1 tracking-wider flex items-center justify-end gap-1">
                                <span className="inline-block w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                                ŞU AN AKTİF VAKİT
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  ) : (
                    <div className="text-slate-400 text-[10px]">Bugün said müşteri saati yok</div>
                  )}
                </div>

                {/* Zühre Saatleri */}
                <div className="bg-purple-950/50 border border-purple-500/40 rounded-xl p-3">
                  <div className="font-bold text-purple-300 mb-2 flex items-center gap-1.5 text-xs">
                    💖 Zühre Saatleri:
                  </div>
                  {zuhreSaatleri.length > 0 ? (
                    <div className="space-y-1.5">
                      {zuhreSaatleri.map((s, idx) => {
                        const isAktif = (s.baslangic < s.bitis)
                          ? (simdiSaniye >= s.baslangic && simdiSaniye < s.bitis)
                          : (simdiSaniye >= s.baslangic || simdiSaniye < s.bitis);
                        return (
                          <div
                            key={idx}
                            className={`py-1.5 px-2 rounded-lg transition-all duration-300 ${
                              isAktif
                                ? 'bg-emerald-950/90 border-2 border-emerald-400 text-emerald-100 shadow-lg shadow-emerald-500/50 ring-2 ring-emerald-400/80 animate-pulse'
                                : 'text-slate-200 border-b border-purple-500/20 last:border-0'
                            }`}
                          >
                            <div className="flex items-center justify-between">
                              <span className="flex items-center gap-1.5">
                                {isAktif && (
                                  <span className="relative flex h-2.5 w-2.5">
                                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                                    <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
                                  </span>
                                )}
                                • {s.tip} {s.no}. Saat:
                              </span>
                              <span className={`font-bold ${isAktif ? 'text-emerald-300 text-xs font-black' : 'text-purple-200'}`}>
                                {formatSnToSaat(s.baslangic)} - {formatSnToSaat(s.bitis)}
                              </span>
                            </div>
                            {isAktif && (
                              <div className="text-[10px] text-emerald-300 font-bold text-right mt-1 tracking-wider flex items-center justify-end gap-1">
                                <span className="inline-block w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                                ŞU AN AKTİF VAKİT
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  ) : (
                    <div className="text-slate-400 text-[10px]">Bugün said zühre saati yok</div>
                  )}
                </div>

                {/* Said Şems Saatleri */}
                <div className="bg-yellow-950/50 border border-yellow-500/40 rounded-xl p-3">
                  <div className="font-bold text-yellow-300 mb-2 flex items-center gap-1.5 text-xs">
                    ☀️ Said Şems Saatleri:
                  </div>
                  {saidSemsSaatleri.length > 0 ? (
                    <div className="space-y-1.5">
                      {saidSemsSaatleri.map((s, idx) => {
                        const isAktif = (s.baslangic < s.bitis)
                          ? (simdiSaniye >= s.baslangic && simdiSaniye < s.bitis)
                          : (simdiSaniye >= s.baslangic || simdiSaniye < s.bitis);
                        return (
                          <div
                            key={idx}
                            className={`py-1.5 px-2 rounded-lg transition-all duration-300 ${
                              isAktif
                                ? 'bg-emerald-950/90 border-2 border-emerald-400 text-emerald-100 shadow-lg shadow-emerald-500/50 ring-2 ring-emerald-400/80 animate-pulse'
                                : 'text-slate-200 border-b border-yellow-500/20 last:border-0'
                            }`}
                          >
                            <div className="flex items-center justify-between">
                              <span className="flex items-center gap-1.5">
                                {isAktif && (
                                  <span className="relative flex h-2.5 w-2.5">
                                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                                    <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
                                  </span>
                                )}
                                • {s.tip} {s.no}. Saat:
                              </span>
                              <span className={`font-bold ${isAktif ? 'text-emerald-300 text-xs font-black' : 'text-yellow-200'}`}>
                                {formatSnToSaat(s.baslangic)} - {formatSnToSaat(s.bitis)}
                              </span>
                            </div>
                            {isAktif && (
                              <div className="text-[10px] text-emerald-300 font-bold text-right mt-1 tracking-wider flex items-center justify-end gap-1">
                                <span className="inline-block w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                                ŞU AN AKTİF VAKİT
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  ) : (
                    <div className="text-slate-400 text-[10px]">Bugün said şems saati yok</div>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ====================================================================== */}
        {/* TAB 7: GÜNLÜK ETKİ & SAİD / NAHIS (TAKVİM LOGOSU)                      */}
        {/* ====================================================================== */}
        {activeTab === 'gunluk' && (
          <div className="space-y-4">
            <div className="cosmic-card rounded-2xl p-4 space-y-3 border border-violet-500/40">
              <div className="flex items-center justify-between border-b border-indigo-800/40 pb-2">
                <span className="text-xs font-bold text-indigo-200 flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 text-indigo-400" /> Haftanın Günü Seçimi
                </span>
              </div>

              <div>
                <label className="block text-[11px] font-medium text-indigo-200 mb-1">Günü Değiştir:</label>
                <select
                  value={selectedGun}
                  onChange={(e) => setSelectedGun(e.target.value)}
                  className="w-full bg-indigo-950/80 border border-indigo-700/50 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-indigo-400 capitalize"
                >
                  <option value="pazar">Pazar (Güneş / Şems)</option>
                  <option value="pazartesi">Pazartesi (Ay / Kamer)</option>
                  <option value="sali">Salı (Mars / Merih)</option>
                  <option value="carsamba">Çarşamba (Merkür / Utarit)</option>
                  <option value="persembe">Perşembe (Jüpiter / Müşteri)</option>
                  <option value="cuma">Cuma (Venüs / Zühre)</option>
                  <option value="cumartesi">Cumartesi (Satürn / Zühal)</option>
                </select>
              </div>

              {/* Buhur Info Box */}
              <div className="bg-indigo-950/60 border border-indigo-800/40 rounded-xl p-3 text-xs space-y-1">
                <span className="font-bold text-amber-300">💨 Günün Buhuru:</span>
                <p className="text-indigo-200 text-[11px]">{gezegenBuhurlari[selectedGun]}</p>
              </div>

              {/* Said / Nahis Buttons */}
              <div className="grid grid-cols-2 gap-2 pt-1">
                <button
                  onClick={() => setFilterSaidNahis(filterSaidNahis === 'said' ? null : 'said')}
                  className={`py-2 px-3 rounded-xl font-bold text-xs transition flex items-center justify-center gap-1.5 ${
                    filterSaidNahis === 'said'
                      ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-600/40'
                      : 'bg-emerald-950/60 hover:bg-emerald-900/60 text-emerald-300 border border-emerald-500/30'
                  }`}
                >
                  <CheckCircle2 className="w-3.5 h-3.5" /> Said (Hayır)
                </button>

                <button
                  onClick={() => setFilterSaidNahis(filterSaidNahis === 'nahis' ? null : 'nahis')}
                  className={`py-2 px-3 rounded-xl font-bold text-xs transition flex items-center justify-center gap-1.5 ${
                    filterSaidNahis === 'nahis'
                      ? 'bg-rose-600 text-white shadow-lg shadow-rose-600/40'
                      : 'bg-rose-950/60 hover:bg-rose-900/60 text-rose-300 border border-rose-500/30'
                  }`}
                >
                  <ShieldAlert className="w-3.5 h-3.5" /> Nahıs (Şer)
                </button>
              </div>

              {/* Filtered Results Display */}
              {filterSaidNahis && (
                <div className="bg-indigo-950/80 border border-indigo-700/50 rounded-xl p-3 text-xs space-y-3 mt-2">
                  <div className="font-bold text-white uppercase tracking-wider text-[11px] border-b border-indigo-800 pb-1">
                    {selectedGun.toUpperCase()} — {filterSaidNahis === 'said' ? 'Hayırlı (Said) Saatler' : 'Şer/Kötü (Nahıs) Saatler'}
                  </div>

                  <div>
                    <div className="text-purple-300 font-bold mb-1 text-[11px]">
                      🌙 {geceGunuAdlari[selectedGun] || 'Gece'} Saatleri ({oncekiGunAdlari[selectedGun] || 'Önceki gün'} Akşam Ezanından {selectedGun.charAt(0).toUpperCase() + selectedGun.slice(1)} Gün Doğumuna):
                    </div>
                    <div className="whitespace-pre-line text-indigo-200 text-[11px] leading-relaxed">
                      {filterSaidNahis === 'said'
                        ? veriTabani[selectedGun]?.geceSaid
                        : veriTabani[selectedGun]?.geceNahis}
                    </div>
                  </div>

                  <div className="border-t border-indigo-800/60 pt-2">
                    <div className="text-amber-300 font-bold mb-1 text-[11px]">
                      ☀️ {selectedGun.toUpperCase()} Gündüz Saatleri ({selectedGun.charAt(0).toUpperCase() + selectedGun.slice(1)} Gün Doğumundan Akşam Ezanına):
                    </div>
                    <div className="whitespace-pre-line text-indigo-200 text-[11px] leading-relaxed">
                      {filterSaidNahis === 'said'
                        ? veriTabani[selectedGun]?.gunduzSaid
                        : veriTabani[selectedGun]?.gunduzNahis}
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* ====================================================================== */}
        {/* TAB 8: BİLDİRİMLER VE SİNYAL SESİ AYARLARI                             */}
        {/* ====================================================================== */}
        {activeTab === 'bildirim' && (
          <div className="space-y-4">
            {/* 1. Ana Bildirim & Ses Ayarları Kartı */}
            <div className="cosmic-card rounded-2xl p-4 space-y-4 border border-amber-500/40 glow-purple">
              <div className="flex items-center justify-between border-b border-indigo-800/40 pb-2">
                <span className="text-xs font-bold text-amber-300 flex items-center gap-1.5">
                  <BellRing className="w-4 h-4 text-amber-400" /> Bildirim & Sinyal Sistemi
                </span>
                <button
                  type="button"
                  onClick={() => saveNotifConfig({ ...notifConfig, enabled: !notifConfig.enabled })}
                  className={`px-3 py-1 rounded-xl text-xs font-bold transition flex items-center gap-1.5 ${
                    notifConfig.enabled
                      ? 'bg-emerald-600 text-white shadow-md shadow-emerald-600/40'
                      : 'bg-slate-800 text-slate-400 border border-slate-700'
                  }`}
                >
                  {notifConfig.enabled ? (
                    <>
                      <Check className="w-3.5 h-3.5" /> Sistem Açık
                    </>
                  ) : (
                    <>
                      <X className="w-3.5 h-3.5" /> Kapalı
                    </>
                  )}
                </button>
              </div>

              {/* Sinyal Sesi Seçimi */}
              <div className="space-y-2">
                <label className="block text-[11px] font-bold text-indigo-200 flex items-center justify-between">
                  <span className="flex items-center gap-1.5">
                    <Volume2 className="w-3.5 h-3.5 text-amber-400" /> Sinyal Sesi Kategorisi:
                  </span>
                  <span className="text-[10px] text-amber-300/80 font-normal">
                    (Web Audio Sinyal Sentezleyici)
                  </span>
                </label>

                <div className="grid grid-cols-2 gap-2">
                  {[
                    { id: 'sinyal_klasik', name: '🔔 Klasik Çift Sinyal', desc: '880Hz + 1760Hz Kristal Beep' },
                    { id: 'sinyal_pulse', name: '📡 Radar / Nabız Sinyali', desc: 'Kozmik Nabız Frekansı' },
                    { id: 'sinyal_ezan', name: '🕌 Ezan & Akor Melodisi', desc: 'Polifonik Huzur Tonu' },
                    { id: 'sinyal_tibetan', name: '🧘 Tibet & Meditasyon Çanı', desc: '432Hz Rezonans Gong' }
                  ].map((snd) => {
                    const isSelected = notifConfig.soundType === snd.id;
                    return (
                      <button
                        key={snd.id}
                        type="button"
                        onClick={() => {
                          saveNotifConfig({ ...notifConfig, soundType: snd.id as any });
                          signalAudio.playSingle(snd.id);
                        }}
                        className={`p-2.5 rounded-xl text-left transition-all border flex flex-col justify-between ${
                          isSelected
                            ? 'bg-amber-950/80 border-amber-400 text-white shadow-md shadow-amber-500/20 scale-[1.02]'
                            : 'bg-indigo-950/60 border-indigo-800/40 text-slate-300 hover:bg-indigo-900/60'
                        }`}
                      >
                        <div className="font-bold text-xs flex items-center justify-between">
                          <span>{snd.name}</span>
                          {isSelected && <Check className="w-3.5 h-3.5 text-amber-400 shrink-0" />}
                        </div>
                        <div className="text-[10px] text-indigo-300/70 mt-1">
                          {snd.desc}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Sinyal Tekrar Seçeneği: Durdurana Kadar vs. Kaç Defa */}
              <div className="bg-indigo-950/80 border border-indigo-800/50 rounded-xl p-3 space-y-2.5">
                <div className="text-[11px] font-bold text-amber-300 flex items-center gap-1.5">
                  <RefreshCw className="w-3.5 h-3.5 text-amber-400" /> Sinyal Çalma & Tekrar Modu:
                </div>

                <div className="space-y-2">
                  {/* Seçenek 1: Biz Durdurana Kadar Çalmaya Devam Etsin */}
                  <label
                    onClick={() => saveNotifConfig({ ...notifConfig, repeatMode: 'continuous' })}
                    className={`flex items-start gap-2.5 p-2.5 rounded-xl border cursor-pointer transition ${
                      notifConfig.repeatMode === 'continuous'
                        ? 'bg-rose-950/70 border-rose-500 text-white shadow-sm'
                        : 'bg-indigo-900/40 border-indigo-800/40 text-slate-300 hover:bg-indigo-900/60'
                    }`}
                  >
                    <input
                      type="radio"
                      name="repeatMode"
                      checked={notifConfig.repeatMode === 'continuous'}
                      onChange={() => saveNotifConfig({ ...notifConfig, repeatMode: 'continuous' })}
                      className="mt-0.5 text-rose-500 focus:ring-rose-400"
                    />
                    <div className="text-xs">
                      <div className="font-bold text-rose-200">
                        🛑 Biz sinyali durdurana kadar bildirim göndermeye devam etsin
                      </div>
                      <div className="text-[10px] text-rose-300/80 mt-0.5">
                        Vakit girdiğinde siz üstteki "Sinyali Durdur" butonuna basana kadar kesintisiz sinyal çalar.
                      </div>
                    </div>
                  </label>

                  {/* Seçenek 2: Belirli Sayıda Sinyal Versin */}
                  <label
                    onClick={() => saveNotifConfig({ ...notifConfig, repeatMode: 'count' })}
                    className={`flex items-start gap-2.5 p-2.5 rounded-xl border cursor-pointer transition ${
                      notifConfig.repeatMode === 'count'
                        ? 'bg-amber-950/70 border-amber-400 text-white shadow-sm'
                        : 'bg-indigo-900/40 border-indigo-800/40 text-slate-300 hover:bg-indigo-900/60'
                    }`}
                  >
                    <input
                      type="radio"
                      name="repeatMode"
                      checked={notifConfig.repeatMode === 'count'}
                      onChange={() => saveNotifConfig({ ...notifConfig, repeatMode: 'count' })}
                      className="mt-0.5 text-amber-500 focus:ring-amber-400"
                    />
                    <div className="text-xs flex-1">
                      <div className="font-bold text-amber-200">
                        🔢 Belirli sayıda sinyal versin (Adet)
                      </div>
                      <div className="text-[10px] text-indigo-300/80 mt-0.5">
                        Sinyal belirlenen adet kadar çalar ve otomatik olarak susar.
                      </div>

                      {notifConfig.repeatMode === 'count' && (
                        <div className="flex items-center gap-1.5 mt-2 pt-1 border-t border-indigo-800/40">
                          <span className="text-[10px] text-slate-300 font-medium">Kaç defa çalsın:</span>
                          {[1, 2, 3, 5, 10].map((num) => (
                            <button
                              key={num}
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                saveNotifConfig({ ...notifConfig, repeatCount: num });
                              }}
                              className={`px-2.5 py-1 rounded-lg text-xs font-bold transition ${
                                notifConfig.repeatCount === num
                                  ? 'bg-amber-500 text-indigo-950 shadow-md ring-1 ring-amber-300'
                                  : 'bg-indigo-900/80 hover:bg-indigo-800 text-slate-300'
                              }`}
                            >
                              {num}x
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  </label>
                </div>
              </div>

              {/* Sesli Uyarı & Tarayıcı Bildirimleri Geçişi */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {/* Ses Açık/Kapalı */}
                <div className="flex items-center justify-between bg-indigo-950/60 border border-indigo-800/40 rounded-xl p-2.5">
                  <div className="flex items-center gap-2 text-xs">
                    {notifConfig.soundEnabled ? (
                      <Volume2 className="w-4 h-4 text-emerald-400" />
                    ) : (
                      <VolumeX className="w-4 h-4 text-slate-500" />
                    )}
                    <span className="font-medium text-slate-200">Sesli Sinyal:</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => saveNotifConfig({ ...notifConfig, soundEnabled: !notifConfig.soundEnabled })}
                    className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition ${
                      notifConfig.soundEnabled
                        ? 'bg-emerald-950 text-emerald-300 border border-emerald-500/40'
                        : 'bg-slate-800 text-slate-400'
                    }`}
                  >
                    {notifConfig.soundEnabled ? 'Açık' : 'Kapalı'}
                  </button>
                </div>

                {/* Tarayıcı Bildirim İzni */}
                <div className="flex items-center justify-between bg-indigo-950/60 border border-indigo-800/40 rounded-xl p-2.5">
                  <div className="flex items-center gap-2 text-xs">
                    <Bell className="w-4 h-4 text-amber-400" />
                    <span className="font-medium text-slate-200">Tarayıcı Ekranı:</span>
                  </div>
                  {browserPermStatus === 'granted' ? (
                    <button
                      type="button"
                      onClick={() => saveNotifConfig({ ...notifConfig, browserNotifications: !notifConfig.browserNotifications })}
                      className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition ${
                        notifConfig.browserNotifications
                          ? 'bg-emerald-950 text-emerald-300 border border-emerald-500/40'
                          : 'bg-slate-800 text-slate-400'
                      }`}
                    >
                      {notifConfig.browserNotifications ? 'Açık' : 'Kapalı'}
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={requestBrowserPermission}
                      className="bg-amber-500 hover:bg-amber-400 text-indigo-950 px-2 py-1 rounded-lg text-[10px] font-bold shadow transition"
                    >
                      İzin Ver
                    </button>
                  )}
                </div>
              </div>

              {/* Sinyali Test Et & Durdur Butonları */}
              <div className="grid grid-cols-2 gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => handleTestSignal()}
                  className="bg-gradient-to-r from-amber-600 to-yellow-500 hover:from-amber-500 hover:to-yellow-400 text-indigo-950 font-bold py-2.5 px-3 rounded-xl text-xs flex items-center justify-center gap-1.5 shadow-lg shadow-amber-500/30 transition active:scale-95"
                >
                  <Play className="w-3.5 h-3.5 fill-indigo-950" />
                  Sinyali Test Et
                </button>

                <button
                  type="button"
                  onClick={handleStopAlarm}
                  className="bg-rose-900/80 hover:bg-rose-800 text-rose-100 border border-rose-500/50 font-bold py-2.5 px-3 rounded-xl text-xs flex items-center justify-center gap-1.5 shadow-lg transition active:scale-95"
                >
                  <Square className="w-3.5 h-3.5 fill-rose-100" />
                  Sinyali Durdur
                </button>
              </div>

              {/* Ekran Kapalı & Kilit Ekranı Bildirim Desteği Bilgilendirmesi */}
              <div className="bg-emerald-950/40 border border-emerald-500/40 rounded-xl p-3 space-y-1.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-emerald-300 flex items-center gap-1.5">
                    <Check className="w-3.5 h-3.5 text-emerald-400" /> Ekran Kapalı & Kilit Ekranı Bildirimi:
                  </span>
                  <span className="text-[10px] bg-emerald-900/80 text-emerald-200 border border-emerald-500/40 px-2 py-0.5 rounded-full font-bold">
                    {swRegistered ? 'Service Worker Aktif' : 'Arka Plan Desteği Aktif'}
                  </span>
                </div>
                <p className="text-[10px] text-emerald-200/80 leading-relaxed">
                  ✓ Telefonun ekranı kapalı, tuş kilidi aktif veya uygulama arka planda olsa dahi <strong>Service Worker</strong> ve <strong>Web Worker</strong> zamanlayıcısı sayesinde bildirimler ve sinyaller zamanında ekrana gelir ve titreşim üretir.
                </p>
              </div>

              {/* 10 Dakikada Bir Otomatik Yenileme Ayarı */}
              <div className="bg-indigo-950/70 border border-indigo-700/50 rounded-xl p-3 space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <RefreshCw className={`w-4 h-4 ${autoRefreshEnabled ? 'text-amber-400 animate-spin' : 'text-slate-400'}`} style={{ animationDuration: '6s' }} />
                    <div>
                      <div className="text-xs font-bold text-slate-100">
                        10 Dəqiqədə Bir Otomatik Yeniləmə
                      </div>
                      <div className="text-[10px] text-indigo-300/80">
                        Manuel Saat Ayarlarındakı "Yenilə" əmrini hər 10 dəqiqədən bir icra edir
                      </div>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => toggleAutoRefresh(!autoRefreshEnabled)}
                    className={`px-3 py-1 rounded-xl text-xs font-bold transition flex items-center gap-1.5 ${
                      autoRefreshEnabled
                        ? 'bg-amber-500 text-indigo-950 shadow-md font-bold'
                        : 'bg-slate-800 text-slate-400 border border-slate-700'
                    }`}
                  >
                    {autoRefreshEnabled ? 'Aktiv' : 'Deaktiv'}
                  </button>
                </div>

                {autoRefreshEnabled && (
                  <div className="flex items-center justify-between text-[10px] text-amber-200/90 pt-1 border-t border-indigo-800/40 font-mono">
                    <span>⏳ Sıradakı Avtomatik Yeniləmə: {Math.floor(autoRefreshCountdown / 60).toString().padStart(2, '0')}:{(autoRefreshCountdown % 60).toString().padStart(2, '0')}</span>
                    <span className="text-slate-400 font-sans">Son: {lastAutoRefreshTime}</span>
                  </div>
                )}
              </div>
            </div>

            {/* 2. 16 VAKİT VE AKREP BURCU BİLDİRİM LİSTESİ */}
            <div className="cosmic-card rounded-2xl p-4 space-y-3 border border-indigo-500/40">
              <div className="flex items-center justify-between border-b border-indigo-800/40 pb-2">
                <div>
                  <span className="text-xs font-bold text-indigo-200 flex items-center gap-1.5">
                    <ListFilter className="w-3.5 h-3.5 text-indigo-400" /> Bildirim Gönderilecek Vakitler & Gezegen Saatleri
                  </span>
                  <p className="text-[10px] text-slate-400 mt-0.5">
                    İstediğiniz vakti ve gezegen saatlerini açıp kapatabilirsiniz
                  </p>
                </div>

                {/* Hepsini Aç / Kapat */}
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => {
                      saveNotifConfig({
                        ...notifConfig,
                        planetaryHours: true,
                        fajrTolerance: true,
                        sunrise: true,
                        dhuhr: true,
                        asr: true,
                        sunset: true,
                        maghrib: true,
                        midnight: true,
                        ricalulGayb: true,
                        israk: true,
                        istiva: true,
                        gurub: true,
                        geceSonCeyrek: true,
                        seher: true,
                        seriGeceYarisi: true,
                        scorpioEntry: true,
                        scorpioExit: true
                      });
                    }}
                    className="text-[10px] bg-indigo-900/80 hover:bg-indigo-800 text-indigo-300 px-2 py-1 rounded-lg border border-indigo-700/40"
                  >
                    Tümünü Aç
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      saveNotifConfig({
                        ...notifConfig,
                        planetaryHours: false,
                        fajrTolerance: false,
                        sunrise: false,
                        dhuhr: false,
                        asr: false,
                        sunset: false,
                        maghrib: false,
                        midnight: false,
                        ricalulGayb: false,
                        israk: false,
                        istiva: false,
                        gurub: false,
                        geceSonCeyrek: false,
                        seher: false,
                        seriGeceYarisi: false,
                        scorpioEntry: false,
                        scorpioExit: false
                      });
                    }}
                    className="text-[10px] bg-indigo-900/80 hover:bg-indigo-800 text-slate-400 px-2 py-1 rounded-lg border border-indigo-700/40"
                  >
                    Tümünü Kapat
                  </button>
                </div>
              </div>

              {/* Vakit ve Gezegen Saati Anahtar Listesi */}
              <div className="space-y-2 text-xs">
                {[
                  {
                    key: 'planetaryHours',
                    title: '🪐 Gezegen Saati Girişi Bildirimi',
                    time: aktifSaat ? `Şu An: ${aktifSaat.gezegen} (${aktifSaat.tip} ${aktifSaat.no}. Saat: ${formatSnToSaat(aktifSaat.baslangic)} - ${formatSnToSaat(aktifSaat.bitis)})` : '24 Saat Boyunca Her Gezegen Değişiminde',
                    desc: 'Yeni bir gezegen saati girdiğinde hangi gezegenin girdiği, vakit aralığı ve Hayırlı/Nahıs durumu bildirilir.',
                    color: 'text-purple-300',
                    border: 'border-purple-500/40'
                  },
                  {
                    key: 'fajrTolerance',
                    title: '📢 İmsak Toleransı (Sabah Ezanı Vakti)',
                    time: `${formatSnToSaat(fajrSn)} (Fecr: ${fajrTime} + ${fajrTolerance} dk)`,
                    desc: 'İmsak toleransı ile sabah ezanı vaktinde bildirim ve sinyal çalar.',
                    color: 'text-amber-300',
                    border: 'border-amber-500/30'
                  },
                  {
                    key: 'sunrise',
                    title: '☀️ Gün Doğumu Vakti',
                    time: sunriseTime,
                    desc: 'Güneş doğduğunda sabah kerahet başlangıcı bildirimi.',
                    color: 'text-yellow-300',
                    border: 'border-yellow-500/30'
                  },
                  {
                    key: 'dhuhr',
                    title: '🕌 Zöhr Namazı (Öğle Vakti)',
                    time: dhuhrTime,
                    desc: 'Öğle ezanı ve Zöhr namazı vaktinde bildirim.',
                    color: 'text-emerald-300',
                    border: 'border-emerald-500/30'
                  },
                  {
                    key: 'asr',
                    title: '🕌 Əsr Namazı (İkindi Vakti)',
                    time: asrTime,
                    desc: 'İkindi ezanı ve Əsr namazı vaktinde bildirim.',
                    color: 'text-teal-300',
                    border: 'border-teal-500/30'
                  },
                  {
                    key: 'sunset',
                    title: '🌇 Güneş Batımı (Qürub)',
                    time: sunsetTime,
                    desc: 'Güneşin ufukta kaybolduğu anda bildirim.',
                    color: 'text-orange-300',
                    border: 'border-orange-500/30'
                  },
                  {
                    key: 'maghrib',
                    title: '🌙 Akşam Ezanı Vakti (Məğrib)',
                    time: maghribTime,
                    desc: 'Akşam ezanı okunduğunda ve yeni İslami gün başladığında bildirim.',
                    color: 'text-rose-300',
                    border: 'border-rose-500/30'
                  },
                  {
                    key: 'midnight',
                    title: '🌌 Gece Yarısı Vakti',
                    time: midnightTime,
                    desc: 'Manuel girilen gece yarısı saatinde bildirim.',
                    color: 'text-indigo-300',
                    border: 'border-indigo-500/30'
                  },
                  {
                    key: 'ricalulGayb',
                    title: '🧭 Ricalül Gayb Yönü (Derecesiyle)',
                    time: `Yön: ${ricalulGaybYon} (${ricalulGaybAci}°)`,
                    desc: 'Günün Rical-ül Gayb pusula yönü ve tam açısıyla bildirim.',
                    color: 'text-cyan-300',
                    border: 'border-cyan-500/30'
                  },
                  {
                    key: 'israk',
                    title: '✨ İşrak Vakti (Sabah Kerahet Çıkışı)',
                    time: `${formatSnToSaat(israkBitisSn)} (Doğumdan 45 dk sonra)`,
                    desc: 'Sabah kerahetinin bittiği, İşrak ve Duha namazı vaktinde bildirim.',
                    color: 'text-amber-200',
                    border: 'border-amber-400/30'
                  },
                  {
                    key: 'istiva',
                    title: '⚠️ İstiva / Zeval Vakti (Öğle Öncesi Kerahet)',
                    time: `${formatSnToSaat(istivaBaslangicSn)} (Öğleden 35 dk önce)`,
                    desc: 'Güneş tam tepedeyken namaz kılınması mekruh olan kerahet vakti bildirimi.',
                    color: 'text-red-300',
                    border: 'border-red-500/30'
                  },
                  {
                    key: 'gurub',
                    title: '⚠️ Gurub Vakti (Akşam Keraheti)',
                    time: `${formatSnToSaat(gurubBaslangicSn)} (Batıştan 45 dk önce)`,
                    desc: 'Güneş batmadan önceki 45 dakikalık akşam kerahet vakti bildirimi.',
                    color: 'text-orange-400',
                    border: 'border-orange-500/30'
                  },
                  {
                    key: 'geceSonCeyrek',
                    title: '🤲 Gecenin Son 1/4 Vakti (Dua & İcabet Vakti)',
                    time: `${formatSnToSaat(geceSonCeyrekBaslangicSn)}`,
                    desc: 'Duaların ve münacatların müstecab olduğu feyizli son çeyrek bildirimi.',
                    color: 'text-purple-300',
                    border: 'border-purple-500/30'
                  },
                  {
                    key: 'seher',
                    title: '🌟 Seher & Teheccüd Vakti (İmsak Öncesi)',
                    time: `${formatSnToSaat(seherBaslangicSn)} (İmsaktan 45 dk önce)`,
                    desc: 'İmsaktan önceki son 45 dakikalık seher ve teheccüd vakti bildirimi.',
                    color: 'text-violet-300',
                    border: 'border-violet-500/30'
                  },
                  {
                    key: 'seriGeceYarisi',
                    title: '🌙 Gece Yarısı Vakti (Şer\'i Gece Yarısı)',
                    time: `${formatSnToSaat((maghribSn + (geceSuresiSn / 2)) % (24 * 3600))}`,
                    desc: 'Şer\'i gece yarısı ve yatsı namazının son hududu bildirimi.',
                    color: 'text-blue-300',
                    border: 'border-blue-500/30'
                  },
                  {
                    key: 'scorpioEntry',
                    title: '⏳ 🌖 Ayın Akrep Burcuna Girişi (Qəmər-dər-Əqrəb)',
                    time: `${scorpioEntryDate} ${scorpioEntryTime} (${scorpioTimezone.toUpperCase()})`,
                    desc: 'Ayın Akrep burcuna girdiği an sakınılması gereken menzil uyarısı.',
                    color: 'text-rose-400',
                    border: 'border-rose-500/40'
                  },
                  {
                    key: 'scorpioExit',
                    title: '✨ 🌔 Ayın Akrep Burcundan Çıkışı',
                    time: `${scorpioExitDate} ${scorpioExitTime} (${scorpioTimezone.toUpperCase()})`,
                    desc: 'Ayın Akrep burcundan çıktığı an ve kerahetin sonlandığı bildirim.',
                    color: 'text-emerald-400',
                    border: 'border-emerald-500/40'
                  }
                ].map((item) => {
                  const isChecked = (notifConfig as any)[item.key] ?? false;
                  return (
                    <div
                      key={item.key}
                      className={`p-2.5 rounded-xl border transition-all ${item.border} ${
                        isChecked ? 'bg-indigo-950/70' : 'bg-indigo-950/30 opacity-60'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="space-y-0.5 flex-1">
                          <div className={`font-bold text-xs ${item.color} flex items-center gap-1.5`}>
                            {item.title}
                          </div>
                          <div className="text-[11px] font-mono text-slate-300 font-medium">
                            🕒 {item.time}
                          </div>
                          <div className="text-[10px] text-slate-400 leading-tight">
                            {item.desc}
                          </div>
                        </div>

                        {/* Switch Butonu */}
                        <button
                          type="button"
                          onClick={() => {
                            saveNotifConfig({
                              ...notifConfig,
                              [item.key]: !isChecked
                            });
                          }}
                          className={`w-11 h-6 rounded-full transition-colors relative flex items-center p-0.5 shrink-0 ${
                            isChecked ? 'bg-emerald-600' : 'bg-slate-700'
                          }`}
                        >
                          <div
                            className={`w-5 h-5 rounded-full bg-white shadow-md transform transition-transform ${
                              isChecked ? 'translate-x-5' : 'translate-x-0'
                            }`}
                          />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* 3. Son Bildirim Geçmişi Logu */}
            {notifHistory.length > 0 && (
              <div className="cosmic-card rounded-2xl p-4 space-y-2 border border-indigo-800/40 text-xs">
                <div className="flex items-center justify-between border-b border-indigo-800/40 pb-1.5">
                  <span className="font-bold text-indigo-200 flex items-center gap-1.5">
                    <CheckCheck className="w-3.5 h-3.5 text-emerald-400" /> Son Gönderilen Bildirimler
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      setNotifHistory([]);
                      localStorage.removeItem('havas_notif_history');
                    }}
                    className="text-[10px] text-slate-400 hover:text-rose-300 transition"
                  >
                    Geçmişi Temizle
                  </button>
                </div>

                <div className="space-y-1.5 max-h-48 overflow-y-auto custom-scrollbar">
                  {notifHistory.map((item, idx) => (
                    <div
                      key={idx}
                      className="bg-indigo-950/60 border border-indigo-800/30 rounded-xl p-2 flex items-start justify-between gap-2"
                    >
                      <div>
                        <div className="font-bold text-amber-200 text-[11px]">{item.title}</div>
                        <div className="text-[10px] text-slate-300">{item.message}</div>
                      </div>
                      <span className="text-[10px] font-mono text-slate-400 shrink-0 font-bold">
                        {item.time}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* ====================================================================== */}
        {/* MODAL: ŞƏHƏR, ÖLKƏ VƏ HESABLAMA METODU SEÇİMİ                          */}
        {/* ====================================================================== */}
        {showAutoFetchModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-3 sm:p-4 animate-fadeIn">
            <div className="cosmic-card bg-slate-900/95 rounded-2xl max-w-lg w-full max-h-[92vh] flex flex-col border border-indigo-500/50 shadow-2xl overflow-hidden">
              {/* Modal Header */}
              <div className="flex items-center justify-between p-4 border-b border-indigo-800/50 bg-indigo-950/80">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-xl bg-amber-500/20 border border-amber-400/40 flex items-center justify-center text-amber-300">
                    <Globe className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-white flex items-center gap-1.5">
                      Metod seçin <span className="text-xs text-indigo-300 font-normal">/ Azan Ayarı</span>
                    </h3>
                    <p className="text-[10px] text-slate-400">
                      Ölkə, şəhər və hesablama institutunu seçin
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setShowAutoFetchModal(false)}
                  className="w-8 h-8 rounded-xl bg-indigo-900/60 hover:bg-rose-900/50 text-slate-300 hover:text-rose-300 border border-indigo-700/40 flex items-center justify-center transition active:scale-95"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Modal Body (Scrollable) */}
              <div className="p-4 space-y-4 overflow-y-auto flex-1 custom-scrollbar text-xs">
                {/* 1. Ölkə və Şəhər Seçimi */}
                <div className="bg-indigo-950/60 border border-indigo-800/40 rounded-xl p-3 space-y-2.5">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-amber-300 flex items-center gap-1.5 text-xs">
                      <MapPin className="w-3.5 h-3.5 text-amber-400" /> 1. Ölkə və Şəhər Seçin
                    </span>
                    <button
                      type="button"
                      onClick={handleGetGPSLocation}
                      disabled={isLoadingTimings}
                      className="bg-emerald-950/70 hover:bg-emerald-900 text-emerald-300 border border-emerald-500/40 px-2.5 py-1 rounded-lg text-[10px] font-bold flex items-center gap-1 transition"
                    >
                      <MapPin className="w-3 h-3 text-emerald-400" />
                      GPS ilə Tap
                    </button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {/* Ölkə Dropdown */}
                    <div>
                      <label className="block text-[10px] font-medium text-indigo-200 mb-1">
                        Ölkə:
                      </label>
                      <select
                        value={selectedCountry}
                        onChange={(e) => {
                          const newCountry = e.target.value;
                          setSelectedCountry(newCountry);
                          const cities = POPULER_OLKELER[newCountry];
                          if (cities && cities.length > 0) {
                            setSelectedCity(cities[0]);
                          }
                          setCustomCityInput('');
                        }}
                        className="w-full bg-indigo-900/80 border border-indigo-700/60 rounded-xl px-2.5 py-1.5 text-xs text-white focus:outline-none focus:border-amber-400"
                      >
                        {Object.keys(POPULER_OLKELER).map((ulk) => (
                          <option key={ulk} value={ulk}>
                            {ulk}
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* Şəhər Dropdown */}
                    <div>
                      <label className="block text-[10px] font-medium text-indigo-200 mb-1">
                        Şəhər:
                      </label>
                      <select
                        value={selectedCity}
                        onChange={(e) => {
                          setSelectedCity(e.target.value);
                          setCustomCityInput('');
                        }}
                        className="w-full bg-indigo-900/80 border border-indigo-700/60 rounded-xl px-2.5 py-1.5 text-xs text-white focus:outline-none focus:border-amber-400"
                      >
                        {(POPULER_OLKELER[selectedCountry] || []).map((seh) => (
                          <option key={seh} value={seh}>
                            {seh}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Fərqli Şəhər Əl ilə Giriş */}
                  <div>
                    <label className="block text-[10px] font-medium text-slate-300 mb-1 flex items-center gap-1">
                      <Search className="w-3 h-3 text-slate-400" /> və ya fərqli şəhər daxil edin:
                    </label>
                    <input
                      type="text"
                      placeholder="Məsələn: Naxçıvan, Sumqayıt, Berlin..."
                      value={customCityInput}
                      onChange={(e) => setCustomCityInput(e.target.value)}
                      className="w-full bg-indigo-900/60 border border-indigo-700/50 rounded-xl px-3 py-1.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-amber-400"
                    />
                  </div>
                </div>

                {/* 2. Hesablama Metodu / Universitet Seçimi (Resimdeki Dizayn) */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-amber-300 flex items-center gap-1.5 text-xs">
                      <Building2 className="w-3.5 h-3.5 text-amber-400" /> 2. Hesablama Metodu / Universitet
                    </span>
                    <span className="text-[10px] text-slate-400">
                      Məzhəb & Vaxt Metodu
                    </span>
                  </div>

                  {/* Metod Kartları Listesi */}
                  <div className="space-y-2">
                    {HESAPLAMA_METODLARI.map((method) => {
                      const isSelected = selectedMethod === method.id;
                      return (
                        <button
                          key={method.id}
                          type="button"
                          onClick={() => setSelectedMethod(method.id)}
                          className={`w-full text-left p-3 rounded-2xl transition-all duration-200 flex items-center gap-3 relative ${
                            isSelected
                              ? 'bg-slate-100 text-slate-900 ring-2 ring-rose-400 shadow-lg shadow-rose-500/20 scale-[1.01]'
                              : 'bg-white/90 hover:bg-white text-slate-800 border border-slate-200/50'
                          }`}
                        >
                          {/* Checkmark Circle (Matching user screenshot) */}
                          <div
                            className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 transition-colors ${
                              isSelected
                                ? 'bg-rose-500 text-white ring-2 ring-rose-300'
                                : 'border-2 border-slate-300 bg-white'
                            }`}
                          >
                            {isSelected && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                          </div>

                          {/* Method Details */}
                          <div className="flex-1 min-w-0">
                            <div className="font-bold text-xs leading-tight text-slate-900">
                              {method.name}
                            </div>
                            <div className="text-[10px] text-slate-500 mt-0.5 flex items-center gap-2">
                              <span>{method.subTitle}</span>
                              <span className="text-slate-400">• {method.country}</span>
                            </div>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* 3. İmsak / Fecr Toleransı (İxtiyat Payı - 1-dən 25-ə qədər) */}
                <div className="bg-indigo-950/70 border border-indigo-800/40 rounded-2xl p-3 flex items-center justify-between">
                  <div>
                    <div className="font-bold text-xs text-amber-300 flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-amber-400" /> İmsak Toleransı / İxtiyat Payı
                    </div>
                    <div className="text-[10px] text-slate-400 mt-0.5">
                      İmsak vaxtına 1 ilə 25 dəqiqə arası tolerans əlavə edin
                    </div>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => handleFajrToleranceChange(Math.max(0, fajrTolerance - 1))}
                      disabled={fajrTolerance <= 0}
                      className="w-8 h-8 rounded-xl bg-indigo-900/90 hover:bg-rose-900 disabled:opacity-30 text-white font-bold text-base flex items-center justify-center border border-indigo-700/60 active:scale-95 transition"
                    >
                      -
                    </button>
                    <div className="w-10 text-center font-mono font-bold text-sm text-amber-300">
                      +{fajrTolerance}
                    </div>
                    <button
                      type="button"
                      onClick={() => handleFajrToleranceChange(Math.min(25, fajrTolerance + 1))}
                      disabled={fajrTolerance >= 25}
                      className="w-8 h-8 rounded-xl bg-indigo-900/90 hover:bg-emerald-900 disabled:opacity-30 text-white font-bold text-base flex items-center justify-center border border-indigo-700/60 active:scale-95 transition"
                    >
                      +
                    </button>
                  </div>
                </div>

                {/* Status Mesajı */}
                {fetchStatusMessage && (
                  <div
                    className={`p-3 rounded-xl text-xs font-semibold flex items-center gap-2 ${
                      fetchStatusMessage.type === 'success'
                        ? 'bg-emerald-950/80 border border-emerald-500/50 text-emerald-200'
                        : 'bg-rose-950/80 border border-rose-500/50 text-rose-200'
                    }`}
                  >
                    {fetchStatusMessage.type === 'success' ? (
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                    ) : (
                      <ShieldAlert className="w-4 h-4 text-rose-400 shrink-0" />
                    )}
                    <span>{fetchStatusMessage.text}</span>
                  </div>
                )}
              </div>

              {/* Modal Footer */}
              <div className="p-3.5 border-t border-indigo-800/50 bg-indigo-950/80 flex items-center gap-2 justify-end">
                <button
                  type="button"
                  onClick={() => setShowAutoFetchModal(false)}
                  className="px-3.5 py-2 rounded-xl bg-indigo-900/70 hover:bg-indigo-800 text-slate-300 text-xs font-semibold transition"
                >
                  Bağla
                </button>

                <button
                  type="button"
                  onClick={() => handleAutoFetchTimes()}
                  disabled={isLoadingTimings}
                  className="px-4 py-2 rounded-xl bg-gradient-to-r from-amber-500 via-yellow-500 to-amber-600 hover:from-amber-400 hover:to-yellow-400 text-slate-950 text-xs font-bold transition-all shadow-lg shadow-amber-500/30 flex items-center gap-2 disabled:opacity-50 active:scale-95"
                >
                  {isLoadingTimings ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin text-slate-950" />
                      <span>Yenilənir...</span>
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-4 h-4 text-slate-950" />
                      <span>Vaxtları & Hicri Tarixi Tətbiq Et</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
