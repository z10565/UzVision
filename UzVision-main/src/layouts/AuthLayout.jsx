import { Link } from 'react-router-dom';
import { ShieldCheck } from 'lucide-react';

export default function AuthLayout({ children }) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50/30 to-slate-100 flex">
      {/* Left panel — branding */}
      <div className="hidden lg:flex lg:w-[480px] xl:w-[520px] bg-primary-600 text-white flex-col justify-between p-12 relative overflow-hidden shrink-0">
        {/* Background decoration */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-24 -right-24 w-64 h-64 rounded-full bg-white/5" />
          <div className="absolute top-1/2 -left-16 w-48 h-48 rounded-full bg-white/5" />
          <div className="absolute -bottom-16 right-12 w-96 h-96 rounded-full bg-white/5" />
        </div>

        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-16">
            <div className="w-10 h-10 bg-white/15 rounded-xl flex items-center justify-center">
              <ShieldCheck size={22} className="text-white" />
            </div>
            <div>
              <div className="font-bold text-lg leading-none">GovConnect</div>
              <div className="text-blue-200 text-xs mt-0.5">Citizen Services Portal</div>
            </div>
          </div>

          <h1 className="text-4xl font-bold leading-tight mb-4">
            Fill once.<br />Apply everywhere.
          </h1>
          <p className="text-blue-100 text-lg leading-relaxed">
            Access 800+ government services with a single citizen profile. Your data, auto-filled across every application.
          </p>
        </div>

        {/* Feature list */}
        <div className="relative z-10 space-y-4">
          {[
            { icon: '⚡', text: 'Smart autofill across all forms' },
            { icon: '🤖', text: 'AI-powered eligibility suggestions' },
            { icon: '🔒', text: 'Secure, government-grade encryption' },
            { icon: '📋', text: 'Track all your applications in one place' },
          ].map((item) => (
            <div key={item.text} className="flex items-center gap-3 text-sm text-blue-100">
              <span className="text-base">{item.icon}</span>
              <span>{item.text}</span>
            </div>
          ))}
        </div>

        <div className="relative z-10 text-blue-200 text-sm">
          © 2025 GovConnect. Official Citizen Services Platform.
        </div>
      </div>

      {/* Right panel — auth form */}
      <div className="flex-1 flex items-center justify-center p-6">
        <div className="w-full max-w-md">
          {/* Mobile logo */}
          <div className="lg:hidden flex items-center gap-2 mb-8">
            <div className="w-8 h-8 bg-primary-600 rounded-lg flex items-center justify-center">
              <ShieldCheck size={16} className="text-white" />
            </div>
            <span className="font-bold text-slate-800">GovConnect</span>
          </div>

          {children}
        </div>
      </div>
    </div>
  );
}
