import { Link } from 'react-router-dom';
import { Clock, CheckCircle2, XCircle, ArrowRight } from 'lucide-react';
import { Card, CardHeader, CardBody, CardFooter } from '../ui/Card';
import Badge from '../ui/Badge';

const MOCK_APPLICATIONS = [
  {
    id: 'app_001',
    service_name: 'Child Support Allowance',
    category: 'social',
    submitted_at: '2025-03-20',
    status: 'pending',
    ref: 'REF-2025-03201',
  },
  {
    id: 'app_002',
    service_name: 'School Placement',
    category: 'education',
    submitted_at: '2025-03-15',
    status: 'approved',
    ref: 'REF-2025-03152',
  },
  {
    id: 'app_003',
    service_name: 'Mortgage Subsidy Program',
    category: 'housing',
    submitted_at: '2025-02-28',
    status: 'pending',
    ref: 'REF-2025-02283',
  },
];

const STATUS_CONFIG = {
  pending: { variant: 'warning', label: 'Pending Review', icon: Clock },
  approved: { variant: 'success', label: 'Approved', icon: CheckCircle2 },
  rejected: { variant: 'danger', label: 'Rejected', icon: XCircle },
};

export default function RecentApplications() {
  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <h3 className="font-semibold text-slate-800">Recent Applications</h3>
          <Link
            to="/services"
            className="text-xs text-primary-600 hover:text-primary-800 font-medium flex items-center gap-0.5"
          >
            View all <ArrowRight size={12} />
          </Link>
        </div>
      </CardHeader>

      <div className="divide-y divide-slate-100">
        {MOCK_APPLICATIONS.map((app) => {
          const status = STATUS_CONFIG[app.status];
          const StatusIcon = status.icon;

          return (
            <div key={app.id} className="px-6 py-3.5 flex items-center gap-4">
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-slate-800 truncate">{app.service_name}</p>
                <p className="text-xs text-slate-500 mt-0.5">{app.ref} · {app.submitted_at}</p>
              </div>
              <Badge variant={status.variant} dot>
                {status.label}
              </Badge>
            </div>
          );
        })}
      </div>

      <CardFooter>
        <Link to="/services">
          <button className="w-full text-center text-sm text-primary-600 hover:text-primary-800 font-medium py-0.5 transition-colors">
            Apply for more services →
          </button>
        </Link>
      </CardFooter>
    </Card>
  );
}
