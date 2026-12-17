export type VerdictLevel = 'safe' | 'caution' | 'danger';
export type LanguageCode = 'en' | 'kn' | 'hi';
export type SignalCategory = 'urgency' | 'link' | 'payment';

export interface DetectedSignal {
  id: string;
  label: string;
  category: SignalCategory;
  points: number;
}

export interface ScamAnalysisResult {
  input: string;
  score: number;
  verdict: VerdictLevel;
  signals: DetectedSignal[];
  checkedAt: number;
}

export interface VerdictCopy {
  label: string;
  reason: string;
  nextStep: string;
}

export interface SampleScam {
  id: string;
  title: string;
  subtitle: string;
  text: string;
}

export const SAMPLE_SCAMS: SampleScam[] = [
  {
    id: 'kyc-sms',
    title: 'Fake KYC SMS',
    subtitle: 'Bank block threat & shortened link',
    text: 'URGENT: Your SBI bank account will be BLOCKED today! Update KYC and verify now at https://bit.ly/sbi-kyc-update or share OTP with +91 9876543210. Last warning.',
  },
  {
    id: 'job-offer',
    title: 'Fake job offer',
    subtitle: 'Work-from-home promise & fee demand',
    text: 'Congratulations! Part-time job offer from Amazon HR: Earn Rs. 4,500 daily from home. Pay fee Rs. 499 registration deposit to jobs-hr@ybl or WhatsApp 9123456789 urgently.',
  },
  {
    id: 'upi-refund',
    title: 'Fake UPI refund link',
    subtitle: 'Cashback trap asking for UPI PIN',
    text: 'You won a Rs. 2,500 cashback refund! Verify now on https://paytm-refund.xyz/claim and approve collect request from claim@okaxis by entering your UPI PIN.',
  },
];

export const LANGUAGE_OPTIONS: { code: LanguageCode; label: string; nativeLabel: string }[] = [
  { code: 'en', label: 'English', nativeLabel: 'English' },
  { code: 'kn', label: 'Kannada', nativeLabel: 'ಕನ್ನಡ' },
  { code: 'hi', label: 'Hindi', nativeLabel: 'हिन्दी' },
];

