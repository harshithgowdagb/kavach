import { useRef, useState, type FormEvent } from 'react';
import { Lock, RotateCcw, Search, ShieldCheck } from 'lucide-react';
import { RecentHistory } from './components/RecentHistory';
import { VerdictCard } from './components/VerdictCard';
import {
  analyzeMessage,
  SAMPLE_SCAMS,
  type LanguageCode,
  type SampleScam,
  type ScamAnalysisResult,
} from './utils/scamDetector';

export default function App() {
  const [input, setInput] = useState('');
  const [result, setResult] = useState<ScamAnalysisResult | null>(null);
  const [language, setLanguage] = useState<LanguageCode>('en');
  const [history, setHistory] = useState<ScamAnalysisResult[]>([]);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const verdictRef = useRef<HTMLDivElement>(null);

  const runCheck = (textToAnalyze: string) => {
    const trimmed = textToAnalyze.trim();
    if (!trimmed) {
      setErrorMessage('Paste a message, link, phone number, or UPI request first.');
      textareaRef.current?.focus();
      return;
    }

    setErrorMessage(null);
    const analysis = analyzeMessage(trimmed);
    setResult(analysis);
    setHistory((prev) => {
      const filtered = prev.filter((item) => item.input !== analysis.input);
      return [analysis, ...filtered].slice(0, 5);
    });
    requestAnimationFrame(() => {
      verdictRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    });
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    runCheck(input);
  };

  const handleSampleClick = (sample: SampleScam) => {
    setInput(sample.text);
    setErrorMessage(null);
    textareaRef.current?.focus();
  };

  const handleClear = () => {
    setInput('');
    setResult(null);
    setErrorMessage(null);
    textareaRef.current?.focus();
  };

  const handleHistorySelect = (item: ScamAnalysisResult) => {
    setInput(item.input);
    setResult(item);
    setErrorMessage(null);
  };

  return (
    <div id="top" className="min-h-screen flex flex-col bg-[#F6F8FB] text-[#0B1F3A]">
      {/* Compact Navy Top Bar */}
      <header className="bg-[#0B1F3A] text-white border-b border-white/10">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
          <a
            href="#top"
            className="flex items-center gap-2.5 text-lg font-extrabold tracking-tight text-white whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316] rounded-md"
          >
            <span className="w-8 h-8 rounded-lg bg-[#EA580C] text-white flex items-center justify-center shrink-0">
              <ShieldCheck className="w-5 h-5" aria-hidden="true" />
            </span>
            <span>KavachAI</span>
          </a>

          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-200"
          >
            <a
              href="#checker"
              className="hover:text-white hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Check
            </a>
            <a
              href="#examples"
              className="hover:text-white hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Examples
            </a>
            <a
              href="#recent"
              className="hover:text-white hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Recent
            </a>
            <a
              href="#how-it-works"
              className="hover:text-white hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              How it works
            </a>
          </nav>

          <button
            type="button"
            onClick={handleClear}
            className="min-h-[40px] px-4 py-2 rounded-lg bg-white/10 hover:bg-white/20 text-white text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316]"
          >
            New check
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 w-full max-w-5xl mx-auto px-4 sm:px-6 py-6 sm:py-10 space-y-6 sm:space-y-8">
        {/* Input & Examples Section */}
        <section
          id="checker"
          aria-labelledby="checker-heading"
          className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-8 shadow-sm"
        >
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-3 mb-5">
            <div className="max-w-2xl">
              <h1
                id="checker-heading"
                className="text-2xl sm:text-3xl font-extrabold text-[#0B1F3A] tracking-tight text-balance"
              >
                Check a suspicious message, link, number, or UPI request
              </h1>
            </div>
            <p className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 shrink-0">
              <Lock className="w-3.5 h-3.5 text-[#EA580C]" aria-hidden="true" />
              <span>Checks run in your browser. Nothing is stored.</span>
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label
                htmlFor="scam-input"
                className="block text-sm font-semibold text-[#0B1F3A] mb-2"
              >
                Paste message, URL, phone number, or UPI details
              </label>
              <textarea
                ref={textareaRef}
                id="scam-input"
                rows={3}
                value={input}
                onChange={(e) => {
                  setInput(e.target.value);
                  if (errorMessage) setErrorMessage(null);
                }}
                placeholder="Example: URGENT: Your bank KYC is pending. Verify now at bit.ly/kyc-update or pay Rs. 499 to..."
                className="w-full min-h-[88px] sm:min-h-[104px] rounded-xl border border-slate-300 bg-slate-50/50 px-4 py-3 text-sm sm:text-base text-[#0B1F3A] placeholder:text-slate-400 focus:bg-white focus:border-[#0B1F3A] focus:outline-none focus:ring-2 focus:ring-[#EA580C]/30 transition-colors resize-y"
              />
              {errorMessage && (
                <p
                  role="alert"
                  className="mt-2 text-sm font-medium text-red-700"
                >
                  {errorMessage}
                </p>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="submit"
                className="min-h-[46px] px-7 py-2.5 rounded-xl bg-[#D9480F] hover:bg-[#B83B08] active:scale-[0.99] text-white text-sm sm:text-base font-bold inline-flex items-center justify-center gap-2 shadow-sm transition-all whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B1F3A] focus-visible:ring-offset-2"
              >
                <Search className="w-4 h-4" aria-hidden="true" />
                <span>Check</span>
              </button>

              {input.length > 0 && (
                <button
                  type="button"
                  onClick={handleClear}
                  className="min-h-[46px] px-4 py-2.5 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-slate-700 text-sm font-semibold inline-flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EA580C]"
                >
                  <RotateCcw className="w-4 h-4" aria-hidden="true" />
                  <span>Clear</span>
                </button>
              )}
            </div>
          </form>

          {/* Try an example */}
          <div id="examples" className="mt-6 pt-5 border-t border-slate-100">
            <p className="text-xs font-bold text-slate-600 mb-3">
              Try an example
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {SAMPLE_SCAMS.map((sample) => {
                const isSelected = input.trim() === sample.text.trim();
                return (
                  <button
                    key={sample.id}
                    type="button"
                    onClick={() => handleSampleClick(sample)}
                    className={`min-h-[48px] text-left rounded-xl border px-4 py-3 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EA580C] ${
                      isSelected
                        ? 'border-[#EA580C] bg-orange-50/50'
                        : 'border-slate-200 bg-slate-50/60 hover:border-[#EA580C]/70 hover:bg-white'
                    }`}
                  >
                    <span className="block text-sm font-bold text-[#0B1F3A]">
                      {sample.title}
                    </span>
                    <span className="block text-xs text-slate-600 mt-0.5">
                      {sample.subtitle}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* Big Verdict Card in the middle of the screen */}
        <div ref={verdictRef} className="scroll-mt-6">
          <VerdictCard
            result={result}
            language={language}
            onLanguageChange={setLanguage}
          />
        </div>

        {/* Recent History (In-Memory) & How It Works */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
          <RecentHistory items={history} onSelect={handleHistorySelect} />

          <section
            id="how-it-works"
            aria-label="How it works"
            className="h-full rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-sm flex flex-col justify-between"
          >
            <h2 className="text-base font-bold text-[#0B1F3A] mb-4">
              How it works
            </h2>
            <ul className="space-y-3.5 text-sm text-slate-700 leading-relaxed">
              <li className="flex items-start gap-3">
                <span className="mt-1.5 w-2 h-2 rounded-sm bg-[#EA580C] shrink-0" aria-hidden="true" />
                <span>
                  <strong className="font-semibold text-[#0B1F3A]">Spots pressure and lure words:</strong>{' '}
                  Scans for urgent triggers like <em>blocked</em>, <em>verify now</em>, <em>KYC</em>, <em>OTP</em>, <em>prize</em>, and <em>pay fee</em>.
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-1.5 w-2 h-2 rounded-sm bg-[#EA580C] shrink-0" aria-hidden="true" />
                <span>
                  <strong className="font-semibold text-[#0B1F3A]">Inspects suspicious links:</strong>{' '}
                  Flags shortened URLs, raw IP addresses, unusual domains, and lookalike bank or brand names.
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-1.5 w-2 h-2 rounded-sm bg-[#EA580C] shrink-0" aria-hidden="true" />
                <span>
                  <strong className="font-semibold text-[#0B1F3A]">Catches payment and OTP traps:</strong>{' '}
                  Checks for phone numbers or UPI IDs asking for money, deposits, OTPs, or your UPI PIN, then maps the total risk from 0 to 100.
                </span>
              </li>
            </ul>
          </section>
        </div>
      </main>

      {/* Quiet Footer */}
      <footer className="border-t border-slate-200 bg-white/70">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-500">
          <span>KavachAI · Everyday scam checker</span>
          <span>Privacy: Checks run in your browser. Nothing is stored.</span>
        </div>
      </footer>
    </div>
  );
}
