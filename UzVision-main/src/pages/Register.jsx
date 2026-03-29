import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Eye, EyeOff, UserPlus } from 'lucide-react';
import AuthLayout from '../layouts/AuthLayout';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import useAuthStore from '../store/authStore';
import useToastStore from '../store/toastStore';
import { validateForm, validators } from '../utils/validators';

export default function Register() {
  const navigate = useNavigate();
  const { register } = useAuthStore();
  const { success, error } = useToastStore();

  const [formData, setFormData] = useState({
    full_name: '',
    email: '',
    password: '',
    confirm_password: '',
  });
  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [agreed, setAgreed] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => { const n = { ...prev }; delete n[name]; return n; });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const { isValid, errors: validationErrors } = validateForm(formData, {
      full_name: [validators.required, validators.minLength(2)],
      email: [validators.email],
      password: [validators.password],
    });

    const newErrors = { ...validationErrors };

    if (formData.password !== formData.confirm_password) {
      newErrors.confirm_password = 'Passwords do not match';
    }

    if (!agreed) {
      newErrors.terms = 'You must accept the terms to continue';
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setLoading(true);
    await new Promise((r) => setTimeout(r, 800));

    const result = register(formData);
    setLoading(false);

    if (result.success) {
      success('Account created! Welcome to GovConnect.');
      navigate('/dashboard');
    } else {
      error('Registration failed. Please try again.');
    }
  };

  return (
    <AuthLayout>
      <div className="animate-slide-up">
        <h2 className="text-2xl font-bold text-slate-800 mb-1">Create your account</h2>
        <p className="text-slate-500 text-sm mb-8">
          Join millions of citizens using GovConnect to manage government services.
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <Input
            label="Full name"
            name="full_name"
            type="text"
            autoComplete="name"
            placeholder="Alisher Tashkentov"
            value={formData.full_name}
            onChange={handleChange}
            error={errors.full_name}
            required
          />

          <Input
            label="Email address"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            value={formData.email}
            onChange={handleChange}
            error={errors.email}
            required
          />

          <Input
            label="Password"
            name="password"
            type={showPassword ? 'text' : 'password'}
            autoComplete="new-password"
            placeholder="Minimum 8 characters"
            value={formData.password}
            onChange={handleChange}
            error={errors.password}
            required
            rightAddon={
              <button
                type="button"
                onClick={() => setShowPassword((s) => !s)}
                className="hover:text-slate-600 transition-colors"
              >
                {showPassword ? <EyeOff size={15} /> : <Eye size={15} />}
              </button>
            }
          />

          <Input
            label="Confirm password"
            name="confirm_password"
            type={showPassword ? 'text' : 'password'}
            autoComplete="new-password"
            placeholder="Repeat your password"
            value={formData.confirm_password}
            onChange={handleChange}
            error={errors.confirm_password}
            required
          />

          {/* Password strength indicator */}
          {formData.password && (
            <div className="space-y-1">
              <div className="flex gap-1">
                {[1, 2, 3, 4].map((level) => {
                  const strength = Math.min(
                    4,
                    (formData.password.length >= 8 ? 1 : 0) +
                      (/[A-Z]/.test(formData.password) ? 1 : 0) +
                      (/\d/.test(formData.password) ? 1 : 0) +
                      (/[^A-Za-z0-9]/.test(formData.password) ? 1 : 0)
                  );
                  const active = level <= strength;
                  const color = strength <= 1 ? 'bg-red-400' : strength === 2 ? 'bg-amber-400' : strength === 3 ? 'bg-blue-400' : 'bg-emerald-400';
                  return (
                    <div key={level} className={`flex-1 h-1 rounded-full ${active ? color : 'bg-slate-200'} transition-all`} />
                  );
                })}
              </div>
              <p className="text-xs text-slate-400">
                {(() => {
                  const s = Math.min(4,
                    (formData.password.length >= 8 ? 1 : 0) +
                    (/[A-Z]/.test(formData.password) ? 1 : 0) +
                    (/\d/.test(formData.password) ? 1 : 0) +
                    (/[^A-Za-z0-9]/.test(formData.password) ? 1 : 0)
                  );
                  return s <= 1 ? 'Weak' : s === 2 ? 'Fair' : s === 3 ? 'Good' : 'Strong';
                })()}
              </p>
            </div>
          )}

          {/* Terms */}
          <label className="flex items-start gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={agreed}
              onChange={(e) => setAgreed(e.target.checked)}
              className="mt-0.5 accent-primary-600"
            />
            <span className="text-xs text-slate-500">
              I agree to the{' '}
              <button type="button" className="text-primary-600 hover:underline">Terms of Service</button>{' '}
              and{' '}
              <button type="button" className="text-primary-600 hover:underline">Privacy Policy</button>
            </span>
          </label>
          {errors.terms && <p className="text-xs text-red-500 -mt-2">{errors.terms}</p>}

          <Button type="submit" fullWidth size="lg" loading={loading} leftIcon={UserPlus}>
            Create account
          </Button>
        </form>

        <p className="text-center text-sm text-slate-500 mt-6">
          Already have an account?{' '}
          <Link to="/login" className="text-primary-600 hover:text-primary-800 font-medium">
            Sign in
          </Link>
        </p>
      </div>
    </AuthLayout>
  );
}
