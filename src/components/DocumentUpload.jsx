import { useState } from 'react';
import { CheckCircle2, FileWarning, Upload, FileText } from 'lucide-react';
import { REQUIRED_DOCUMENTS } from '../data/gstData';

export default function DocumentUpload({ application, onUploadDocument }) {
  const [errorMsg, setErrorMsg] = useState('');

  const handleFileChange = (docId, event) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const validTypes = ['application/pdf', 'image/jpeg', 'image/png', 'image/jpg'];
    if (!validTypes.includes(file.type)) {
      setErrorMsg(`"${file.name}" is not supported. Please upload a PDF, JPG, or PNG file.`);
      return;
    }

    const maxBytes = docId === 'photo' ? 2 * 1024 * 1024 : 5 * 1024 * 1024;
    if (file.size > maxBytes) {
      setErrorMsg(`"${file.name}" exceeds the maximum allowed file size.`);
      return;
    }

    setErrorMsg('');
    onUploadDocument(docId, file.name);
  };

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-sm space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h2 className="text-base font-bold text-slate-900">Document Vault &amp; Validation</h2>
          <p className="text-xs text-slate-500">
            Simulated format &amp; size validation. Upload or replace any flagged document.
          </p>
        </div>
      </div>

      {errorMsg && (
        <div className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs font-medium text-red-700">
          {errorMsg}
        </div>
      )}

      <div className="space-y-3">
        {REQUIRED_DOCUMENTS.map((doc) => {
          const docState = application.documents?.[doc.id] || { status: 'pending' };
          const isVerified = docState.status === 'verified';
          const isRejected = docState.status === 'rejected';

          return (
            <div
              key={doc.id}
              className={`rounded-xl border p-3.5 transition-colors ${
                isRejected
                  ? 'border-red-200 bg-red-50/40'
                  : isVerified
                  ? 'border-emerald-200 bg-emerald-50/30'
                  : 'border-slate-200 bg-slate-50/50'
              }`}
            >
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                <div className="flex items-start gap-3">
                  {isVerified ? (
                    <CheckCircle2 className="h-5 w-5 text-emerald-600 shrink-0 mt-0.5" />
                  ) : isRejected ? (
                    <FileWarning className="h-5 w-5 text-red-600 shrink-0 mt-0.5" />
                  ) : (
                    <FileText className="h-5 w-5 text-slate-400 shrink-0 mt-0.5" />
                  )}
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-sm font-semibold text-slate-900">{doc.name}</span>
                      <span
                        className={`rounded-full px-2 py-0.5 text-[11px] font-medium ${
                          isVerified
                            ? 'bg-emerald-100 text-emerald-800'
                            : isRejected
                            ? 'bg-red-100 text-red-800'
                            : 'bg-slate-200 text-slate-700'
                        }`}
                      >
                        {isVerified ? 'Verified' : isRejected ? 'Re-upload Required' : 'Pending'}
                      </span>
                    </div>
                    {docState.fileName && (
                      <p className="mt-0.5 text-xs text-slate-600">
                        File: <span className="font-medium">{docState.fileName}</span>
                      </p>
                    )}
                    {isRejected && docState.reason && (
                      <p className="mt-1 text-xs font-medium text-red-700">
                        Reason: {docState.reason}
                      </p>
                    )}
                  </div>
                </div>

                <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 self-start sm:self-center shrink-0">
                  <Upload className="h-3.5 w-3.5" />
                  <span>{docState.fileName ? 'Replace File' : 'Upload File'}</span>
                  <input
                    type="file"
                    accept=".pdf,.jpg,.jpeg,.png"
                    onChange={(e) => handleFileChange(doc.id, e)}
                    className="hidden"
                  />
                </label>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