export const VERDICT_TRANSLATIONS: Record<LanguageCode, Record<VerdictLevel, VerdictCopy>> = {
  en: {
    safe: {
      label: 'Safe',
      reason:
        'This message does not show common scam patterns like urgent threats, suspicious links, or requests for money or OTPs. Based on our rule checks, it looks low risk. Even so, stay careful if it came from an unknown sender.',
      nextStep: 'No urgent action needed, and never share your OTP or UPI PIN with anyone.',
    },
    caution: {
      label: 'Caution',
      reason:
        'This message includes warning signs often seen in online scams, such as pressure to act fast or an unverified link or contact. It might not be an outright scam, so do not act on it right away. Take a moment to verify who really sent it.',
      nextStep: 'Do not click the link or pay anything until you confirm via an official app or website.',
    },
    danger: {
      label: 'Danger',
      reason:
        'This message shows strong signs of a scam, combining urgency or false rewards with risky links, payment demands, or requests for your OTP or PIN. Scammers use these tactics to steal money or bank access quickly. Do not reply or follow its instructions.',
      nextStep: 'Do not click the link — block this number and report it at cybercrime.gov.in or call 1930.',
    },
  },
  kn: {
    safe: {
      label: 'Safe',
      reason:
        'ಈ ಸಂದೇಶದಲ್ಲಿ ತುರ್ತು ಬೆದರಿಕೆ, ಅನುಮಾನಾಸ್ಪದ ಲಿಂಕ್‌ಗಳು ಅಥವಾ ಹಣ ಮತ್ತು OTP ಕೇಳುವ ವಂಚನೆಯ ಲಕ್ಷಣಗಳು ಕಂಡುಬಂದಿಲ್ಲ. ನಮ್ಮ ನಿಯಮಗಳ ಪ್ರಕಾರ ಇದು ಕಡಿಮೆ ಅಪಾಯದಲ್ಲಿದೆ. ಆದರೂ ಅಪರಿಚಿತರಿಂದ ಬಂದಿದ್ದರೆ ಎಚ್ಚರಿಕೆಯಿಂದಿರಿ.',
      nextStep: 'ತಕ್ಷಣದ ಯಾವುದೇ ಕ್ರಮದ ಅಗತ್ಯವಿಲ್ಲ, ಆದರೆ ನಿಮ್ಮ OTP ಅಥವಾ UPI ಪಿನ್ ಅನ್ನು ಯಾರೊಂದಿಗೂ ಹಂಚಿಕೊಳ್ಳಬೇಡಿ.',
    },
    caution: {
      label: 'Caution',
      reason:
        'ಈ ಸಂದೇಶದಲ್ಲಿ ಆನ್‌ಲೈನ್ ವಂಚನೆಯಲ್ಲಿ ಬಳಸುವ ಕೆಲವು ಎಚ್ಚರಿಕೆಯ ಲಕ್ಷಣಗಳಿವೆ, ಉದಾಹರಣೆಗೆ ತಕ್ಷಣ ಕ್ರಮ ಕೈಗೊಳ್ಳುವ ಒತ್ತಡ ಅಥವಾ ಪರಿಶೀಲಿಸದ ಲಿಂಕ್. ಇದು ಸಂಪೂರ್ಣ ವಂಚನೆಯಲ್ಲದಿದ್ದರೂ ತಕ್ಷಣ ನಂಬಬೇಡಿ. ಕಳುಹಿಸಿದವರು ನಿಜವಾಗಿಯೂ ಯಾರು ಎಂದು ಖಚಿತಪಡಿಸಿಕೊಳ್ಳಿ.',
      nextStep: 'ಅಧಿಕೃತ ಆ್ಯಪ್ ಅಥವಾ ವೆಬ್‌ಸೈಟ್ ಮೂಲಕ ಖಚಿತಪಡಿಸಿಕೊಳ್ಳುವವರೆಗೆ ಲಿಂಕ್ ಕ್ಲಿಕ್ ಮಾಡಬೇಡಿ ಅಥವಾ ಹಣ ಕಳುಹಿಸಬೇಡಿ.',
    },
    danger: {
      label: 'Danger',
      reason:
        'ಈ ಸಂದೇಶದಲ್ಲಿ ವಂಚನೆಯ ಬಲವಾದ ಲಕ್ಷಣಗಳು ಕಂಡುಬಂದಿವೆ. ತುರ್ತು ಒತ್ತಡ ಅಥವಾ ಸುಳ್ಳು ಬಹುಮಾನದೊಂದಿಗೆ ಅಪಾಯಕಾರಿ ಲಿಂಕ್, ಹಣ ಅಥವಾ OTP/ಪಿನ್ ಕೇಳಲಾಗುತ್ತಿದೆ. ನಿಮ್ಮ ಹಣ ಅಥವಾ ಬ್ಯಾಂಕ್ ವಿವರಗಳನ್ನು ಕದಿಯಲು ವಂಚಕರು ಇಂತಹ ತಂತ್ರಗಳನ್ನು ಬಳಸುತ್ತಾರೆ.',
      nextStep: 'ಲಿಂಕ್ ಕ್ಲಿಕ್ ಮಾಡಬೇಡಿ — ಈ ಸಂಖ್ಯೆಯನ್ನು ಬ್ಲಾಕ್ ಮಾಡಿ ಮತ್ತು 1930 ಅಥವಾ cybercrime.gov.in ನಲ್ಲಿ ವರದಿ ಮಾಡಿ.',
    },
  },
  hi: {
    safe: {
      label: 'Safe',
      reason:
        'इस संदेश में घबराहट पैदा करने वाले शब्द, संदिग्ध लिंक, या पैसे और OTP मांगने जैसे आम ठगी के संकेत नहीं मिले हैं। हमारी जांच के अनुसार इसमें जोखिम कम लगता है। फिर भी, अगर यह किसी अनजान नंबर से आया है तो सावधान रहें।',
      nextStep: 'किसी तुरंत कार्रवाई की ज़रूरत नहीं है, और अपना OTP या UPI पिन कभी किसी को न बताएं।',
    },
    caution: {
      label: 'Caution',
      reason:
        'इस संदेश में कुछ चेतावनी के संकेत हैं जो अक्सर ऑनलाइन ठगी में दिखते हैं, जैसे जल्दी करने का दबाव या अनजान लिंक। यह पक्का घोटाला न भी हो, तब भी इस पर तुरंत भरोसा न करें। पहले भेजने वाले की पहचान की पुष्टि करें।',
      nextStep: 'आधिकारिक ऐप या वेबसाइट से पुष्टि किए बिना लिंक पर क्लिक न करें और कोई भुगतान न करें।',
    },
    danger: {
      label: 'Danger',
      reason:
        'इस संदेश में ठगी के गंभीर संकेत हैं। इसमें जल्दबाज़ी या झूठे इनाम के साथ संदिग्ध लिंक, पैसे की मांग, या OTP/पिन मांगा जा रहा है। ठग आपके पैसे या बैंक खाते की जानकारी चुराने के लिए ऐसे तरीकों का इस्तेमाल करते हैं।',
      nextStep: 'लिंक पर क्लिक न करें — इस नंबर को ब्लॉक करें और 1930 या cybercrime.gov.in पर रिपोर्ट करें।',
    },
  },
};

