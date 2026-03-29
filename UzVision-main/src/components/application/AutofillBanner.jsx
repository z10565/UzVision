import { Zap, AlertCircle, CheckCircle2, ChevronDown, ChevronUp } from 'lucide-react';
import { useState } from 'react';
import { FIELD_LABELS } from '../../data/fieldMappings';

/**
 * Banner shown at top of service application form.
 * Shows autofill coverage and lists missing fields.
 */
export default function AutofillBanner({ stats, missingFields }) {
  const [showMissing, setShowMissing] = useState(false);
  const { filled, total, percentage } = stats;

  const bannerColor =
    percentage >= 75
      ? 'bg-emerald-50 border-emerald-200'
      : percentage >= 40
      ? 'bg-blue-50 border-blue-200'
      : 'bg-amber-50 border-amber-200';

  const iconColor =
    percentage >= 75 ? 'text-emerald-600' : percentage >= 40 ? 'text-blue-600' : 'text-amber-600';

  const progressColor =
    percentage >= 75 ? 'bg-emerald-500' : percentage >= 40 ? 'bg-blue-500' : 'bg-amber-500';

  return (
    <div className={`rounded-xl border p-4 ${bannerColor}`}>
      <div className="flex items-start gap-3">
        <div className={`mt-0.5 ${iconColor}`}>
          <Zap size={18} />
        </div>
        <div className="flex-1">
          <div className="flex items-center justify-between flex-wrap gap-2">
            <div>
              <p className="text-sm font-semibold text-slate-800">
                We auto-filled {percentage}% of this form
              </p>
              <p className="text-xs text-slate-500 mt-0.5">
                {filled} of {total} fields pre-filled from your profile
              </p>
            </div>
            <div className="flex items-center gap-1.5">
              <CheckCircle2 size={14} className="text-emerald-500" />
              <span className="text-xs font-medium text-slate-700">{filled} auto-filled</span>
              {missingFields.length > 0 && (
                <>
                  <span className="text-slate-300 mx-1">·</span>
                  <AlertCircle size={14} className="text-amber-500" />
                  <span className="text-xs font-medium text-amber-700">{missingFields.length} need input</span>
                </>
              )}
            </div>
          </div>

          {/* Progress bar */}
          <div className="mt-3 w-full bg-white/60 rounded-full h-1.5 overflow-hidden">
            <div
              className={`h-full rounded-full transition-all duration-700 ${progressColor}`}
              style={{ width: `${percentage}%` }}
            />
          </div>

          {/* Missing fields collapsible */}
          {missingFields.length > 0 && (
            <div className="mt-3">
              <button
                onClick={() => setShowMissing((s) => !s)}
                className="flex items-center gap-1.5 text-xs font-medium text-amber-700 hover:text-amber-900 transition-colors"
              >
                {showMissing ? <ChevronUp size={13} /> : <ChevronDown size={13} />}
                {showMissing ? 'Hide' : 'Show'} fields you need to fill manually
              </button>

              {showMissing && (
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {missingFields.map((field) => (
                    <span
                      key={field}
                      className="px-2 py-0.5 bg-amber-100 text-amber-800 rounded-md text-xs border border-amber-200"
                    >
                      {FIELD_LABELS[field] || field.replace(/_/g, ' ')}
                    </span>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
