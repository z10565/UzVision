import { useState } from 'react';
import { Pencil, Check, X, Loader2 } from 'lucide-react';
import { Card, CardHeader, CardBody } from '../ui/Card';
import Button from '../ui/Button';
import Input, { Select } from '../ui/Input';
import useProfileStore from '../../store/profileStore';
import useToastStore from '../../store/toastStore';
import { FIELD_LABELS, FIELD_TYPES, FIELD_OPTIONS } from '../../data/fieldMappings';

/**
 * Generic editable profile section.
 * Accepts a `sectionKey` (e.g. "personal"), a `title`, an `icon`,
 * and `fields` (array of profile field names to show and edit).
 */
export default function ProfileSection({ sectionKey, title, icon: Icon, fields, iconColor = 'text-primary-600', iconBg = 'bg-primary-50' }) {
  const { profile, updateSection, isSaving } = useProfileStore();
  const { success, error } = useToastStore();
  const [editing, setEditing] = useState(false);
  const [localData, setLocalData] = useState({});

  const startEdit = () => {
    // Snapshot current values
    const snapshot = {};
    fields.forEach((f) => { snapshot[f] = profile[f] ?? ''; });
    setLocalData(snapshot);
    setEditing(true);
  };

  const cancelEdit = () => {
    setEditing(false);
    setLocalData({});
  };

  const saveEdit = async () => {
    const result = await updateSection(sectionKey, localData);
    if (result?.success) {
      success(`${title} updated successfully.`);
      setEditing(false);
      setLocalData({});
    } else {
      error('Failed to save. Please try again.');
    }
  };

  const handleChange = (field, value) => {
    setLocalData((prev) => ({ ...prev, [field]: value }));
  };

  const formatDisplayValue = (field, value) => {
    if (value === null || value === undefined || value === '') return '—';
    if (field === 'monthly_income' || field === 'annual_income' || field === 'property_value') {
      return new Intl.NumberFormat('uz-UZ').format(value) + ' UZS';
    }
    if (field === 'owns_property') return value === true || value === 'true' ? 'Yes' : 'No';
    return String(value);
  };

  return (
    <Card className="animate-fade-in">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className={`w-9 h-9 ${iconBg} rounded-xl flex items-center justify-center shrink-0`}>
              <Icon size={17} className={iconColor} />
            </div>
            <h3 className="font-semibold text-slate-800">{title}</h3>
          </div>

          {!editing ? (
            <Button variant="secondary" size="sm" leftIcon={Pencil} onClick={startEdit}>
              Edit
            </Button>
          ) : (
            <div className="flex items-center gap-2">
              <Button variant="ghost" size="sm" leftIcon={X} onClick={cancelEdit}>
                Cancel
              </Button>
              <Button
                variant="primary"
                size="sm"
                leftIcon={isSaving ? Loader2 : Check}
                onClick={saveEdit}
                loading={isSaving}
              >
                Save
              </Button>
            </div>
          )}
        </div>
      </CardHeader>

      <CardBody>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {fields.map((field) => {
            const label = FIELD_LABELS[field] || field.replace(/_/g, ' ');
            const type = FIELD_TYPES[field] || 'text';
            const options = FIELD_OPTIONS[field];

            if (editing) {
              if (type === 'select' && options) {
                return (
                  <Select
                    key={field}
                    label={label}
                    value={localData[field] ?? ''}
                    options={options}
                    onChange={(e) => handleChange(field, e.target.value)}
                  />
                );
              }
              return (
                <Input
                  key={field}
                  label={label}
                  type={type}
                  value={localData[field] ?? ''}
                  onChange={(e) => handleChange(field, e.target.value)}
                />
              );
            }

            return (
              <div key={field} className="space-y-0.5">
                <p className="text-xs font-medium text-slate-500 uppercase tracking-wide">{label}</p>
                <p className="text-sm text-slate-800 font-medium">
                  {formatDisplayValue(field, profile[field])}
                </p>
              </div>
            );
          })}
        </div>
      </CardBody>
    </Card>
  );
}