interface KeywordRule {
  id: string;
  label: string;
  pattern: RegExp;
  points: number;
}

const URGENT_KEYWORD_RULES: KeywordRule[] = [
  { id: 'kw-urgent', label: 'Urgent wording: "urgent"', pattern: /\burgent(?:ly)?\b/i, points: 15 },
  { id: 'kw-blocked', label: 'Threat wording: "blocked"', pattern: /\b(?:blocked|suspend(?:ed)?|deactivat(?:ed?|ion)|freeze|frozen)\b/i, points: 16 },
  { id: 'kw-verify-now', label: 'Urgent wording: "verify now"', pattern: /\bverify\s+now\b|\bimmediately\b|\bact\s+now\b/i, points: 16 },
  { id: 'kw-kyc', label: 'Sensitive trigger: "KYC"', pattern: /\bkyc\b|\bpan\s+(?:card\s+)?update\b|\baadhaar\s+update\b/i, points: 16 },
  { id: 'kw-otp', label: 'Sensitive trigger: "OTP"', pattern: /\botp\b/i, points: 16 },
  { id: 'kw-prize', label: 'Reward lure: "prize"', pattern: /\b(?:prize|winner|won\s+(?:rs|₹|inr)|reward)\b/i, points: 16 },
  { id: 'kw-lottery', label: 'Reward lure: "lottery"', pattern: /\blottery\b|\bjackpot\b|\blucky\s+draw\b/i, points: 18 },
  { id: 'kw-job-offer', label: 'Lure: "job offer"', pattern: /\bjob\s+offer\b|\bpart[- ]?time\s+job\b|\bwork\s+from\s+home\b/i, points: 16 },
  { id: 'kw-pay-fee', label: 'Payment pressure: "pay fee"', pattern: /\bpay\s+(?:a\s+)?fee\b|\bregistration\s+(?:fee|deposit)\b|\bprocessing\s+fee\b|\bsecurity\s+deposit\b/i, points: 20 },
  { id: 'kw-last-warning', label: 'Threat wording: "last warning"', pattern: /\blast\s+warning\b|\bfinal\s+(?:notice|warning)\b|\bexpires?\s+today\b/i, points: 16 },
  { id: 'kw-refund', label: 'Refund / cashback lure', pattern: /\b(?:refund|cashback)\b/i, points: 14 },
];

const SHORTENER_HOSTS = new Set([
  'bit.ly',
  'tinyurl.com',
  't.co',
  'goo.gl',
  'rb.gy',
  'is.gd',
  'cutt.ly',
  'ow.ly',
  'shorturl.at',
  'tiny.cc',
  'buff.ly',
  'short.link',
  'clk.im',
  'v.gd',
]);

const UNUSUAL_TLDS = [
  '.xyz',
  '.top',
  '.click',
  '.tk',
  '.ml',
  '.ga',
  '.cf',
  '.gq',
  '.buzz',
  '.icu',
  '.vip',
  '.work',
  '.club',
  '.online',
  '.site',
  '.loan',
  '.win',
  '.support',
];

const BRAND_TOKENS = [
  'sbi',
  'hdfc',
  'icici',
  'axis',
  'kotak',
  'paytm',
  'phonepe',
  'gpay',
  'googlepay',
  'bhim',
  'npci',
  'uidai',
  'aadhaar',
  'irctc',
  'epfo',
  'amazon',
  'flipkart',
  'airtel',
  'jio',
  'bsnl',
  'rbi',
  'indiapost',
  'bluedart',
  'fedex',
  'paypal',
];

