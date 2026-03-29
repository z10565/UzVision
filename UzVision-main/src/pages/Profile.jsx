import { useState, useEffect } from 'react';
import { User, MapPin, Users, Banknote, Shield, Camera } from 'lucide-react';
import AppLayout from '../layouts/AppLayout';
import ProfileSection from '../components/profile/ProfileSection';
import ProgressBar from '../components/ui/ProgressBar';
import { SkeletonProfileSection } from '../components/ui/Skeleton';
import useProfileStore from '../store/profileStore';
import { calcProfileCompletion, getInitials } from '../utils/formatters';

// Section definitions — title, icon, and which fields to show/edit
const PROFILE_SECTIONS = [
  {
    key: 'personal',
    title: 'Personal Information',
    icon: User,
    iconColor: 'text-primary-600',
    iconBg: 'bg-primary-50',
    fields: ['full_name', 'id_number', 'date_of_birth', 'gender', 'nationality', 'phone', 'email'],
  },
  {
    key: 'address',
    title: 'Address',
    icon: MapPin,
    iconColor: 'text-emerald-600',
    iconBg: 'bg-emerald-50',
    fields: ['residential_address', 'city', 'region', 'postal_code'],
  },
  {
    key: 'family',
    title: 'Family',
    icon: Users,
    iconColor: 'text-pink-600',
    iconBg: 'bg-pink-50',
    fields: ['marital_status', 'family_members', 'number_of_children', 'spouse_name'],
  },
  {
    key: 'income',
    title: 'Income & Employment',
    icon: Banknote,
    iconColor: 'text-amber-600',
    iconBg: 'bg-amber-50',
    fields: ['monthly_income', 'annual_income', 'employment_status', 'employer', 'occupation', 'bank_account'],
  },
];

export default function Profile() {
  const { profile, completeness } = useProfileStore();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 500);
    return () => clearTimeout(t);
  }, []);

  const { percentage, completedFields, totalFields } = calcProfileCompletion(completeness);
  const initials = getInitials(profile?.full_name || 'Citizen');

  return (
    <AppLayout>
      {/* ─── Header ─── */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-slate-800">My Profile</h1>
        <p className="text-slate-500 text-sm mt-0.5">
          Keep your data up-to-date for faster service applications.
        </p>
      </div>

      {/* ─── Profile hero card ─── */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-card px-6 py-5 mb-6 flex items-center gap-5">
        {/* Avatar */}
        <div className="relative shrink-0">
          <div className="w-16 h-16 bg-primary-600 rounded-2xl flex items-center justify-center text-white text-xl font-bold">
            {initials}
          </div>
          <button className="absolute -bottom-1 -right-1 w-6 h-6 bg-white border border-slate-200 rounded-full flex items-center justify-center hover:bg-slate-50 transition-colors shadow-sm">
            <Camera size={11} className="text-slate-500" />
          </button>
        </div>

        <div className="flex-1 min-w-0">
          <h2 className="text-lg font-bold text-slate-800">{profile?.full_name || '—'}</h2>
          <p className="text-sm text-slate-500">{profile?.email} · {profile?.id_number}</p>

          {/* Completeness bar */}
          <div className="mt-3 max-w-sm">
            <ProgressBar
              value={percentage}
              size="sm"
              animated={false}
              label={`Profile ${percentage}% complete`}
              showLabel
            />
            <p className="text-xs text-slate-400 mt-1">
              {completedFields}/{totalFields} fields filled
              {percentage < 100 && ' — complete your profile to unlock better autofill'}
            </p>
          </div>
        </div>

        {/* Verification badge */}
        <div className="hidden sm:flex flex-col items-center gap-1 shrink-0">
          <div className="w-10 h-10 bg-emerald-50 rounded-xl flex items-center justify-center">
            <Shield size={18} className="text-emerald-600" />
          </div>
          <span className="text-xs text-emerald-600 font-medium">Verified</span>
        </div>
      </div>

      {/* ─── Sections ─── */}
      {loading ? (
        <div className="space-y-4">
          {[...Array(4)].map((_, i) => (
            <SkeletonProfileSection key={i} />
          ))}
        </div>
      ) : (
        <div className="space-y-4">
          {PROFILE_SECTIONS.map((section) => (
            <ProfileSection key={section.key} {...section} />
          ))}
        </div>
      )}

      {/* ─── Data usage notice ─── */}
      <div className="mt-6 p-4 bg-blue-50 rounded-xl border border-blue-100 flex gap-3">
        <Shield size={16} className="text-blue-500 mt-0.5 shrink-0" />
        <div>
          <p className="text-sm font-medium text-blue-800">Your data is protected</p>
          <p className="text-xs text-blue-600 mt-0.5">
            Profile data is encrypted and only shared with government services you explicitly apply for. You control what is auto-filled.
          </p>
        </div>
      </div>
    </AppLayout>
  );
}
