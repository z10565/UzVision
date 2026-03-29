import { useState, useEffect, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import AppLayout from '../layouts/AppLayout';
import ServiceCard from '../components/services/ServiceCard';
import ServiceFilter from '../components/services/ServiceFilter';
import { SkeletonCard } from '../components/ui/Skeleton';
import { mockServices, getEligibleServices } from '../data/mockServices';
import useProfileStore from '../store/profileStore';

export default function Services() {
  const [searchParams] = useSearchParams();
  const { profile } = useProfileStore();
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState(searchParams.get('category') || 'all');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 700);
    return () => clearTimeout(t);
  }, []);

  // Compute eligibility for all services once
  const eligibleIds = useMemo(() => {
    return new Set(getEligibleServices(profile).map((s) => s.id));
  }, [profile]);

  // Filter services by category and search
  const filteredServices = useMemo(() => {
    let services = mockServices;

    if (activeCategory !== 'all') {
      services = services.filter((s) => s.category === activeCategory);
    }

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      services = services.filter(
        (s) =>
          s.name.toLowerCase().includes(q) ||
          s.description.toLowerCase().includes(q) ||
          s.category.toLowerCase().includes(q)
      );
    }

    // Sort: eligible first, then popular, then rest
    return [...services].sort((a, b) => {
      if (eligibleIds.has(a.id) && !eligibleIds.has(b.id)) return -1;
      if (!eligibleIds.has(a.id) && eligibleIds.has(b.id)) return 1;
      if (a.popular && !b.popular) return -1;
      if (!a.popular && b.popular) return 1;
      return 0;
    });
  }, [activeCategory, searchQuery, eligibleIds]);

  return (
    <AppLayout>
      {/* ─── Header ─── */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-slate-800">Government Services</h1>
        <p className="text-slate-500 text-sm mt-0.5">
          Browse and apply for 800+ government services. Eligible services are shown first.
        </p>
      </div>

      {/* ─── Filter bar ─── */}
      <div className="mb-6">
        <ServiceFilter
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          totalCount={filteredServices.length}
        />
      </div>

      {/* ─── Services grid ─── */}
      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {[...Array(6)].map((_, i) => (
            <SkeletonCard key={i} />
          ))}
        </div>
      ) : filteredServices.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredServices.map((service) => (
            <ServiceCard
              key={service.id}
              service={service}
              eligible={eligibleIds.has(service.id)}
            />
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center py-20 text-center">
          <div className="w-16 h-16 bg-slate-100 rounded-2xl flex items-center justify-center mb-4">
            <span className="text-2xl">🔍</span>
          </div>
          <h3 className="text-lg font-semibold text-slate-700 mb-2">No services found</h3>
          <p className="text-slate-500 text-sm max-w-xs">
            Try adjusting your search or selecting a different category.
          </p>
          <button
            onClick={() => { setSearchQuery(''); setActiveCategory('all'); }}
            className="mt-4 text-sm text-primary-600 hover:text-primary-800 font-medium"
          >
            Clear filters
          </button>
        </div>
      )}
    </AppLayout>
  );
}