const OFFICIAL_HOSTS = new Set([
  'sbi.co.in',
  'onlinesbi.sbi',
  'hdfcbank.com',
  'icicibank.com',
  'axisbank.com',
  'kotak.com',
  'paytm.com',
  'phonepe.com',
  'pay.google.com',
  'bhimupi.org.in',
  'npci.org.in',
  'uidai.gov.in',
  'irctc.co.in',
  'epfindia.gov.in',
  'amazon.in',
  'amazon.com',
  'flipkart.com',
  'airtel.in',
  'jio.com',
  'bsnl.co.in',
  'rbi.org.in',
  'indiapost.gov.in',
  'paypal.com',
]);

const TYPOSQUAT_PATTERNS: { pattern: RegExp; brand: string }[] = [
  { pattern: /amaz0n|arnazon/i, brand: 'Amazon' },
  { pattern: /paypa1|paypaI/i, brand: 'PayPal' },
  { pattern: /g00gle|goog1e/i, brand: 'Google' },
  { pattern: /payt[mn]1|p[a@]ytm-/i, brand: 'Paytm' },
  { pattern: /sb[1i]-|on1inesbi/i, brand: 'SBI' },
  { pattern: /hdfc-|hdfcbank-/i, brand: 'HDFC' },
  { pattern: /icici-|icicibank-/i, brand: 'ICICI' },
];

const UPI_REGEX =
  /\b[a-zA-Z0-9._-]{2,}@(?:okaxis|okicici|okhdfcbank|oksbi|ybl|ibl|axl|paytm|upi|apl|fbl|icici|sbi|axisbank|kotak|indus|federal|barodampay|waaxis|wahdfcbank|wasbi|jio|airtel|postbank|payzapp|pingpay|sliceaxis)\b/gi;

const PHONE_REGEX = /(?:\+?\b91[\s-]?)?[6-9]\d{9}\b/g;

