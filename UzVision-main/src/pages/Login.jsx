import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Eye, EyeOff, LogIn } from 'lucide-react';
import AuthLayout from '../layouts/AuthLayout';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import useAuthStore from '../store/authStore';
import useToastStore from '../store/toastStore';
import { validateForm, validators } from '../utils/validators';

export default function Login() {
  const navigate = useNavigate();
  const { login } = useAuthStore();
  const { success, error } = useToastStore();

  const [formData, setFormData] = useState({ email: '', password: '' });
  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => { const n = { ...prev }; delete n[name]; return n; });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const { isValid, errors: validationErrors } = validateForm(formData, {
      email: [validators.email],
      password: [validators.required],
    });

    if (!isValid) {
      setErrors(validationErrors);
      return;
    }

    setLoading(true);
    await new Promise((r) => setTimeout(r, 600)); // simulate network

    const result = login(formData.email, formData.password);
    setLoading(false);

    if (result.success) {
      success('Welcome back! Redirecting to your dashboard…');
      navigate('/dashboard');
    } else {
      error(result.error || 'Login failed. Please try again.');
      setErrors({ password: 'Invalid email or password' });
    }
  };

  // Demo auto-fill
  const fillDemo = () => {
    setFormData({ email: 'alisher.tashkentov@gmail.com', password: 'demo1234' });
    setErrors({});
  };

  return (
    <AuthLayout>
      <div className="animate-slide-up">
        <h2 className="text-2xl font-bold text-slate-800 mb-1">Welcome back</h2>
        <p className="text-slate-500 text-sm mb-8">
          Sign in to access your citizen profile and services.
        </p>

        {/* Demo credentials hint */}
        <div className="mb-6 p-3 bg-blue-50 border border-blue-200 rounded-xl">
          <p className="text-xs text-blue-700 font-medium mb-1">Demo account</p>
          <p className="text-xs text-blue-600 mb-2">
            Email: alisher.tashkentov@gmail.com · Password: demo1234
          </p>
          <button
            type="button"
            onClick={fillDemo}
            className="text-xs font-semibold text-blue-700 hover:text-blue-900 underline"
          >
            Auto-fill demo credentials →
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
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
            autoComplete="current-password"
            placeholder="Enter your password"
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

          <div className="flex items-center justify-end">
            <button type="button" className="text-xs text-primary-600 hover:text-primary-800 font-medium">
              Forgot password?
            </button>
          </div>

          <Button type="submit" fullWidth size="lg" loading={loading} leftIcon={LogIn}>
            Sign in
          </Button>
        </form>

        <p className="text-center text-sm text-slate-500 mt-6">
          Don't have an account?{' '}
          <Link to="/register" className="text-primary-600 hover:text-primary-800 font-medium">
            Create one free
          </Link>
        </p>
      </div>
    </AuthLayout>
  );
}
