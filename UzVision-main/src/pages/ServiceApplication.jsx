import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import {
  ArrowLeft, Clock, FileText, CheckCircle2,
  Home, GraduationCap, Banknote, Heart, Stethoscope,
  Briefcase, Car, Scale,
} from 'lucide-react';
import AppLayout from '../layouts/AppLayout';
import DynamicForm from '../components/application/DynamicForm';
import Badge from '../components/ui/Badge';
import { Skeleton } from '../components/ui/Skeleton';
import { mockServices, getEligibleServices } from '../data/mockServices';
import useProfileStore from '../store/profileStore';

const CATEGORY_ICONS = {
  housing: { icon: Home, color: 'text-blue-600', bg: 'bg-blue-50', label: 'Housing' },
  education: { icon: GraduationCap, color: 'text-emerald-600', bg: 'bg-emerald-50', label: 'Education' },
  finance: { icon: Banknote, color: 'text-amber-600', bg: 'bg-amber-50', label: 'Finance' },
  social: { icon: Heart, color: 'text-pink-600', bg: 'bg-pink-50', label: 'Social Support' },
  health: { icon: Stethoscope, color: 'text-red-600', bg: 'bg-red-50', label: 'Healthcare' },
  business: { icon: Briefcase, color: 'text-slate-600', bg: 'bg-slate-100', label: 'Business' },
  transport: { icon: Car, color: 'text-orange-600', bg: 'bg-orange-50', label: 'Transport' },
  legal: { icon: Scale, color: 'text-indigo-600', bg: 'bg-indigo-50', label: 'Legal & ID' },
};

