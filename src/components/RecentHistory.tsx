import { History } from 'lucide-react';
import type { ScamAnalysisResult, VerdictLevel } from '../utils/scamDetector';

interface RecentHistoryProps {
  items: ScamAnalysisResult[];
  onSelect: (item: ScamAnalysisResult) => void;
}

const VERDICT_LABEL_MAP: Record<VerdictLevel, { label: string; textClass: string }> = {
  safe: { label: 'Safe', textClass: 'text-emerald-700' },
  caution: { label: 'Caution', textClass: 'text-amber-700' },
  danger: { label: 'Danger', textClass: 'text-red-700' },
};

export function RecentHistory({ items, onSelect }: RecentHistoryProps) {
  return (
    <section
      id="recent"
      aria-label="Recent checks"
      className="h-full rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-sm"
    >
      <div className="flex items-center justify-between gap-2 mb-4">
        <div className="flex items-center gap-2">
          <History className="w-4 h-4 text-[#EA580C]" aria-hidden="true" />
          <h2 className="text-base font-bold text-[#0B1F3A]">Recent checks</h2>
        </div>
        <span className="text-xs text-slate-500 font-mono tabular-nums">
          {items.length} / 5 in memory
        </span>
      </div>

      {items.length === 0 ? (
        <p className="text-sm text-slate-500 py-3">
          Your last 5 checks from this session appear here. Nothing is stored after you leave.
        </p>
      ) : (
        <ul data-testid="recent-history-list" className="divide-y divide-slate-100">
          {items.map((item, idx) => {
            const meta = VERDICT_LABEL_MAP[item.verdict];
            return (
              <li key={`${item.checkedAt}-${idx}`}>
                <button
                  type="button"
                  onClick={() => onSelect(item)}
                  className="w-full min-h-[48px] py-2.5 px-2 -mx-2 rounded-lg text-left flex items-center justify-between gap-3 hover:bg-slate-50 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EA580C]"
                >
                  <span className="text-sm text-slate-700 truncate min-w-0 flex-1">
                    {item.input}
                  </span>
                  <span className="flex items-center gap-2 shrink-0 text-xs font-semibold">
                    <span className={meta.textClass}>{meta.label}</span>
                    <span aria-hidden="true" className="text-slate-300">
                      ·
                    </span>
                    <span className="font-mono tabular-nums text-[#0B1F3A]">
                      {item.score}/100
                    </span>
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
