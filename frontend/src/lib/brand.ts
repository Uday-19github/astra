export const brand = {
  name: 'TechVistar',
  category: 'Venture Scaling & Growth Partner',
  tagline: 'Building Ventures. Enabling Growth.',
  symbol: '/brand/symbol-color.svg',
  horizontal: '/brand/horizontal-color.svg',
  reversed: '/brand/horizontal-white.svg',
  social: '/brand/social.png',
  navy: '#082B55',
} as const;
export const signatureMark = brand.symbol;

// Public JSON only. Keep administrative records, addresses, URLs and identifiers intact.
// Content saved during the interim "TECHASTR" naming (and the older "Veenero" name)
// is shown under the current TechVistar name without touching stored records.
export function publicCopy<T>(payload: T): T {
  function read(value: unknown, key: string): unknown {
    if (Array.isArray(value)) return value.map(item => read(item, key));
    if (value && typeof value === 'object') {
      return Object.fromEntries(Object.entries(value).map(([field,item]) => [field,read(item,field)]));
    }
    if (typeof value !== 'string' || !/(title|description|summary|heading|label|copy|question|answer|body|content|consent|name|address|copyright|text|tagline|overview|requirements|responsibilities|eyebrow|keywords|headline|message|benefits|button|paragraph|highlights|intro|lead|bio|quote|statement|detail|duties|skills|responsibility|qualification)/i.test(key)) return value;
    if (/^(clientName|authorName|fullName|legalName|fileName|userName)$/i.test(key)) return value;
    return value
      .replace(/\[(?:techastr|techvistar)\]/gi, brand.name)
      .replace(/\b(?:techastr|veenero|techvistar)\b(?!\.\w|[-/]| Solutions Pvt)/gi,
        (match, index, text) => /[@/.-]/.test(text[index-1] || '') ? match : brand.name);
  }
  return read(payload, '') as T;
}
