import { forwardRef } from 'react';

const Input = forwardRef(
  (
    {
      label,
      error,
      hint,
      leftAddon,
      rightAddon,
      required,
      className = '',
      containerClassName = '',
      autofilled = false,
      missing = false,
      ...props
    },
    ref
  ) => {
    const borderClass = error
      ? 'border-red-400 focus:ring-red-400 bg-red-50'
      : autofilled
      ? 'border-blue-300 focus:ring-blue-400 bg-blue-50'
      : missing
      ? 'border-amber-300 focus:ring-amber-400 bg-amber-50'
      : 'border-slate-200 focus:ring-primary-500 bg-white';

    return (
      <div className={`flex flex-col gap-1 ${containerClassName}`}>
        {label && (
          <label className="text-sm font-medium text-slate-700 flex items-center gap-1">
            {label}
            {required && <span className="text-red-500">*</span>}
            {autofilled && (
              <span className="text-[10px] font-medium bg-blue-100 text-blue-700 px-1.5 py-0.5 rounded-full ml-1">
                Auto-filled
              </span>
            )}
            {missing && (
              <span className="text-[10px] font-medium bg-amber-100 text-amber-700 px-1.5 py-0.5 rounded-full ml-1">
                Needs input
              </span>
            )}
          </label>
        )}

        <div className="relative flex items-center">
          {leftAddon && (
            <div className="absolute left-3 text-slate-400 pointer-events-none">
              {leftAddon}
            </div>
          )}
          <input
            ref={ref}
            className={[
              'w-full px-3 py-2 text-sm rounded-lg border transition-all duration-150',
              'focus:outline-none focus:ring-2 focus:ring-offset-0',
              'placeholder:text-slate-400',
              leftAddon ? 'pl-9' : '',
              rightAddon ? 'pr-9' : '',
              borderClass,
              className,
            ]
              .filter(Boolean)
              .join(' ')}
            {...props}
          />
          {rightAddon && (
            <div className="absolute right-3 text-slate-400">
              {rightAddon}
            </div>
          )}
        </div>

        {error && <p className="text-xs text-red-500">{error}</p>}
        {hint && !error && <p className="text-xs text-slate-500">{hint}</p>}
      </div>
    );
  }
);

Input.displayName = 'Input';
export default Input;


// Select input variant
export const Select = forwardRef(
  ({ label, error, hint, required, options = [], containerClassName = '', autofilled = false, missing = false, className = '', ...props }, ref) => {
    const borderClass = error
      ? 'border-red-400 focus:ring-red-400 bg-red-50'
      : autofilled
      ? 'border-blue-300 focus:ring-blue-400 bg-blue-50'
      : missing
      ? 'border-amber-300 focus:ring-amber-400 bg-amber-50'
      : 'border-slate-200 focus:ring-primary-500 bg-white';

    return (
      <div className={`flex flex-col gap-1 ${containerClassName}`}>
        {label && (
          <label className="text-sm font-medium text-slate-700 flex items-center gap-1">
            {label}
            {required && <span className="text-red-500">*</span>}
            {autofilled && (
              <span className="text-[10px] font-medium bg-blue-100 text-blue-700 px-1.5 py-0.5 rounded-full ml-1">
                Auto-filled
              </span>
            )}
          </label>
        )}
        <select
          ref={ref}
          className={[
            'w-full px-3 py-2 text-sm rounded-lg border transition-all duration-150',
            'focus:outline-none focus:ring-2 focus:ring-offset-0',
            borderClass,
            className,
          ]
            .filter(Boolean)
            .join(' ')}
          {...props}
        >
          <option value="">Select an option…</option>
          {options.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
        {error && <p className="text-xs text-red-500">{error}</p>}
        {hint && !error && <p className="text-xs text-slate-500">{hint}</p>}
      </div>
    );
  }
);

Select.displayName = 'Select';