const URL_REGEX = /\b(?:https?:\/\/|www\.)[^\s<>()"']+/gi;

const BARE_DOMAIN_REGEX =
  /\b(?:[a-z0-9-]+\.)+(?:com|in|org|net|co\.in|xyz|top|click|tk|ml|ga|cf|gq|buzz|icu|vip|work|club|online|site|loan|win|support|ly|gl|gy|gd|cc)(?:\/[^\s<>()"']*)?/gi;

function extractHost(rawUrl: string): string {
  const normalized = /^https?:\/\//i.test(rawUrl) ? rawUrl : `https://${rawUrl}`;
  try {
    const parsed = new URL(normalized);
    return parsed.hostname.toLowerCase().replace(/^www\./, '');
  } catch {
    return rawUrl.replace(/^https?:\/\//i, '').replace(/^www\./i, '').split('/')[0].toLowerCase();
  }
}

function isOfficialHost(host: string): boolean {
  if (OFFICIAL_HOSTS.has(host)) return true;
  for (const official of OFFICIAL_HOSTS) {
    if (host.endsWith(`.${official}`)) return true;
  }
  return false;
}

export function analyzeMessage(rawInput: string): ScamAnalysisResult {
  const input = rawInput.trim();
  if (!input) {
    return {
      input: '',
      score: 0,
      verdict: 'safe',
      signals: [],
      checkedAt: Date.now(),
    };
  }

  const signals: DetectedSignal[] = [];
  const seenIds = new Set<string>();

  const addSignal = (signal: DetectedSignal) => {
    if (seenIds.has(signal.id)) return;
    seenIds.add(signal.id);
    signals.push(signal);
  };

  // 1. Flag urgent & scam trigger words
  for (const rule of URGENT_KEYWORD_RULES) {
    if (rule.pattern.test(input)) {
      addSignal({
        id: rule.id,
        label: rule.label,
        category: 'urgency',
        points: rule.points,
      });
    }
  }

  // 2. Flag suspicious links (shorteners, IP addresses, unusual TLDs, lookalike brands)
  const urlMatches = input.match(URL_REGEX) ?? [];
  const bareMatches = input.match(BARE_DOMAIN_REGEX) ?? [];
  const candidateLinks = Array.from(new Set([...urlMatches, ...bareMatches]));

  for (const rawLink of candidateLinks) {
    const host = extractHost(rawLink);
    if (!host) continue;

    // Check IP address URL
    if (/^\d{1,3}(?:\.\d{1,3}){3}$/.test(host)) {
      addSignal({
        id: 'link-ip',
        label: `Suspicious IP link (${host})`,
        category: 'link',
        points: 40,
      });
    }

    // Check shortened URL
    if (SHORTENER_HOSTS.has(host)) {
      addSignal({
        id: `link-short-${host}`,
        label: `Shortened URL (${host})`,
        category: 'link',
        points: 34,
      });
    }

    // Check unusual domain TLD
    const matchedTld = UNUSUAL_TLDS.find((tld) => host.endsWith(tld));
    if (matchedTld) {
      addSignal({
        id: `link-tld-${matchedTld}`,
        label: `Unusual domain (${matchedTld})`,
        category: 'link',
        points: 28,
      });
    }

    // Check lookalike brands or typosquats
    const typosquat = TYPOSQUAT_PATTERNS.find((entry) => entry.pattern.test(rawLink));
    const embeddedBrand = BRAND_TOKENS.find(
      (brand) => host.includes(brand) && !isOfficialHost(host),
    );

    if (typosquat || embeddedBrand) {
      const brandName = typosquat ? typosquat.brand : embeddedBrand!.toUpperCase();
      addSignal({
        id: `link-brand-${brandName.toLowerCase()}`,
        label: `Lookalike brand domain (${brandName})`,
        category: 'link',
        points: 32,
      });
    }

    // Check credential/auth deception (@ in URL or punycode)
    if (rawLink.includes('@') || host.includes('xn--')) {
      addSignal({
        id: 'link-deceptive',
        label: 'Deceptive link structure',
        category: 'link',
        points: 28,
      });
    }
  }

  // 3. Flag phone numbers or UPI IDs asking for money or OTPs
  const phoneMatches = input.match(PHONE_REGEX) ?? [];
  const upiMatches = input.match(UPI_REGEX) ?? [];

  const asksForMoney =
    /\b(?:pay|send|transfer|deposit|fee|rs\.?|inr|upi\s*pin|mpin|collect|approve|claim|refund)\b|₹/i.test(
      input,
    );
  const asksForOtpOrPin =
    /\b(?:share|send|enter|give|tell|provide|verify)\s+(?:your\s+)?(?:otp|pin|upi\s*pin|mpin|cvv)\b|\b(?:otp|upi\s*pin|mpin)\b/i.test(
      input,
    );

  if (upiMatches.length > 0) {
    if (asksForMoney || asksForOtpOrPin) {
      addSignal({
        id: 'payment-upi-request',
        label: `UPI payment/PIN request (${upiMatches[0]})`,
        category: 'payment',
        points: 35,
      });
    } else {
      addSignal({
        id: 'payment-upi-only',
        label: `UPI ID detected (${upiMatches[0]})`,
        category: 'payment',
        points: 20,
      });
    }
  }

  if (phoneMatches.length > 0) {
    if (asksForMoney || asksForOtpOrPin) {
      addSignal({
        id: 'payment-phone-request',
        label: 'Phone number asking for money or OTP',
        category: 'payment',
        points: 28,
      });
    } else {
      addSignal({
        id: 'payment-phone-only',
        label: 'Phone number detected',
        category: 'payment',
        points: 12,
      });
    }
  }

  if (asksForMoney && upiMatches.length === 0 && phoneMatches.length === 0) {
    addSignal({
      id: 'payment-money-ask',
      label: 'Money or fee request',
      category: 'payment',
      points: 18,
    });
  }

  if (asksForOtpOrPin && !seenIds.has('kw-otp') && !seenIds.has('payment-upi-request') && !seenIds.has('payment-phone-request')) {
    addSignal({
      id: 'payment-pin-ask',
      label: 'Asks for OTP or PIN',
      category: 'payment',
      points: 22,
    });
  }

  const rawScore = signals.reduce((sum, signal) => sum + signal.points, 0);
  const score = Math.max(0, Math.min(100, rawScore));

  let verdict: VerdictLevel = 'safe';
  if (score >= 66) {
    verdict = 'danger';
  } else if (score >= 31) {
    verdict = 'caution';
  }

  return {
    input,
    score,
    verdict,
    signals,
    checkedAt: Date.now(),
  };
}