export default function ServiceApplication() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const { profile } = useProfileStore();
  const [loading, setLoading] = useState(true);
  const [submitted, setSubmitted] = useState(false);

  // Find the service by slug
  const service = mockServices.find((s) => s.slug === slug);

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 500);
    return () => clearTimeout(t);
  }, []);

  // 404 guard
  if (!loading && !service) {
    return (
      <AppLayout>
        <div className="flex flex-col items-center justify-center py-24 text-center">
          <div className="text-5xl mb-4">🔍</div>
          <h2 className="text-xl font-bold text-slate-800 mb-2">Service not found</h2>
          <p className="text-slate-500 mb-6">The service you're looking for doesn't exist or has been moved.</p>
          <Link to="/services" className="text-primary-600 hover:text-primary-800 font-medium">
            ← Back to all services
          </Link>
        </div>
      </AppLayout>
    );
  }

  const eligibleServices = getEligibleServices(profile);
  const isEligible = eligibleServices.some((s) => s.slug === slug);
  const catConfig = service ? (CATEGORY_ICONS[service.category] || CATEGORY_ICONS.business) : null;
  const CatIcon = catConfig?.icon;

  return (
    <AppLayout>
      {/* ─── Back button ─── */}
      <button
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 text-sm text-slate-500 hover:text-slate-800 mb-6 transition-colors group"
      >
        <ArrowLeft size={15} className="group-hover:-translate-x-0.5 transition-transform" />
        Back to services
      </button>

      {loading ? (
        <div className="space-y-4">
          <Skeleton className="h-8 w-64" />
          <Skeleton className="h-4 w-96" />
          <div className="bg-white rounded-xl border border-slate-200 p-6 mt-4">
            <Skeleton className="h-6 w-48 mb-6" />
            <div className="grid grid-cols-2 gap-4">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="space-y-2">
                  <Skeleton className="h-3 w-24" />
                  <Skeleton className="h-10 w-full rounded-lg" />
                </div>
              ))}
            </div>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* ─── Left: Form ─── */}
          <div className="lg:col-span-2 space-y-4">
            {/* Service header */}
            <div className="bg-white rounded-xl border border-slate-200 shadow-card px-6 py-5">
              <div className="flex items-start gap-4">
                <div className={`w-12 h-12 ${catConfig.bg} rounded-xl flex items-center justify-center shrink-0`}>
                  <CatIcon size={22} className={catConfig.color} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start gap-2 flex-wrap">
                    <h1 className="text-xl font-bold text-slate-800">{service.name}</h1>
                    {isEligible && (
                      <Badge variant="success" dot className="mt-0.5 shrink-0">
                        You're eligible
                      </Badge>
                    )}
                  </div>
                  <p className="text-sm text-slate-500 mt-1 leading-relaxed">
                    {service.description}
                  </p>
                  <div className="flex items-center gap-4 mt-3">
                    <div className="flex items-center gap-1.5 text-xs text-slate-500">
                      <Clock size={13} />
                      <span>~{service.processing_days} business days</span>
                    </div>
                    <Badge variant="default">{catConfig.label}</Badge>
                  </div>
                </div>
              </div>
            </div>

            {/* Application form */}
            <div className="bg-white rounded-xl border border-slate-200 shadow-card px-6 py-5">
              <h2 className="text-base font-semibold text-slate-800 mb-4">Application Form</h2>
              <DynamicForm
                service={service}
                profile={profile}
                onSubmitSuccess={() => setSubmitted(true)}
              />
            </div>
          </div>

          {/* ─── Right: Service info ─── */}
          <div className="space-y-4">
            {/* Eligibility */}
            <div className="bg-white rounded-xl border border-slate-200 shadow-card px-5 py-4">
              <h3 className="font-semibold text-slate-800 text-sm mb-3">Eligibility Check</h3>
              {isEligible ? (
                <div className="flex items-start gap-2 p-3 bg-emerald-50 rounded-lg border border-emerald-200">
                  <CheckCircle2 size={15} className="text-emerald-500 mt-0.5 shrink-0" />
                  <div>
                    <p className="text-sm font-medium text-emerald-800">You appear eligible</p>
                    <p className="text-xs text-emerald-600 mt-0.5">
                      Based on your profile data, you meet the criteria for this service.
                    </p>
                  </div>
                </div>
              ) : Object.keys(service.eligibility_criteria).length === 0 ? (
                <div className="flex items-start gap-2 p-3 bg-blue-50 rounded-lg border border-blue-200">
                  <CheckCircle2 size={15} className="text-blue-500 mt-0.5 shrink-0" />
                  <div>
                    <p className="text-sm font-medium text-blue-800">Open to all citizens</p>
                    <p className="text-xs text-blue-600 mt-0.5">This service has no specific eligibility restrictions.</p>
                  </div>
                </div>
              ) : (
                <div className="space-y-2">
                  <p className="text-xs text-slate-500 mb-2">Eligibility criteria:</p>
                  {Object.entries(service.eligibility_criteria).map(([field, rule]) => (
                    <div key={field} className="flex items-center gap-2 text-xs text-slate-600">
                      <span className="w-1.5 h-1.5 bg-slate-400 rounded-full shrink-0" />
                      {field.replace(/_/g, ' ')}:{' '}
                      {rule.min !== undefined && `min ${rule.min}`}
                      {rule.max !== undefined && `max ${rule.max}`}
                      {rule.equals !== undefined && `= ${String(rule.equals)}`}
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Documents needed */}
            <div className="bg-white rounded-xl border border-slate-200 shadow-card px-5 py-4">
              <h3 className="font-semibold text-slate-800 text-sm mb-3 flex items-center gap-2">
                <FileText size={15} className="text-slate-500" />
                Required Documents
              </h3>
              <ul className="space-y-2">
                {service.documents.map((doc, i) => (
                  <li key={doc} className="flex items-center gap-2 text-sm text-slate-600">
                    <span className="w-5 h-5 bg-slate-100 rounded-full flex items-center justify-center text-xs font-medium text-slate-500 shrink-0">
                      {i + 1}
                    </span>
                    {doc}
                  </li>
                ))}
              </ul>
            </div>

            {/* Processing info */}
            <div className="bg-slate-50 rounded-xl border border-slate-200 px-5 py-4">
              <h3 className="font-semibold text-slate-700 text-sm mb-2">Processing Information</h3>
              <div className="space-y-1.5 text-xs text-slate-500">
                <div className="flex justify-between">
                  <span>Processing time</span>
                  <span className="font-medium text-slate-700">{service.processing_days} business days</span>
                </div>
                <div className="flex justify-between">
                  <span>Application fee</span>
                  <span className="font-medium text-emerald-600">Free</span>
                </div>
                <div className="flex justify-between">
                  <span>Submission method</span>
                  <span className="font-medium text-slate-700">Online</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </AppLayout>
  );
}
