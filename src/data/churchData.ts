export type PlatformId = 'facebook' | 'tiktok' | 'instagram' | 'youtube' | 'telegram';

export interface ChurchChannel {
  id: PlatformId;
  name: string;
  shortName: string;
  subtitle: string;
  description: string;
  actionLabel: string;
  url: string;
  accentBg: string;
  accentText: string;
}

export const CHURCH_INFO = {
  name: 'ቦኖሻ እናት ቃለ ሕይወት ቤተ ክርስቲያን',
  shortName: 'ቦኖሻ እናት ቃለ ሕይወት',
  address: 'አድራሻ፡ ቦኖሻ፣ ሻሾጎ ወረዳ · ሀዲያ ዞን፣ ኢትዮጵያ',
  verse: '“ወልድ ያለው ሕይወት አለው”',
  verseRef: '1 ዮሐንስ 5፡12',
  logoSrc: './assets/aistudio/logo_6e0239c4.png',
};

export const CHURCH_CHANNELS: ChurchChannel[] = [
  {
    id: 'facebook',
    name: 'ፌስቡክ',
    shortName: 'ፌስቡክ',
    subtitle: 'የፌስቡክ ገጻችን',
    description: 'መረጃዎችን እና ፎቶዎችን እዚህ ይመልከቱ።',
    actionLabel: 'ፌስቡክ ክፈት',
    url: 'https://www.facebook.com/YOUR_PAGE',
    accentBg: 'bg-[#ECF2FC]',
    accentText: 'text-[#185ABC]',
  },
  {
    id: 'tiktok',
    name: 'ቲክቶክ',
    shortName: 'ቲክቶክ',
    subtitle: 'አጫጭር ቪዲዮዎች',
    description: 'አጫጭር ትምህርቶችን እና መዝሙሮችን ይመልከቱ።',
    actionLabel: 'ቲክቶክ ክፈት',
    url: 'https://www.tiktok.com/@YOUR_ACCOUNT',
    accentBg: 'bg-[#EEF0F6]',
    accentText: 'text-[#1F244D]',
  },
  {
    id: 'instagram',
    name: 'ኢንስታግራም',
    shortName: 'ኢንስታግራም',
    subtitle: 'ፎቶዎች እና ቪዲዮዎች',
    description: 'የቤተ ክርስቲያን ፎቶዎችን እዚህ ያግኙ።',
    actionLabel: 'ኢንስታግራም ክፈት',
    url: 'https://www.instagram.com/YOUR_ACCOUNT/',
    accentBg: 'bg-[#F8EEF5]',
    accentText: 'text-[#9E2A6B]',
  },
  {
    id: 'youtube',
    name: 'ዩቲዩብ',
    shortName: 'ዩቲዩብ',
    subtitle: 'ስብከቶች እና መዝሙሮች',
    description: 'ሙሉ ስብከቶችን እና መዝሙሮችን ይከታተሉ።',
    actionLabel: 'ዩቲዩብ ክፈት',
    url: 'https://www.youtube.com/@YOUR_CHANNEL',
    accentBg: 'bg-[#FCEEEE]',
    accentText: 'text-[#B42318]',
  },
  {
    id: 'telegram',
    name: 'ቴሌግራም',
    shortName: 'ቴሌግራም',
    subtitle: 'የቴሌግራም ቻናል',
    description: 'ትምህርቶችን እና ማስታወቂያዎችን በፍጥነት ያግኙ።',
    actionLabel: 'ቴሌግራም ክፈት',
    url: 'https://t.me/YOUR_CHANNEL',
    accentBg: 'bg-[#EEF4FC]',
    accentText: 'text-[#1D5EA8]',
  },
];

export function getNativeDeepLinkUrl(platform: PlatformId, fallbackUrl: string): string {
  if (typeof navigator === 'undefined') return fallbackUrl;
  const isAndroid = /Android/i.test(navigator.userAgent);
  if (!isAndroid) return fallbackUrl;

  const path = fallbackUrl.replace(/^https?:\/\/[^/]+/, '');
  const fallbackParam = `S.browser_fallback_url=${encodeURIComponent(fallbackUrl)};end`;
  const firstSegment = path.replace(/^\//, '').split(/[/?#]/)[0];

  switch (platform) {
    case 'facebook':
      return `intent://www.facebook.com${path}#Intent;scheme=https;package=com.facebook.katana;${fallbackParam}`;
    case 'tiktok':
      return `intent://www.tiktok.com${path}#Intent;scheme=https;package=com.zhiliaoapp.musically;${fallbackParam}`;
    case 'instagram':
      return `intent://instagram.com/_u/${firstSegment}/#Intent;scheme=https;package=com.instagram.android;${fallbackParam}`;
    case 'youtube':
      return `intent://www.youtube.com${path}#Intent;scheme=https;package=com.google.android.youtube;${fallbackParam}`;
    case 'telegram':
      return `intent://resolve?domain=${firstSegment}#Intent;scheme=tg;package=org.telegram.messenger;${fallbackParam}`;
    default:
      return fallbackUrl;
  }
}
