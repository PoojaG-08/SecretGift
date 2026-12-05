import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Mail, Lock, Eye, EyeOff, LogIn, Sparkles } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { CHRISTMAS_IMAGES } from '../assets/christmasImages';

export default function LoginPage() {
  const { login } = useAuth();
  const toast = useToast();
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || '/dashboard';

  const [form, setForm] = useState({ email: '', password: '' });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!form.email.trim() || !form.password) {
      setError('Please enter both your email and password.');
      return;
    }

    setSubmitting(true);
    try {
      const user = await login({ email: form.email.trim(), password: form.password });
      toast.success(`Welcome back, ${user.name}!`);
      navigate(from, { replace: true });
    } catch (err) {
      const msg = err.response?.data?.message || 'Unable to sign in. Please check your credentials.';
      setError(msg);
      toast.error(msg);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
      <div className="grid md:grid-cols-12 bg-white rounded-[2rem] shadow-festive border-2 border-[#F8B229]/50 overflow-hidden">
        {/* Left Festive Panel */}
        <div className="md:col-span-5 bg-gradient-to-b from-[#165B33] to-[#0B3D2E] text-[#FFF8E7] p-8 flex flex-col justify-between items-center text-center">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FFF8E7]/15 text-[#F8B229] text-xs font-bold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            North Pole Portal
          </div>
          <div className="my-6 w-48 h-48 rounded-3xl overflow-hidden border-2 border-[#F8B229]/70 bg-[#FFF8E7] shadow-lg animate-floatSlow">
            <img
              src={CHRISTMAS_IMAGES.elfGift}
              alt="Christmas elf holding a wrapped gift"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="space-y-2">
            <h2 className="font-display font-bold text-2xl">Welcome Back!</h2>
            <p className="text-sm text-[#FFF8E7]/80">
              Sign in to check your groups, update your wishlist, or peek at your Secret Santa match.
            </p>
          </div>
        </div>

        {/* Right Form Panel */}
        <div className="md:col-span-7 p-7 sm:p-10">
          <div className="mb-6">
            <h1 className="font-display font-bold text-3xl text-[#0B3D2E]">Sign In to SecretGift</h1>
            <p className="text-sm text-[#0B3D2E]/70 mt-1">
              Enter your account details below to continue.
            </p>
          </div>

          {error && (
            <div className="mb-5 p-3.5 rounded-2xl bg-[#C62828]/10 border border-[#C62828]/30 text-[#C62828] text-sm font-bold">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5" noValidate>
            <div>
              <label className="block text-sm font-bold text-[#0B3D2E] mb-1.5" htmlFor="login-email">
                Email Address
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-[#165B33] absolute left-4 top-1/2 -translate-y-1/2" />
                <input
                  id="login-email"
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="santa@northpole.com"
                  className="w-full pl-11 pr-4 py-3 rounded-2xl bg-[#FFF8E7]/60 border-2 border-[#F8B229]/40 focus:border-[#165B33] focus:bg-white focus:outline-none text-sm font-semibold transition-all"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-bold text-[#0B3D2E] mb-1.5" htmlFor="login-password">
                Password
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-[#165B33] absolute left-4 top-1/2 -translate-y-1/2" />
                <input
                  id="login-password"
                  type={showPassword ? 'text' : 'password'}
                  value={form.password}
                  onChange={(e) => setForm({ ...form, password: e.target.value })}
                  placeholder="••••••••"
                  className="w-full pl-11 pr-11 py-3 rounded-2xl bg-[#FFF8E7]/60 border-2 border-[#F8B229]/40 focus:border-[#165B33] focus:bg-white focus:outline-none text-sm font-semibold transition-all"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#0B3D2E]/60 hover:text-[#0B3D2E]"
                  aria-label="Toggle password visibility"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full inline-flex items-center justify-center gap-2 py-3.5 rounded-full bg-[#C62828] text-white font-bold text-base hover:bg-[#9E1B1B] disabled:opacity-60 shadow-md transition-all"
            >
              {submitting ? (
                <span>Signing In...</span>
              ) : (
                <>
                  <LogIn className="w-5 h-5" />
                  <span>Login</span>
                </>
              )}
            </button>
          </form>

          <p className="mt-6 text-center text-sm font-semibold text-[#0B3D2E]/75">
            New to SecretGift?{' '}
            <Link to="/register" className="text-[#C62828] font-bold hover:underline">
              Create a free account
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
