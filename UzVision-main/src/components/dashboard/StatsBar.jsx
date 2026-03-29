import { CheckCircle2, Clock, AlertCircle, FileText } from 'lucide-react';

const STATS = [
  { label: 'Applications', value: '3', icon: FileText, color: 'text-blue-600', bg: 'bg-blue-50' },
  { label: 'Approved', value: '1', icon: CheckCircle2, color: 'text-emerald-600', bg: 'bg-emerald-50' },
  { label: 'Pending', value: '2', icon: Clock, color: 'text-amber-600', bg: 'bg-amber-50' },
  { label: 'Eligible Services', value: '8', icon: AlertCircle, color: 'text-purple-600', bg: 'bg-purple-50' },
];

export default function StatsBar() {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
      {STATS.map((stat) => (
        <div
          key={stat.label}
          className="bg-white rounded-xl border border-slate-200 shadow-card px-4 py-4 flex items-center gap-3"
        >
          <div className={`w-10 h-10 ${stat.bg} rounded-lg flex items-center justify-center shrink-0`}>
            <stat.icon size={18} className={stat.color} />
          </div>
          <div>
            <div className="text-2xl font-bold text-slate-800">{stat.value}</div>
            <div className="text-xs text-slate-500">{stat.label}</div>
          </div>
        </div>
      ))}
    </div>
  );
}
