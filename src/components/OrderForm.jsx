import { useState } from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2, CreditCard, ShieldAlert } from 'lucide-react';
import { SERVICE_DETAILS } from '../data/gstData';

const INDIAN_STATES = [
  'Delhi',
  'Maharashtra',
  'Karnataka',
  'Tamil Nadu',
  'Uttar Pradesh',
  'Gujarat',
  'Telangana',
  'West Bengal',
];

const BUSINESS_TYPES = ['Proprietorship', 'Partnership', 'LLP', 'Private Limited'];

export default function OrderForm({ onCancel, onOrderCreated }) {
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({
    applicantName: '',
    email: '',
    phone: '',
    businessName: '',
    businessType: 'Proprietorship',
    pan: '',
    state: 'Delhi',
    address: '',
  });
  const [error, setError] = useState('');

  const updateField = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    setError('');
  };

  const handleNext = () => {
    if (step === 1) {
      if (!form.applicantName.trim() || !form.email.trim() || !form.phone.trim()) {
        setError('Please fill in your name, email, and phone number.');
        return;
      }
      setStep(2);
    } else if (step === 2) {
      if (!form.businessName.trim() || !form.pan.trim() || !form.address.trim()) {
        setError('Please fill in your business name, PAN, and principal address.');
        return;
      }
      setStep(3);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const orderId = `ES-GST-2026-${Math.floor(1100 + Math.random() * 8900)}`;
    const now = new Date();
    const est = new Date(now.getTime() + 9 * 24 * 60 * 60 * 1000);

    const newApplication = {
      id: orderId,
      businessName: form.businessName.trim(),
      applicantName: form.applicantName.trim(),
      email: form.email.trim(),
      phone: form.phone.trim(),
      businessType: form.businessType,
      state: form.state,
      pan: form.pan.trim().toUpperCase(),
      createdAt: now.toISOString(),
      estimatedCompletion: est.toISOString().split('T')[0],
      currentStageIndex: 0, // Order placed
      arn: null,
      gstin: null,
      professionalId: 'ca_ananya',
      delayNotice: null,
      additionalInfoRequest: null,
      documents: {
        pan_card: { status: 'pending' },
        aadhaar_card: { status: 'pending' },
        address_proof: { status: 'pending' },
        bank_proof: { status: 'pending' },
        photo: { status: 'pending' },
      },
      messages: [
        {
          id: `m-${Date.now()}`,
          sender: 'professional',
          senderName: 'CA Ananya Sharma',
          text: `Welcome ${form.applicantName.trim()}! I am your assigned CA for ${form.businessName.trim()}. Please upload your 5 KYC & address documents so I can begin verification.`,
          timestamp: now.toISOString(),
        },
      ],
      notifications: [
        {
          id: `n-${Date.now()}`,
          text: `Order ${orderId} placed! Upload your documents to proceed.`,
          time: 'Just now',
          type: 'info',
        },
      ],
    };

    onOrderCreated(newApplication);
  };

  return (
    <div className="mx-auto max-w-2xl px-4 py-8 sm:px-6">
      <button
        onClick={onCancel}
        className="mb-4 inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-slate-900"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Service Overview
      </button>

      <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm">
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-slate-900">New GST Registration Order</h1>
          <p className="mt-1 text-sm text-slate-600">
            Step {step} of 3 · {step === 1 ? 'Applicant Details' : step === 2 ? 'Business & Address' : 'Review & Simulated Payment'}
          </p>
          <div className="mt-4 flex gap-2">
            {[1, 2, 3].map((s) => (
              <div
                key={s}
                className={`h-1.5 flex-1 rounded-full transition-colors ${
                  s <= step ? 'bg-blue-600' : 'bg-slate-200'
                }`}
              />
            ))}
          </div>
        </div>

        {error && (
          <div className="mb-4 flex items-center gap-2 rounded-lg border border-red-200 bg-red-50 px-3 py-2.5 text-xs font-medium text-red-700">
            <ShieldAlert className="h-4 w-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          {step === 1 && (
            <>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Full Name (as per PAN) *
                </label>
                <input
                  type="text"
                  value={form.applicantName}
                  onChange={(e) => updateField('applicantName', e.target.value)}
                  placeholder="e.g., Aarav Sharma"
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none"
                />
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    value={form.email}
                    onChange={(e) => updateField('email', e.target.value)}
                    placeholder="aarav@business.in"
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Mobile Number *
                  </label>
                  <input
                    type="tel"
                    value={form.phone}
                    onChange={(e) => updateField('phone', e.target.value)}
                    placeholder="+91 98765 43210"
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none"
                  />
                </div>
              </div>
            </>
          )}

          {step === 2 && (
            <>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Legal / Trade Business Name *
                  </label>
                  <input
                    type="text"
                    value={form.businessName}
                    onChange={(e) => updateField('businessName', e.target.value)}
                    placeholder="e.g., Sharma Digital Studio"
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Constitution of Business
                  </label>
                  <select
                    value={form.businessType}
                    onChange={(e) => updateField('businessType', e.target.value)}
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm bg-white focus:border-blue-500 focus:outline-none"
                  >
                    {BUSINESS_TYPES.map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    PAN Number *
                  </label>
                  <input
                    type="text"
                    maxLength={10}
                    value={form.pan}
                    onChange={(e) => updateField('pan', e.target.value.toUpperCase())}
                    placeholder="ABCDE1234F"
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm uppercase focus:border-blue-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    State / UT
                  </label>
                  <select
                    value={form.state}
                    onChange={(e) => updateField('state', e.target.value)}
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm bg-white focus:border-blue-500 focus:outline-none"
                  >
                    {INDIAN_STATES.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Principal Place of Business Address *
                </label>
                <textarea
                  rows={2}
                  value={form.address}
                  onChange={(e) => updateField('address', e.target.value)}
                  placeholder="Floor, Building, Street, City, PIN"
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none"
                />
              </div>
            </>
          )}

          {step === 3 && (
            <div className="space-y-4">
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm space-y-2">
                <div className="flex justify-between">
                  <span className="text-slate-600">Applicant</span>
                  <span className="font-medium text-slate-900">{form.applicantName}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-600">Business</span>
                  <span className="font-medium text-slate-900">
                    {form.businessName} ({form.businessType})
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-600">PAN / State</span>
                  <span className="font-medium text-slate-900">
                    {form.pan} · {form.state}
                  </span>
                </div>
                <div className="border-t border-slate-200 pt-2 flex justify-between text-base font-bold text-slate-900">
                  <span>Total Payable (Simulated)</span>
                  <span>₹{SERVICE_DETAILS.price.toLocaleString('en-IN')}</span>
                </div>
              </div>

              <div className="rounded-xl border border-blue-200 bg-blue-50/60 p-3.5 text-xs text-blue-800 flex items-start gap-2.5">
                <CreditCard className="h-4 w-4 shrink-0 mt-0.5 text-blue-600" />
                <span>
                  <strong>Prototype Notice:</strong> Clicking &ldquo;Confirm &amp; Pay&rdquo; simulates
                  payment and immediately creates your live order in local storage so you can upload
                  documents and track progress.
                </span>
              </div>
            </div>
          )}

          <div className="flex items-center justify-between pt-4 border-t border-slate-100">
            {step > 1 ? (
              <button
                type="button"
                onClick={() => setStep((s) => s - 1)}
                className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
              >
                Previous
              </button>
            ) : (
              <div />
            )}

            {step < 3 ? (
              <button
                type="button"
                onClick={handleNext}
                className="inline-flex items-center gap-1.5 rounded-lg bg-blue-600 px-5 py-2 text-sm font-semibold text-white hover:bg-blue-700"
              >
                Continue
                <ArrowRight className="h-4 w-4" />
              </button>
            ) : (
              <button
                type="submit"
                className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 px-5 py-2 text-sm font-semibold text-white hover:bg-emerald-700"
              >
                <CheckCircle2 className="h-4 w-4" />
                Confirm &amp; Pay ₹{SERVICE_DETAILS.price.toLocaleString('en-IN')}
              </button>
            )}
          </div>
        </form>
      </div>
    </div>
  );
}
