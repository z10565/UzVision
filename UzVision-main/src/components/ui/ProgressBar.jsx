// Animated progress bar component

export default function ProgressBar({
  value = 0,          // 0-100
  size = 'md',
  color = 'primary',
  showLabel = false,
  label,
  animated = true,
  className = '',
}) {
  const heights = { xs: 'h-1', sm: 'h-1.5', md: 'h-2', lg: 'h-3' };
  const colors = {
    primary: 'bg-primary-600',
    success: 'bg-emerald-500',
    warning: 'bg-amber-500',
    danger: 'bg-red-500',
  };

  const colorClass = value < 33 ? colors.danger : value < 66 ? colors.warning : colors.primary;

  return (
    <div className={className}>
      {(showLabel || label) && (
        <div className="flex items-center justify-between mb-1.5">
          {label && <span className="text-sm text-slate-600">{label}</span>}
          {showLabel && <span className="text-sm font-semibold text-slate-700">{value}%</span>}
        </div>
      )}
      <div className={`w-full bg-slate-200 rounded-full overflow-hidden ${heights[size]}`}>
        <div
          className={[
            'rounded-full transition-all duration-700 ease-out',
            colorClass,
            animated ? 'animate-[pulse_2s_ease-in-out_infinite]' : '',
            heights[size],
          ].join(' ')}
          style={{ width: `${Math.min(100, Math.max(0, value))}%` }}
        />
      </div>
    </div>
  );
}
