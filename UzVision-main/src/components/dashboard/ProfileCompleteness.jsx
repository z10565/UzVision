import { Link } from 'react-router-dom';
import { CheckCircle2, Circle, ArrowRight } from 'lucide-react';
import { Card, CardHeader, CardBody } from '../ui/Card';
import ProgressBar from '../ui/ProgressBar';
import Button from '../ui/Button';
import { calcProfileCompletion } from '../../utils/formatters';

export default function ProfileCompleteness({ completeness }) {
  const { percentage, completedFields, totalFields } = calcProfileCompletion(completeness);

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-semibold text-slate-800">Profile Completeness</h3>
            <p className="text-xs text-slate-500 mt-0.5">
              {completedFields} of {totalFields} fields filled
            </p>
          </div>
          <div className="text-2xl font-bold text-primary-600">{percentage}%</div>
        </div>

        <ProgressBar value={percentage} size="md" className="mt-3" animated={false} />

        {percentage < 100 && (
          <p className="text-xs text-slate-500 mt-2">
            Complete your profile to unlock better autofill and more eligible services.
          </p>
        )}
      </CardHeader>

      <CardBody className="py-3">
        <div className="space-y-2">
          {Object.entries(completeness).map(([key, section]) => {
            const sectionPct = Math.round((section.completed.length / section.fields.length) * 100);
            const isComplete = sectionPct === 100;

            return (
              <div key={key} className="flex items-center gap-3 py-1.5">
                {isComplete ? (
                  <CheckCircle2 size={16} className="text-emerald-500 shrink-0" />
                ) : (
                  <Circle size={16} className="text-slate-300 shrink-0" />
                )}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm text-slate-700">{section.label}</span>
                    <span className="text-xs text-slate-500">
                      {section.completed.length}/{section.fields.length}
                    </span>
                  </div>
                  <div className="w-full bg-slate-100 rounded-full h-1">
                    <div
                      className={`h-1 rounded-full transition-all duration-500 ${isComplete ? 'bg-emerald-500' : 'bg-primary-500'}`}
                      style={{ width: `${sectionPct}%` }}
                    />
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {percentage < 100 && (
          <Link to="/profile" className="mt-4 block">
            <Button variant="primary" size="sm" fullWidth rightIcon={ArrowRight}>
              Complete Profile
            </Button>
          </Link>
        )}
      </CardBody>
    </Card>
  );
}
