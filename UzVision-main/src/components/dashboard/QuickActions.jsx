import { Link } from 'react-router-dom';
import { Plus, User, Sparkles, FileSearch, ArrowRight } from 'lucide-react';
import { Card, CardHeader, CardBody } from '../ui/Card';

const ACTIONS = [
  {
    to: '/services',
    icon: Plus,
    label: 'Apply for Service',
    description: 'Browse 800+ government services',
    color: 'bg-primary-600 text-white',
    hoverColor: 'hover:bg-primary-700',
    featured: true,
  },
  {
    to: '/profile',
    icon: User,
    label: 'Edit Profile',
    description: 'Update your saved data',
    color: 'bg-slate-100 text-slate-700',
    hoverColor: 'hover:bg-slate-200',
  },
  {
    to: '/ai-suggestions',
    icon: Sparkles,
    label: 'AI Suggestions',
    description: 'See what you\'re eligible for',
    color: 'bg-purple-100 text-purple-700',
    hoverColor: 'hover:bg-purple-200',
  },
  {
    to: '/services?category=social',
    icon: FileSearch,
    label: 'Social Support',
    description: 'Financial aid & benefits',
    color: 'bg-emerald-100 text-emerald-700',
    hoverColor: 'hover:bg-emerald-200',
  },
];

export default function QuickActions() {
  return (
    <Card>
      <CardHeader>
        <h3 className="font-semibold text-slate-800">Quick Actions</h3>
      </CardHeader>
      <CardBody className="grid grid-cols-2 gap-3">
        {ACTIONS.map((action) => (
          <Link
            key={action.to}
            to={action.to}
            className={[
              'flex flex-col gap-2 p-4 rounded-xl transition-all duration-150',
              action.color,
              action.hoverColor,
              action.featured ? 'col-span-2 flex-row items-center justify-between' : '',
            ].join(' ')}
          >
            <div className="flex items-center gap-3">
              <div
                className={[
                  'w-8 h-8 rounded-lg flex items-center justify-center shrink-0',
                  action.featured ? 'bg-white/20' : 'bg-white/60',
                ].join(' ')}
              >
                <action.icon size={16} />
              </div>
              <div>
                <div className="text-sm font-semibold leading-none">{action.label}</div>
                <div className="text-xs mt-0.5 opacity-70">{action.description}</div>
              </div>
            </div>
            {action.featured && <ArrowRight size={16} className="opacity-60" />}
          </Link>
        ))}
      </CardBody>
    </Card>
  );
}
