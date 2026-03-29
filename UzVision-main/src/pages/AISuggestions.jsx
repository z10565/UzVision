import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Sparkles, CheckCircle2, XCircle, ArrowRight, Info,
  TrendingUp, Users, Home, Heart,
} from 'lucide-react';
import AppLayout from '../layouts/AppLayout';
import Badge from '../components/ui/Badge';
import { SkeletonCard } from '../components/ui/Skeleton';
import { mockServices, getEligibleServices } from '../data/mockServices';
import useProfileStore from '../store/profileStore';
import { FIELD_LABELS } from '../data/fieldMappings';

// Services where the user is close to eligible (1 criterion away)
function getAlmostEligible(profile) {
  const eligible = new Set(getEligibleServices(profile).map((s) => s.id));
  return mockServices
    .filter((s) => !eligible.has(s.id) && Object.keys(s.eligibility_criteria).length > 0)
    .filter((s) => {
      const criteria = s.eligibility_criteria;
      const failedCount = Object.entries(criteria).filter(([field, rule]) => {
        const value = profile[field];
        if (value === undefined || value === null) return true;
        if (rule.min !== undefined && value < rule.min) return true;
        if (rule.max !== undefined && value > rule.max) return true;
        if (rule.equals !== undefined && value !== rule.equals) return true;
        return false;
      }).length;
      return failedCount === 1; // exactly one failing criterion
    })
    .slice(0, 4);
}

function getFailReasons(service, profile) {
  const reasons = [];
  Object.entries(service.eligibility_criteria).forEach(([field, rule]) => {
    const value = profile[field];
    const label = FIELD_LABELS[field] || field.replace(/_/g, ' ');
    if (value === undefined || value === null) {
      reasons.push(`${label} not set in your profile`);
    } else if (rule.min !== undefined && value < rule.min) {
      reasons.push(`${label} must be at least ${rule.min} (yours: ${value})`);
    } else if (rule.max !== undefined && value > rule.max) {
      reasons.push(`${label} must be at most ${rule.max.toLocaleString()}`);
    } else if (rule.equals !== undefined && value !== rule.equals) {
      reasons.push(`${label} must be ${String(rule.equals)}`);
    }
  });
  return reasons;
}

const CATEGORY_COLORS = {
  housing: 'bg-blue-100 text-blue-700',
  education: 'bg-emerald-100 text-emerald-700',
  finance: 'bg-amber-100 text-amber-700',
  social: 'bg-pink-100 text-pink-700',
  health: 'bg-red-100 text-red-700',
  business: 'bg-slate-100 text-slate-700',
  transport: 'bg-orange-100 text-orange-700',
  legal: 'bg-indigo-100 text-indigo-700',
};

