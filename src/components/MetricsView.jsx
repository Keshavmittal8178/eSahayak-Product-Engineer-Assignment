import { BarChart3, Target, TrendingUp } from 'lucide-react';
import { BUSINESS_METRICS } from '../data/gstData';

export default function MetricsView() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 space-y-8">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm">
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-blue-700">
          <BarChart3 className="h-4 w-4" />
          <span>First 4 Weeks · Success Measurement</span>
        </div>
        <h1 className="mt-2 text-2xl font-bold text-slate-900">
          How We Know the Service Is Working
        </h1>
        <p className="mt-2 text-sm text-slate-600 max-w-3xl">
          Per the product launch plan, these 3 metrics are tracked weekly during the first 4 weeks
          after launch to evaluate conversion, operational turnaround, and tracking clarity.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        {BUSINESS_METRICS.map((metric) => (
          <div
            key={metric.id}
            className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm flex flex-col justify-between space-y-5"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-slate-500">{metric.title}</span>
                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-[11px] font-semibold text-emerald-700">
                  <Target className="h-3 w-3" />
                  Target {metric.target}
                </span>
              </div>

              <div className="text-3xl font-bold text-slate-900">{metric.value}</div>

              <div className="rounded-lg bg-slate-50 p-3 border border-slate-100">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                  Calculation Formula
                </p>
                <p className="mt-1 font-mono text-xs text-slate-800">{metric.formula}</p>
              </div>

              <div>
                <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                  Why It Matters
                </p>
                <p className="mt-1 text-xs text-slate-600 leading-relaxed">
                  {metric.whyItMatters}
                </p>
              </div>
            </div>

            <div className="pt-3 border-t border-slate-100">
              <div className="flex items-center justify-between text-[11px] text-slate-500 mb-1.5">
                <span className="flex items-center gap-1 font-medium">
                  <TrendingUp className="h-3.5 w-3.5 text-blue-600" />
                  4-Week Trend (Simulated)
                </span>
                <span>Wk 1 → Wk 4</span>
              </div>
              <div className="grid grid-cols-4 gap-1.5 text-center">
                {metric.weekData.map((val, idx) => (
                  <div
                    key={idx}
                    className="rounded bg-blue-50 py-1 text-xs font-semibold text-blue-800"
                  >
                    {val}
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
