import { useState, useEffect } from 'react';
import { Sparkles } from 'lucide-react';
import AppLayout from '../layouts/AppLayout';
import StatsBar from '../components/dashboard/StatsBar';
import ProfileCompleteness from '../components/dashboard/ProfileCompleteness';
import QuickActions from '../components/dashboard/QuickActions';
import RecentApplications from '../components/dashboard/RecentApplications';
import AISuggestionsPreview from '../components/dashboard/AISuggestionsPreview';
import { SkeletonCard } from '../components/ui/Skeleton';
import useAuthStore from '../store/authStore';
import useProfileStore from '../store/profileStore';
import { getInitials } from '../utils/formatters';

export default function Dashboard() {
  const { user } = useAuthStore();
  const { profile, completeness } = useProfileStore();
  const [loading, setLoading] = useState(true);

  // Simulate data loading
  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 600);
    return () => clearTimeout(t);
  }, []);

  const firstName = profile?.first_name || user?.email?.split('@')[0] || 'Citizen';
  const hour = new Date().getHours();
  const greeting = hour < 12 ? 'Good morning' : hour < 18 ? 'Good afternoon' : 'Good evening';

  return (
    <AppLayout>
      {/* ─── Page header ─── */}
      <div className="flex items-start justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">
            {greeting}, {firstName} 👋
          </h1>
          <p className="text-slate-500 text-sm mt-0.5">
            Here's an overview of your citizen services dashboard.
          </p>
        </div>

        {/* Avatar */}
        <div className="hidden sm:flex w-11 h-11 bg-primary-600 rounded-full items-center justify-center text-white font-bold text-sm shrink-0">
          {getInitials(profile?.full_name || firstName)}
        </div>
      </div>

      {/* ─── Stats ─── */}
      {loading ? (
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="bg-white rounded-xl border border-slate-200 shadow-card h-20 animate-pulse" />
          ))}
        </div>
      ) : (
        <div className="mb-6">
          <StatsBar />
        </div>
      )}

      {/* ─── Main grid ─── */}
      {loading ? (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <SkeletonCard />
            <SkeletonCard />
          </div>
          <div className="space-y-6">
            <SkeletonCard />
            <SkeletonCard />
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left column */}
          <div className="lg:col-span-2 space-y-6">
            <QuickActions />
            <RecentApplications />
          </div>

          {/* Right column */}
          <div className="space-y-6">
            <ProfileCompleteness completeness={completeness} />
            <AISuggestionsPreview />
          </div>
        </div>
      )}
    </AppLayout>
  );
}