export default function AISuggestions() {
  const { profile } = useProfileStore();
  const [loading, setLoading] = useState(true);
  const [expandedId, setExpandedId] = useState(null);

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 800);
    return () => clearTimeout(t);
  }, []);

  const eligibleServices = getEligibleServices(profile);
  const almostEligible = getAlmostEligible(profile);

  const insightStats = [
    { label: 'Services you qualify for', value: eligibleServices.length, icon: CheckCircle2, color: 'text-emerald-600', bg: 'bg-emerald-50' },
    { label: 'Almost eligible', value: almostEligible.length, icon: TrendingUp, color: 'text-amber-600', bg: 'bg-amber-50' },
    { label: 'Profile strength', value: '88%', icon: Users, color: 'text-blue-600', bg: 'bg-blue-50' },
    { label: 'Est. monthly benefits', value: '1.2M UZS', icon: Heart, color: 'text-pink-600', bg: 'bg-pink-50' },
  ];

  return (
    <AppLayout>
      {/* ─── Header ─── */}
      <div className="mb-6">
        <div className="flex items-center gap-3 mb-1">
          <div className="w-9 h-9 bg-purple-100 rounded-xl flex items-center justify-center">
            <Sparkles size={18} className="text-purple-600" />
          </div>
          <h1 className="text-2xl font-bold text-slate-800">AI Eligibility Suggestions</h1>
        </div>
        <p className="text-slate-500 text-sm">
          Smart analysis of your profile to identify government services and benefits you qualify for.
        </p>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {[...Array(4)].map((_, i) => <SkeletonCard key={i} />)}
        </div>
      ) : (
        <div className="space-y-8">
          {/* ─── Insight stats ─── */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {insightStats.map((stat) => (
              <div key={stat.label} className="bg-white rounded-xl border border-slate-200 shadow-card px-4 py-4 flex items-center gap-3">
                <div className={`w-10 h-10 ${stat.bg} rounded-lg flex items-center justify-center shrink-0`}>
                  <stat.icon size={18} className={stat.color} />
                </div>
                <div>
                  <div className="text-xl font-bold text-slate-800">{stat.value}</div>
                  <div className="text-xs text-slate-500 leading-snug">{stat.label}</div>
                </div>
              </div>
            ))}
          </div>

          {/* ─── Eligible services ─── */}
          <section>
            <div className="flex items-center gap-2 mb-4">
              <CheckCircle2 size={18} className="text-emerald-500" />
              <h2 className="text-lg font-semibold text-slate-800">
                You are eligible for
                <span className="ml-2 px-2 py-0.5 bg-emerald-100 text-emerald-700 rounded-full text-sm font-medium">
                  {eligibleServices.length}
                </span>
              </h2>
            </div>

            {eligibleServices.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {eligibleServices.map((service) => (
                  <div
                    key={service.id}
                    className="bg-white rounded-xl border border-emerald-200 shadow-card p-5 hover:shadow-card-hover transition-shadow"
                  >
                    <div className="flex items-start justify-between gap-2 mb-3">
                      <div>
                        <Badge variant="success" dot className="mb-2">Eligible</Badge>
                        <h3 className="font-semibold text-slate-800 text-sm leading-snug">
                          {service.name}
                        </h3>
                      </div>
                      <span className={`text-[11px] font-medium px-2 py-0.5 rounded-full shrink-0 ${CATEGORY_COLORS[service.category] || 'bg-slate-100 text-slate-600'}`}>
                        {service.category}
                      </span>
                    </div>
                    <p className="text-xs text-slate-500 mb-4 leading-relaxed">
                      {service.description.slice(0, 80)}…
                    </p>
                    <Link
                      to={`/services/${service.slug}`}
                      className="flex items-center gap-1.5 text-xs font-semibold text-primary-600 hover:text-primary-800 transition-colors"
                    >
                      Apply now <ArrowRight size={12} />
                    </Link>
                  </div>
                ))}
              </div>
            ) : (
              <div className="bg-white rounded-xl border border-slate-200 p-8 text-center text-slate-500 text-sm">
                Complete your profile to see personalized eligibility results.
              </div>
            )}
          </section>

          {/* ─── Almost eligible ─── */}
          {almostEligible.length > 0 && (
            <section>
              <div className="flex items-center gap-2 mb-4">
                <TrendingUp size={18} className="text-amber-500" />
                <h2 className="text-lg font-semibold text-slate-800">
                  Almost eligible for
                  <span className="ml-2 px-2 py-0.5 bg-amber-100 text-amber-700 rounded-full text-sm font-medium">
                    {almostEligible.length}
                  </span>
                </h2>
              </div>
              <p className="text-sm text-slate-500 mb-4">
                You miss just one criterion for these services. Update your profile or circumstances to qualify.
              </p>

              <div className="space-y-3">
                {almostEligible.map((service) => {
                  const failReasons = getFailReasons(service, profile);
                  const isExpanded = expandedId === service.id;

                  return (
                    <div
                      key={service.id}
                      className="bg-white rounded-xl border border-amber-200 shadow-card overflow-hidden"
                    >
                      <div
                        className="px-5 py-4 flex items-center justify-between cursor-pointer hover:bg-amber-50/50 transition-colors"
                        onClick={() => setExpandedId(isExpanded ? null : service.id)}
                      >
                        <div className="flex items-center gap-3">
                          <Badge variant="warning" dot>Almost eligible</Badge>
                          <span className="font-medium text-slate-800 text-sm">{service.name}</span>
                        </div>
                        <ArrowRight
                          size={15}
                          className={`text-slate-400 transition-transform ${isExpanded ? 'rotate-90' : ''}`}
                        />
                      </div>

                      {isExpanded && (
                        <div className="px-5 pb-4 border-t border-amber-100 pt-3">
                          <div className="flex items-start gap-2 mb-3">
                            <Info size={14} className="text-amber-500 mt-0.5 shrink-0" />
                            <p className="text-xs text-amber-700 font-medium">Why you don't qualify yet:</p>
                          </div>
                          <ul className="space-y-1.5 mb-4">
                            {failReasons.map((reason, i) => (
                              <li key={i} className="flex items-center gap-2 text-xs text-slate-600">
                                <XCircle size={12} className="text-amber-500 shrink-0" />
                                {reason}
                              </li>
                            ))}
                          </ul>
                          <div className="flex items-center gap-3">
                            <Link to="/profile">
                              <button className="text-xs font-medium text-primary-600 hover:text-primary-800 px-3 py-1.5 border border-primary-200 rounded-lg hover:bg-primary-50 transition-colors">
                                Update Profile
                              </button>
                            </Link>
                            <Link to={`/services/${service.slug}`}>
                              <button className="text-xs font-medium text-slate-600 hover:text-slate-800 px-3 py-1.5 border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors">
                                View Service
                              </button>
                            </Link>
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </section>
          )}

          {/* ─── Tip ─── */}
          <div className="bg-purple-50 border border-purple-200 rounded-xl p-5 flex gap-3">
            <Sparkles size={18} className="text-purple-500 shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-semibold text-purple-800 mb-1">How AI suggestions work</p>
              <p className="text-xs text-purple-600 leading-relaxed">
                Our AI analyzes your saved profile data — income, family size, employment status, and more — against the eligibility criteria of 800+ government services. The more complete your profile, the more accurate and personalized your suggestions become.
              </p>
              <Link to="/profile" className="inline-flex items-center gap-1 mt-2 text-xs font-semibold text-purple-700 hover:text-purple-900">
                Complete your profile <ArrowRight size={11} />
              </Link>
            </div>
          </div>
        </div>
      )}
    </AppLayout>
  );
}
