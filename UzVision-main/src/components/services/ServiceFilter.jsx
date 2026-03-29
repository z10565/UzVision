import { Search, Filter } from 'lucide-react';
import { SERVICE_CATEGORIES } from '../../data/mockServices';
import Input from '../ui/Input';

export default function ServiceFilter({ activeCategory, onCategoryChange, searchQuery, onSearchChange, totalCount }) {
  return (
    <div className="space-y-4">
      {/* Search */}
      <Input
        placeholder="Search services (e.g. mortgage, school, pension...)"
        value={searchQuery}
        onChange={(e) => onSearchChange(e.target.value)}
        leftAddon={<Search size={15} />}
      />

      {/* Category tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-thin">
        {SERVICE_CATEGORIES.map((cat) => (
          <button
            key={cat.id}
            onClick={() => onCategoryChange(cat.id)}
            className={[
              'flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium whitespace-nowrap transition-all duration-150 shrink-0',
              activeCategory === cat.id
                ? 'bg-primary-600 text-white shadow-sm'
                : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50 hover:border-slate-300',
            ].join(' ')}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Results count */}
      <p className="text-sm text-slate-500">
        Showing <span className="font-semibold text-slate-700">{totalCount}</span> services
        {activeCategory !== 'all' && (
          <span> in <span className="font-medium text-primary-600">
            {SERVICE_CATEGORIES.find((c) => c.id === activeCategory)?.label}
          </span></span>
        )}
      </p>
    </div>
  );
}
