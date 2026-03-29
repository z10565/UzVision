import { Link } from 'react-router-dom';
import { Sparkles, ArrowRight, CheckCircle2 } from 'lucide-react';
import { Card, CardHeader, CardBody } from '../ui/Card';
import { getEligibleServices } from '../../data/mockServices';
import useProfileStore from '../../store/profileStore';

export default function AISuggestionsPreview() {
  const { profile } = useProfileStore();
  const eligible = getEligibleServices(profile).slice(0, 4);

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 bg-purple-100 rounded-lg flex items-center justify-center">
            <Sparkles size={14} className="text-purple-600" />
          </div>
          <div>
            <h3 className="font-semibold text-slate-800">AI Eligibility Suggestions</h3>
            <p className="text-xs text-slate-500">Based on your profile</p>
          </div>
        </div>
      </CardHeader>

      <CardBody className="py-3">
        {eligible.length > 0 ? (
          <div className="space-y-2">
            <p className="text-xs font-medium text-purple-700 bg-purple-50 border border-purple-100 rounded-lg px-3 py-2">
              ✨ You are likely eligible for {eligible.length} services
            </p>
            {eligible.map((service) => (
              <Link
                key={service.id}
                to={`/services/${service.slug}`}
                className="flex items-center gap-3 py-2 px-3 rounded-lg hover:bg-slate-50 transition-colors group"
              >
                <CheckCircle2 size={15} className="text-emerald-500 shrink-0" />
                <span className="text-sm text-slate-700 flex-1">{service.name}</span>
                <ArrowRight
                  size={13}
                  className="text-slate-300 group-hover:text-primary-500 transition-colors"
                />
              </Link>
            ))}
          </div>
        ) : (
          <p className="text-sm text-slate-500 text-center py-4">
            Complete your profile to get personalized suggestions.
          </p>
        )}

        <Link to="/ai-suggestions" className="mt-4 block">
          <button className="w-full text-sm text-purple-600 hover:text-purple-800 font-medium text-center py-1.5 rounded-lg hover:bg-purple-50 transition-colors">
            View all suggestions →
          </button>
        </Link>
      </CardBody>
    </Card>
  );
}
