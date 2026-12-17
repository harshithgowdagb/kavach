import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  Shield,
  ShieldAlert,
  ShieldCheck,
} from 'lucide-react';
import {
  LANGUAGE_OPTIONS,
  VERDICT_TRANSLATIONS,
  type LanguageCode,
  type ScamAnalysisResult,
  type VerdictLevel,
} from '../utils/scamDetector';

interface VerdictCardProps {
  result: ScamAnalysisResult | null;
  language: LanguageCode;
  onLanguageChange: (lang: LanguageCode) => void;
}

const VERDICT_STYLES: Record<
  VerdictLevel,
  {
    borderClass: string;
    bannerBgClass: string;
    badgeBgClass: string;
    badgeTextClass: string;
    barClass: string;
    nextStepBgClass: string;
    nextStepBorderClass: string;
    nextStepTextClass: string;
    Icon: typeof ShieldCheck;
  }
> = {
  safe: {
    borderClass: 'border-emerald-200',
    bannerBgClass: 'bg-emerald-50/70 border-b border-emerald-200',
    badgeBgClass: 'bg-emerald-700 text-white',
    badgeTextClass: 'text-emerald-800',
    barClass: 'bg-emerald-600',
    nextStepBgClass: 'bg-emerald-50/60',
    nextStepBorderClass: 'border-emerald-200',
    nextStepTextClass: 'text-emerald-950',
    Icon: CheckCircle2,
  },
  caution: {
    borderClass: 'border-amber-300',
    bannerBgClass: 'bg-amber-50/80 border-b border-amber-200',
    badgeBgClass: 'bg-amber-600 text-white',
    badgeTextClass: 'text-amber-900',
    barClass: 'bg-amber-500',
    nextStepBgClass: 'bg-amber-50/70',
    nextStepBorderClass: 'border-amber-200',
    nextStepTextClass: 'text-amber-950',
    Icon: AlertTriangle,
  },
  danger: {
    borderClass: 'border-red-300',
    bannerBgClass: 'bg-red-50/80 border-b border-red-200',
    badgeBgClass: 'bg-red-700 text-white',
    badgeTextClass: 'text-red-900',
    barClass: 'bg-red-600',
    nextStepBgClass: 'bg-red-50/70',
    nextStepBorderClass: 'border-red-200',
    nextStepTextClass: 'text-red-950',
    Icon: ShieldAlert,
  },
};

