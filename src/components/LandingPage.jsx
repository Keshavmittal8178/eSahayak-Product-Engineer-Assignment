import {
  ArrowRight,
  CheckCircle2,
  Clock,
  FileText,
  ShieldCheck,
  Sparkles,
  UserCheck,
} from 'lucide-react';
import { REQUIRED_DOCUMENTS, SERVICE_DETAILS, STAGES } from '../data/gstData';

export default function LandingPage({ onStartOrder, onGoToTracking }) {
  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-12 space-y-12">
      {/* Hero Section */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-10 shadow-sm">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7 space-y-5">
            <div className="inline-flex items-center gap-2 rounded-full bg-blue-50 px-3 py-1 text-xs font-medium text-blue-700 border border-blue-100">
              <Sparkles className="h-3.5 w-3.5" />
              <span>CA-Assisted GST Registration · End-to-End Tracking</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 leading-tight">
              Get your GSTIN without the portal confusion.
            </h1>
            <p className="text-base text-slate-600 leading-relaxed">
              Designed for Indian sole proprietors, freelancers, and SMEs. Upload your documents once,
              get them verified by a licensed Chartered Accountant, and track every step from ARN
              generation to your Form GST REG-06 certificate.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                onClick={onStartOrder}
                className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-sm hover:bg-blue-700 transition-colors"
              >
                Start GST Registration
                <ArrowRight className="h-4 w-4" />
              </button>
              <button
                onClick={onGoToTracking}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50 transition-colors"
              >
                Track Existing Application
              </button>
            </div>
            <div className="flex flex-wrap items-center gap-6 pt-2 text-xs text-slate-500">
              <span className="flex items-center gap-1.5">
                <Clock className="h-4 w-4 text-blue-600" />
                Est. {SERVICE_DETAILS.estimatedDays}
              </span>
              <span className="flex items-center gap-1.5">
                <UserCheck className="h-4 w-4 text-blue-600" />
                Dedicated CA Assigned
              </span>
              <span className="flex items-center gap-1.5">
                <ShieldCheck className="h-4 w-4 text-blue-600" />
                Zero Hidden Govt. Fees
              </span>
            </div>
          </div>

          {/* Pricing Card */}
          <div className="lg:col-span-5">
            <div className="rounded-xl border border-blue-200 bg-blue-50/40 p-6 space-y-5">
              <div className="flex items-baseline justify-between">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-blue-700">
                    All-Inclusive Package
                  </p>
                  <div className="mt-1 flex items-baseline gap-2">
                    <span className="text-3xl font-bold text-slate-900">
                      ₹{SERVICE_DETAILS.price.toLocaleString('en-IN')}
                    </span>
                    <span className="text-sm text-slate-400 line-through">
                      ₹{SERVICE_DETAILS.originalPrice.toLocaleString('en-IN')}
                    </span>
                  </div>
                </div>
                <span className="rounded-full bg-emerald-100 px-2.5 py-1 text-xs font-semibold text-emerald-800">
                  Illustrative Pricing
                </span>
              </div>

              <ul className="space-y-2.5 text-sm text-slate-700">
                {SERVICE_DETAILS.included.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <CheckCircle2 className="h-4 w-4 text-blue-600 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <button
                onClick={onStartOrder}
                className="w-full rounded-xl bg-slate-900 py-2.5 text-sm font-semibold text-white hover:bg-slate-800 transition-colors"
              >
                Place Order Now
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 6-Step Journey Preview */}
      <section className="space-y-4">
        <div>
          <h2 className="text-xl font-bold text-slate-900">How Your Application Progresses</h2>
          <p className="text-sm text-slate-600">
            Transparent 6-stage tracking so you always know what is happening and what is next.
          </p>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {STAGES.map((stage, idx) => (
            <div
              key={stage.id}
              className="rounded-xl border border-slate-200 bg-white p-4 shadow-xs flex items-start gap-3"
            >
              <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-blue-50 text-xs font-bold text-blue-700 border border-blue-100">
                {idx + 1}
              </div>
              <div>
                <h3 className="text-sm font-semibold text-slate-900">{stage.label}</h3>
                <p className="mt-1 text-xs text-slate-600 leading-relaxed">{stage.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Required Documents Checklist */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
          <div>
            <h2 className="text-xl font-bold text-slate-900">Required Documents</h2>
            <p className="text-sm text-slate-600">
              Keep these 5 documents handy. You can upload them right after placing your order.
            </p>
          </div>
          <span className="text-xs font-medium text-slate-500 bg-slate-100 px-3 py-1 rounded-full self-start">
            PDF, JPG, or PNG · Instant Format Check
          </span>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {REQUIRED_DOCUMENTS.map((doc) => (
            <div key={doc.id} className="rounded-xl border border-slate-200 p-4 bg-slate-50/50">
              <div className="flex items-start gap-2.5">
                <FileText className="h-4 w-4 text-blue-600 shrink-0 mt-0.5" />
                <div>
                  <h3 className="text-sm font-semibold text-slate-900">{doc.name}</h3>
                  <p className="mt-1 text-xs text-slate-600">{doc.description}</p>
                  <p className="mt-2 text-[11px] font-medium text-slate-500">{doc.accepted}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
