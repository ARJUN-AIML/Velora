export const LANGUAGES = [
  { code: 'auto', name: 'Auto Detect',    native: 'Auto',         flag: '🌐' },
  { code: 'en',   name: 'English',        native: 'English',      flag: '🇬🇧' },
  { code: 'ta',   name: 'Tamil',          native: 'தமிழ்',         flag: '🇮🇳' },
  { code: 'hi',   name: 'Hindi',          native: 'हिन्दी',         flag: '🇮🇳' },
  { code: 'te',   name: 'Telugu',         native: 'తెలుగు',         flag: '🇮🇳' },
  { code: 'kn',   name: 'Kannada',        native: 'ಕನ್ನಡ',          flag: '🇮🇳' },
  { code: 'ml',   name: 'Malayalam',      native: 'മലയാളം',         flag: '🇮🇳' },
  { code: 'mr',   name: 'Marathi',        native: 'मराठी',          flag: '🇮🇳' },
  { code: 'bn',   name: 'Bengali',        native: 'বাংলা',          flag: '🇧🇩' },
  { code: 'gu',   name: 'Gujarati',       native: 'ગુજરાતી',        flag: '🇮🇳' },
  { code: 'pa',   name: 'Punjabi',        native: 'ਪੰਜਾਬੀ',         flag: '🇮🇳' },
  { code: 'ur',   name: 'Urdu',           native: 'اردو',           flag: '🇵🇰' },
  { code: 'zh',   name: 'Chinese',        native: '中文',            flag: '🇨🇳' },
  { code: 'ja',   name: 'Japanese',       native: '日本語',           flag: '🇯🇵' },
  { code: 'ko',   name: 'Korean',         native: '한국어',           flag: '🇰🇷' },
  { code: 'ar',   name: 'Arabic',         native: 'العربية',        flag: '🇸🇦' },
  { code: 'fr',   name: 'French',         native: 'Français',      flag: '🇫🇷' },
  { code: 'de',   name: 'German',         native: 'Deutsch',       flag: '🇩🇪' },
  { code: 'es',   name: 'Spanish',        native: 'Español',       flag: '🇪🇸' },
  { code: 'it',   name: 'Italian',        native: 'Italiano',      flag: '🇮🇹' },
  { code: 'pt',   name: 'Portuguese',     native: 'Português',     flag: '🇵🇹' },
  { code: 'ru',   name: 'Russian',        native: 'Русский',       flag: '🇷🇺' },
  { code: 'nl',   name: 'Dutch',          native: 'Nederlands',    flag: '🇳🇱' },
  { code: 'sv',   name: 'Swedish',        native: 'Svenska',       flag: '🇸🇪' },
  { code: 'no',   name: 'Norwegian',      native: 'Norsk',         flag: '🇳🇴' },
  { code: 'da',   name: 'Danish',         native: 'Dansk',         flag: '🇩🇰' },
  { code: 'fi',   name: 'Finnish',        native: 'Suomi',         flag: '🇫🇮' },
  { code: 'pl',   name: 'Polish',         native: 'Polski',        flag: '🇵🇱' },
  { code: 'tr',   name: 'Turkish',        native: 'Türkçe',        flag: '🇹🇷' },
  { code: 'vi',   name: 'Vietnamese',     native: 'Tiếng Việt',    flag: '🇻🇳' },
  { code: 'th',   name: 'Thai',           native: 'ภาษาไทย',        flag: '🇹🇭' },
  { code: 'id',   name: 'Indonesian',     native: 'Bahasa Indonesia', flag: '🇮🇩' },
  { code: 'ms',   name: 'Malay',          native: 'Bahasa Melayu', flag: '🇲🇾' },
  { code: 'fa',   name: 'Persian',        native: 'فارسی',          flag: '🇮🇷' },
  { code: 'he',   name: 'Hebrew',         native: 'עברית',          flag: '🇮🇱' },
  { code: 'uk',   name: 'Ukrainian',      native: 'Українська',    flag: '🇺🇦' },
  { code: 'cs',   name: 'Czech',          native: 'Čeština',       flag: '🇨🇿' },
  { code: 'ro',   name: 'Romanian',       native: 'Română',        flag: '🇷🇴' },
  { code: 'hu',   name: 'Hungarian',      native: 'Magyar',        flag: '🇭🇺' },
  { code: 'el',   name: 'Greek',          native: 'Ελληνικά',      flag: '🇬🇷' },
  { code: 'sw',   name: 'Swahili',        native: 'Kiswahili',     flag: '🇰🇪' },
  { code: 'af',   name: 'Afrikaans',      native: 'Afrikaans',     flag: '🇿🇦' },
]

export const SOURCE_LANGUAGES = LANGUAGES
export const TARGET_LANGUAGES  = LANGUAGES.filter(l => l.code !== 'auto')

export function getLang(code) {
  return LANGUAGES.find(l => l.code === code) || LANGUAGES[1]
}

export const LOCALE_MAP = {
  en: 'en-US', ta: 'ta-IN', hi: 'hi-IN', te: 'te-IN', kn: 'kn-IN',
  ml: 'ml-IN', mr: 'mr-IN', bn: 'bn-IN', gu: 'gu-IN', pa: 'pa-IN',
  ur: 'ur-PK', zh: 'zh-CN', ja: 'ja-JP', ko: 'ko-KR', ar: 'ar-SA',
  fr: 'fr-FR', de: 'de-DE', es: 'es-ES', it: 'it-IT', pt: 'pt-BR',
  ru: 'ru-RU', nl: 'nl-NL', sv: 'sv-SE', no: 'no-NO', da: 'da-DK',
  fi: 'fi-FI', pl: 'pl-PL', tr: 'tr-TR', vi: 'vi-VN', th: 'th-TH',
  id: 'id-ID', ms: 'ms-MY', fa: 'fa-IR', he: 'he-IL', uk: 'uk-UA',
  cs: 'cs-CZ', ro: 'ro-RO', hu: 'hu-HU', el: 'el-GR', sw: 'sw-KE',
  af: 'af-ZA', auto: 'en-US'
}

export function getLocale(code) {
  return LOCALE_MAP[code] || 'en-US'
}
