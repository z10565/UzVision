import { useState, useEffect } from 'react';
import { CheckCircle2, Send, FileText } from 'lucide-react';
import Input, { Select } from '../ui/Input';
import Button from '../ui/Button';
import AutofillBanner from './AutofillBanner';
import { autofillFields, getAutofillStats, getMissingFields } from '../../utils/fieldMapper';
import { FIELD_LABELS, FIELD_TYPES, FIELD_OPTIONS } from '../../data/fieldMappings';
import useToastStore from '../../store/toastStore';

/**
 * Dynamic form generator for government service applications.
 *
 * Features:
 * - Reads required_fields from service definition
 * - Auto-fills values from citizen profile via fieldMapper
 * - Highlights auto-filled fields (blue) and missing fields (amber)
 * - Shows coverage banner ("We auto-filled X% of this form")
 * - Validates on submit
 */
export default function DynamicForm({ service, profile, onSubmitSuccess }) {
  const { success, error } = useToastStore();

  // Run autofill algorithm
  const autofillResult = autofillFields(service.required_fields, profile);
  const stats = getAutofillStats(autofillResult);
  const missingFieldsList = getMissingFields(service.required_fields, profile);

  // Form state — initialize with autofilled values
  const [formValues, setFormValues] = useState(() => {
    const initial = {};
    Object.entries(autofillResult).forEach(([field, meta]) => {
      initial[field] = meta.value;
    });
    return initial;
  });

  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (field, value) => {
    setFormValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => { const next = { ...prev }; delete next[field]; return next; });
    }
  };

  const validate = () => {
    const newErrors = {};
    service.required_fields.forEach((field) => {
      const value = formValues[field];
      if (!value || String(value).trim() === '') {
        const label = FIELD_LABELS[field] || field.replace(/_/g, ' ');
        newErrors[field] = `${label} is required`;
      }
    });
    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate();

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      error('Please fill in all required fields before submitting.');
      return;
    }

    setSubmitting(true);
    // Simulate API call
    await new Promise((r) => setTimeout(r, 1500));
    setSubmitting(false);
    setSubmitted(true);
    success(`Application for "${service.name}" submitted successfully!`);
    onSubmitSuccess?.();
  };

  if (submitted) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-center animate-slide-up">
        <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mb-4">
          <CheckCircle2 size={32} className="text-emerald-600" />
        </div>
        <h3 className="text-xl font-bold text-slate-800 mb-2">Application Submitted!</h3>
        <p className="text-slate-500 max-w-sm">
          Your application for <span className="font-semibold text-slate-700">{service.name}</span> has been submitted. You'll receive a confirmation shortly.
        </p>
        <div className="mt-4 px-4 py-3 bg-slate-50 rounded-xl border border-slate-200 text-sm text-slate-600">
          Reference: <span className="font-mono font-medium">REF-{Date.now().toString().slice(-8)}</span>
        </div>
        <p className="text-xs text-slate-400 mt-3">
          Processing time: approximately {service.processing_days} business days
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6 animate-fade-in">
      {/* Autofill coverage banner */}
      <AutofillBanner stats={stats} missingFields={missingFieldsList} />

      {/* Form fields */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {service.required_fields.map((field) => {
          const meta = autofillResult[field];
          const label = FIELD_LABELS[field] || field.replace(/_/g, ' ');
          const type = FIELD_TYPES[field] || 'text';
          const options = FIELD_OPTIONS[field];
          const isAutofilled = meta?.autofilled && formValues[field] === meta.value;
          const isMissing = !meta?.autofilled && (!formValues[field] || formValues[field] === '');

          if (type === 'select' && options) {
            return (
              <Select
                key={field}
                label={label}
                required
                autofilled={isAutofilled}
                missing={isMissing}
                value={formValues[field] || ''}
                options={options}
                error={errors[field]}
                onChange={(e) => handleChange(field, e.target.value)}
              />
            );
          }

          return (
            <Input
              key={field}
              label={label}
              type={type}
              required
              autofilled={isAutofilled}
              missing={isMissing && !errors[field]}
              value={formValues[field] || ''}
              error={errors[field]}
              placeholder={isMissing ? 'Please enter…' : ''}
              hint={
                isAutofilled
                  ? `Auto-filled from your profile`
                  : undefined
              }
              onChange={(e) => handleChange(field, e.target.value)}
            />
          );
        })}
      </div>

      {/* Required documents reminder */}
      {service.documents?.length > 0 && (
        <div className="bg-slate-50 rounded-xl border border-slate-200 p-4">
          <div className="flex items-center gap-2 mb-2">
            <FileText size={15} className="text-slate-500" />
            <p className="text-sm font-medium text-slate-700">Documents to attach</p>
          </div>
          <ul className="space-y-1">
            {service.documents.map((doc) => (
              <li key={doc} className="flex items-center gap-2 text-xs text-slate-600">
                <span className="w-1 h-1 bg-slate-400 rounded-full shrink-0" />
                {doc}
              </li>
            ))}
          </ul>
          <p className="text-xs text-slate-400 mt-2">
            Upload documents after submission via the application portal.
          </p>
        </div>
      )}

      {/* Submit */}
      <div className="flex items-center justify-between pt-2 border-t border-slate-100">
        <p className="text-xs text-slate-400">
          Fields marked <span className="text-red-500">*</span> are required
        </p>
        <Button
          type="submit"
          variant="primary"
          size="lg"
          loading={submitting}
          leftIcon={Send}
        >
          Submit Application
        </Button>
      </div>
    </form>
  );
}