export function VerdictCard({ result, language, onLanguageChange }: VerdictCardProps) {
  if (!result) {
    return (
      <section
        aria-label="Verdict"
        data-testid="verdict-card-empty"
        className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm"
      >
        <div className="flex flex-col items-center text-center py-4 sm:py-6 max-w-xl mx-auto">
          <div className="w-12 h-12 rounded-xl bg-[#0B1F3A] text-[#F97316] flex items-center justify-center mb-4">
            <Shield className="w-6 h-6" aria-hidden="true" />
          </div>
          <h2 className="text-xl sm:text-2xl font-bold text-[#0B1F3A] tracking-tight mb-2">
            Your scam verdict appears here
          </h2>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed mb-6">
            Paste a suspicious SMS, WhatsApp forward, link, phone number, or UPI request above and press{' '}
            <span className="font-semibold text-[#0B1F3A]">Check</span>. You can also tap one of the 3 sample scams to see how it works.
          </p>
          <div className="grid grid-cols-3 gap-3 w-full text-left pt-4 border-t border-slate-100">
            <div className="rounded-lg bg-emerald-50/70 border border-emerald-200 px-3 py-2.5">
              <p className="text-xs font-bold text-emerald-800">Safe</p>
              <p className="text-xs font-mono tabular-nums text-emerald-700 mt-0.5">0 – 30</p>
            </div>
            <div className="rounded-lg bg-amber-50/80 border border-amber-200 px-3 py-2.5">
              <p className="text-xs font-bold text-amber-800">Caution</p>
              <p className="text-xs font-mono tabular-nums text-amber-700 mt-0.5">31 – 65</p>
            </div>
            <div className="rounded-lg bg-red-50/80 border border-red-200 px-3 py-2.5">
              <p className="text-xs font-bold text-red-800">Danger</p>
              <p className="text-xs font-mono tabular-nums text-red-700 mt-0.5">66 – 100</p>
            </div>
          </div>
        </div>
      </section>
    );
  }

  const style = VERDICT_STYLES[result.verdict];
  const Icon = style.Icon;
  const copy = VERDICT_TRANSLATIONS[language][result.verdict];

  return (
    <section
      aria-label="Scam check verdict"
      data-testid="verdict-card"
      data-verdict={result.verdict}
      className={`rounded-2xl border-2 ${style.borderClass} bg-white shadow-sm overflow-hidden`}
    >
      {/* Top Verdict Banner */}
      <div className={`px-5 py-5 sm:px-8 sm:py-6 ${style.bannerBgClass}`}>
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <div
              className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${style.badgeBgClass}`}
            >
              <Icon className="w-6 h-6" aria-hidden="true" />
            </div>
            <div>
              <p className="text-xs font-semibold text-slate-600">Scam Verdict</p>
              <div className="flex items-baseline gap-2.5 mt-0.5">
                <h2
                  data-testid="verdict-label"
                  className={`text-2xl sm:text-3xl font-extrabold tracking-tight ${style.badgeTextClass}`}
                >
                  {copy.label}
                </h2>
              </div>
            </div>
          </div>

          {/* Risk Score Block */}
          <div className="sm:text-right flex sm:flex-col items-baseline sm:items-end justify-between gap-2">
            <span className="text-xs font-semibold text-slate-600">Risk Score</span>
            <div className="flex items-baseline gap-1">
              <span
                data-testid="verdict-score"
                className="text-3xl sm:text-4xl font-bold font-mono tabular-nums text-[#0B1F3A]"
              >
                {result.score}
              </span>
              <span className="text-sm font-mono tabular-nums text-slate-500">/ 100</span>
            </div>
          </div>
        </div>

        {/* Score Meter */}
        <div className="mt-4">
          <div
            className="h-2.5 w-full rounded-md bg-white/80 border border-slate-200 overflow-hidden"
            role="progressbar"
            aria-valuenow={result.score}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label={`Risk score ${result.score} out of 100`}
          >
            <div
              className={`h-full transition-all duration-300 ${style.barClass}`}
              style={{ width: `${Math.max(4, result.score)}%` }}
            />
          </div>
          <div className="flex justify-between text-[11px] font-mono tabular-nums text-slate-500 mt-1.5">
            <span>0 · Safe</span>
            <span>31 · Caution</span>
            <span>66 · Danger · 100</span>
          </div>
        </div>
      </div>

      {/* Verdict Body: Language Switch, Reason, Next Step, Signals */}
      <div className="p-5 sm:p-8 space-y-6">
        {/* Language Switch */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-100">
          <span className="text-xs font-semibold text-slate-600">
            Read explanation in
          </span>
          <div
            role="group"
            aria-label="Explanation language"
            className="inline-flex items-center gap-1 p-1 rounded-xl bg-slate-100 border border-slate-200 self-start sm:self-auto"
          >
            {LANGUAGE_OPTIONS.map((opt) => {
              const active = language === opt.code;
              return (
                <button
                  key={opt.code}
                  type="button"
                  onClick={() => onLanguageChange(opt.code)}
                  aria-pressed={active}
                  className={`min-h-[40px] px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EA580C] ${
                    active
                      ? 'bg-[#0B1F3A] text-white shadow-sm'
                      : 'text-slate-700 hover:text-[#0B1F3A] hover:bg-white/60'
                  }`}
                >
                  {opt.nativeLabel}
                </button>
              );
            })}
          </div>
        </div>

        {/* Plain-Language Reason */}
        <div>
          <h3 className="text-sm font-bold text-[#0B1F3A] mb-2">Why this verdict</h3>
          <p
            data-testid="verdict-reason"
            className="text-base text-slate-700 leading-relaxed"
          >
            {copy.reason}
          </p>
        </div>

        {/* Clear Next Step */}
        <div
          className={`rounded-xl border ${style.nextStepBorderClass} ${style.nextStepBgClass} p-4 sm:p-5`}
        >
          <div className="flex items-start gap-3">
            <div className="mt-0.5 w-6 h-6 rounded-md bg-[#0B1F3A] text-white flex items-center justify-center shrink-0">
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </div>
            <div>
              <p className="text-xs font-bold text-slate-700 mb-1">Next step</p>
              <p
                data-testid="verdict-next-step"
                className={`text-sm sm:text-base font-semibold leading-snug ${style.nextStepTextClass}`}
              >
                {copy.nextStep}
              </p>
            </div>
          </div>
        </div>

        {/* Signals Found */}
        <div className="pt-2 border-t border-slate-100">
          <p className="text-xs font-semibold text-slate-600 mb-2.5">
            Signals detected ({result.signals.length})
          </p>
          {result.signals.length > 0 ? (
            <ul
              data-testid="verdict-signals"
              className="flex flex-wrap gap-2"
              aria-label="Detected scam signals"
            >
              {result.signals.map((signal) => {
                const tagColors =
                  signal.points <= 15
                    ? 'bg-slate-100 text-[#0B1F3A] border-slate-200'
                    : signal.category === 'link'
                      ? 'bg-orange-50 text-[#9A3412] border-orange-200'
                      : signal.category === 'payment'
                        ? 'bg-red-50 text-red-900 border-red-200'
                        : 'bg-slate-100 text-[#0B1F3A] border-slate-200';

                return (
                  <li
                    key={signal.id}
                    className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 text-xs font-medium ${tagColors}`}
                  >
                    <span>{signal.label}</span>
                  </li>
                );
              })}
            </ul>
          ) : (
            <p className="text-xs text-slate-500">
              No urgent words, risky links, or payment/OTP requests were matched.
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
