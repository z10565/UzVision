import { Link } from 'react-router-dom';
import {
  Home, GraduationCap, Banknote, Heart, Stethoscope,
  Briefcase, Car, Scale, Clock, ArrowRight, CheckCircle2, XCircle,
} from 'lucide-react';
import Badge from '../ui/Badge';
import { truncate } from '../../utils/formatters';

const CATEGORY_ICONS = {
  housing: { icon: Home, color: 'text-blue-600', bg: 'bg-blue-50' },
  education: { icon: GraduationCap, color: 'text-emerald-600', bg: 'bg-emerald-50' },
  finance: { icon: Banknote, color: 'text-amber-600', bg: 'bg-amber-50' },
  social: { icon: Heart, color: 'text-pink-600', bg: 'bg-pink-50' },
  health: { icon: Stethoscope, color: 'text-red-600', bg: 'bg-red-50' },
  business: { icon: Briefcase, color: 'text-slate-600', bg: 'bg-slate-100' },
  transport: { icon: Car, color: 'text-orange-600', bg: 'bg-orange-50' },
  legal: { icon: Scale, color: 'text-indigo-600', bg: 'bg-indigo-50' },
};

const CATEGORY_LABELS = {
  housing: 'Housing',
  education: 'Education',
  finance: 'Finance',
  social: 'Social Support',
  health: 'Healthcare',
  business: 'Business',
  transport: 'Transport',
  legal: 'Legal & ID',
};

export default function ServiceCard({ service, eligible }) {
  const catConfig = CATEGORY_ICONS[service.category] || CATEGORY_ICONS.business;
  const CatIcon = catConfig.icon;

  return (
    <div className="bg-white rounded-xl border border-slate-200 shadow-card hover:shadow-card-hover hover:border-slate-300 transition-all duration-200 flex flex-col animate-fade-in">
      <div className="p-5 flex-1">
        <div className="flex items-start justify-between gap-3 mb-3">
          <div className={`w-10 h-10 ${catConfig.bg} rounded-xl flex items-center justify-center shrink-0`}>
            <CatIcon size={18} className={catConfig.color} />
          </div>

          {/* Eligibility badge */}
          {eligible === true && (
            <Badge variant="success" dot className="shrink-0">
              Eligible
            </Badge>
          )}
          {eligible === false && (
            <Badge variant="default" className="shrink-0 text-slate-400">
              Check eligibility
            </Badge>
          )}
        </div>

        <h3 className="font-semibold text-slate-800 text-sm leading-snug mb-1.5">
          {service.name}
        </h3>
        <p className="text-xs text-slate-500 leading-relaxed">
          {truncate(service.description, 90)}
        </p>

        <div className="mt-3 flex items-center gap-3">
          <Badge variant="default" className="text-slate-500">
            {CATEGORY_LABELS[service.category]}
          </Badge>
          <div className="flex items-center gap-1 text-xs text-slate-400">
            <Clock size={11} />
            <span>{service.processing_days}d</span>
          </div>
        </div>

        {/* Required docs hint */}
        {service.documents && (
          <div className="mt-3 pt-3 border-t border-slate-100">
            <p className="text-[11px] text-slate-400 font-medium mb-1">Documents needed:</p>
            <div className="flex flex-wrap gap-1">
              {service.documents.slice(0, 2).map((doc) => (
                <span key={doc} className="text-[11px] bg-slate-50 text-slate-500 px-2 py-0.5 rounded-md border border-slate-100">
                  {doc}
                </span>
              ))}
              {service.documents.length > 2 && (
                <span className="text-[11px] text-slate-400">+{service.documents.length - 2} more</span>
              )}
            </div>
          </div>
        )}
      </div>

      <div className="px-5 pb-4">
        <Link
          to={`/services/${service.slug}`}
          className="flex items-center justify-center gap-2 w-full py-2 rounded-lg text-sm font-medium text-primary-600 border border-primary-200 hover:bg-primary-50 hover:border-primary-300 transition-all duration-150"
        >
          Apply Now
          <ArrowRight size={13} />
        </Link>
      </div>
    </div>
  );
}
