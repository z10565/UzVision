import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  User,
  ClipboardList,
  Sparkles,
  LogOut,
  Menu,
  X,
  ShieldCheck,
  ChevronRight,
  Bell,
} from 'lucide-react';
import useAuthStore from '../store/authStore';
import useProfileStore from '../store/profileStore';
import { getInitials, calcProfileCompletion } from '../utils/formatters';
import { profileCompleteness } from '../data/mockUser';
import useToastStore from '../store/toastStore';

const NAV_ITEMS = [
  { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/profile', label: 'My Profile', icon: User },
  { to: '/services', label: 'Services', icon: ClipboardList },
  { to: '/ai-suggestions', label: 'AI Suggestions', icon: Sparkles },
];

function NavItem({ item, mobile = false, onClose }) {
  return (
    <NavLink
      to={item.to}
      onClick={mobile ? onClose : undefined}
      className={({ isActive }) =>
        [
          'flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-150',
          isActive
            ? 'bg-primary-50 text-primary-700'
            : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900',
          mobile ? 'w-full' : '',
        ].join(' ')
      }
    >
      <item.icon size={18} className="shrink-0" />
      <span>{item.label}</span>
    </NavLink>
  );
}

export default function AppLayout({ children }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { user, logout } = useAuthStore();
  const { completeness } = useProfileStore();
  const { success } = useToastStore();
  const navigate = useNavigate();

  const { percentage } = calcProfileCompletion(completeness || profileCompleteness);

  const handleLogout = () => {
    logout();
    success('You have been signed out.');
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-slate-50 flex">
      {/* ─── Sidebar (desktop) ─────────────────────────────────────── */}
      <aside className="hidden lg:flex lg:w-60 xl:w-64 bg-white border-r border-slate-200 flex-col fixed top-0 bottom-0 left-0">
        {/* Logo */}
        <div className="px-5 py-5 border-b border-slate-100">
          <Link to="/dashboard" className="flex items-center gap-2.5">
            <div className="w-8 h-8 bg-primary-600 rounded-lg flex items-center justify-center shrink-0">
              <ShieldCheck size={17} className="text-white" />
            </div>
            <div>
              <div className="font-bold text-slate-800 leading-none text-sm">GovConnect</div>
              <div className="text-slate-400 text-[11px] mt-0.5">Citizen Portal</div>
            </div>
          </Link>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-3 py-4 space-y-0.5 overflow-y-auto">
          {NAV_ITEMS.map((item) => (
            <NavItem key={item.to} item={item} />
          ))}
        </nav>

        {/* Profile completeness hint */}
        {percentage < 100 && (
          <div className="mx-3 mb-3 p-3 bg-blue-50 rounded-lg border border-blue-100">
            <p className="text-xs text-blue-700 font-medium mb-1.5">
              Profile {percentage}% complete
            </p>
            <div className="w-full bg-blue-200 rounded-full h-1.5">
              <div
                className="bg-primary-600 h-1.5 rounded-full transition-all duration-500"
                style={{ width: `${percentage}%` }}
              />
            </div>
            <Link
              to="/profile"
              className="text-[11px] text-blue-600 hover:text-blue-800 mt-1.5 flex items-center gap-0.5 font-medium"
            >
              Complete profile <ChevronRight size={10} />
            </Link>
          </div>
        )}

        {/* User section */}
        <div className="px-3 pb-4 border-t border-slate-100 pt-3">
          <div className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-slate-50 transition-colors">
            <div className="w-8 h-8 bg-primary-600 rounded-full flex items-center justify-center text-white text-xs font-bold shrink-0">
              {getInitials(user?.email?.split('@')[0] || 'User')}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-slate-800 truncate">
                {user?.email?.split('@')[0] || 'Citizen'}
              </p>
              <p className="text-xs text-slate-500 truncate">{user?.email}</p>
            </div>
          </div>
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-slate-600 hover:bg-red-50 hover:text-red-600 transition-colors mt-0.5"
          >
            <LogOut size={15} />
            <span>Sign out</span>
          </button>
        </div>
      </aside>

      {/* ─── Mobile header ────────────────────────────────────────── */}
      <header className="lg:hidden fixed top-0 left-0 right-0 z-40 bg-white border-b border-slate-200 flex items-center justify-between px-4 py-3">
        <Link to="/dashboard" className="flex items-center gap-2">
          <div className="w-7 h-7 bg-primary-600 rounded-lg flex items-center justify-center">
            <ShieldCheck size={15} className="text-white" />
          </div>
          <span className="font-bold text-slate-800 text-sm">GovConnect</span>
        </Link>
        <div className="flex items-center gap-2">
          <button className="p-1.5 rounded-lg text-slate-500 hover:bg-slate-100 transition-colors">
            <Bell size={18} />
          </button>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-1.5 rounded-lg text-slate-500 hover:bg-slate-100 transition-colors"
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </header>

      {/* ─── Mobile menu overlay ──────────────────────────────────── */}
      {mobileMenuOpen && (
        <div
          className="lg:hidden fixed inset-0 z-30 bg-black/30"
          onClick={() => setMobileMenuOpen(false)}
        >
          <div
            className="absolute top-[57px] left-0 right-0 bg-white border-b border-slate-200 px-4 py-3 space-y-1"
            onClick={(e) => e.stopPropagation()}
          >
            {NAV_ITEMS.map((item) => (
              <NavItem
                key={item.to}
                item={item}
                mobile
                onClose={() => setMobileMenuOpen(false)}
              />
            ))}
            <div className="pt-2 border-t border-slate-100 mt-2">
              <button
                onClick={handleLogout}
                className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-slate-600 hover:bg-red-50 hover:text-red-600 transition-colors"
              >
                <LogOut size={15} />
                <span>Sign out</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ─── Main content ─────────────────────────────────────────── */}
      <main className="flex-1 lg:ml-60 xl:ml-64 pt-[57px] lg:pt-0 min-h-screen">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 lg:py-8">
          {children}
        </div>
      </main>
    </div>
  );
}
