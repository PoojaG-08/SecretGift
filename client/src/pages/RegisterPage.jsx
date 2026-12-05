import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { User, Mail, Lock, Eye, EyeOff, UserPlus, Sparkles } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { AVATAR_MAP } from '../components/ChristmasIllustrations';
import { CHRISTMAS_IMAGES } from '../assets/christmasImages';

export default function RegisterPage() {
  const { register } = useAuth();
  const toast = useToast();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    avatarCharacter: 'santa',
  });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!form.name.trim() || form.name.trim().length < 2) {
      setError('Please enter your name (at least 2 characters).');
      return;
    }

    if (!/^\S+@\S+\.\S+$/.test(form.email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }

    if (form.password.length < 6) {
      setError('Password must be at least 6 characters long.');
      return;
    }

    if (form.password !== form.confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    setSubmitting(true);
    try {
      const user = await register({
        name: form.name.trim(),
        email: form.email.trim(),
        password: form.password,
        avatarCharacter: form.avatarCharacter,
      });
      toast.success(`Ho Ho Ho! Welcome to SecretGift, ${user.name}!`);
      navigate('/dashboard');
    } catch (err) {
      const msg = err.response?.data?.message || 'Could not create account. Please try again.';
      setError(msg);
      toast.error(msg);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10 sm:py-14">
      <div className="grid md:grid-cols-12 bg-white rounded-[2rem] shadow-festive border-2 border-[#F8B229]/50 overflow-hidden">
        {/* Left Festive Panel */}
        <div className="md:col-span-5 bg-gradient-to-b from-[#C62828] to-[#9E1B1B] text-[#FFF8E7] p-8 flex flex-col justify-between items-center text-center">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 text-[#FFD54F] text-xs font-bold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            Join the Fun
          </div>
          <div className="my-6 w-48 h-48 rounded-3xl overflow-hidden border-2 border-[#F8B229]/70 bg-[#FFF8E7] shadow-lg animate-floatSlow">
            <img
              src={CHRISTMAS_IMAGES.penguinGift}
              alt="Festive Christmas penguin holding a candy cane and present"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="space-y-2">
            <h2 className="font-display font-bold text-2xl">Start Your Gift Exchange!</h2>
            <p className="text-sm text-[#FFF8E7]/85">
              Pick your favorite Christmas character, create or join groups, and share your holiday wishlist.
            </p>
          </div>
        </div>

        {/* Right Form Panel */}
        <div className="md:col-span-7 p-7 sm:p-10">
          <div className="mb-6">
            <h1 className="font-display font-bold text-3xl text-[#0B3D2E]">Create Account</h1>
            <p className="text-sm text-[#0B3D2E]/70 mt-1">
              Sign up in seconds to join SecretGift.
            </p>
          </div>

          {error && (
            <div className="mb-5 p-3.5 rounded-2xl bg-[#C62828]/10 border border-[#C62828]/30 text-[#C62828] text-sm font-bold">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4" noValidate>
            {/* Avatar Picker */}
            <div>
              <span className="block text-sm font-bold text-[#0B3D2E] mb-2">
                Choose Your Christmas Character
              </span>
              <div className="grid grid-cols-5 gap-2">
                {Object.entries(AVATAR_MAP).map(([key, item]) => {
                  const IconComp = item.Component;
                  const selected = form.avatarCharacter === key;
                  return (
                    <button
                      key={key}
                      type="button"
                      onClick={() => setForm({ ...form, avatarCharacter: key })}
                      className={`p-2 rounded-2xl border-2 flex flex-col items-center gap-1 transition-all ${
                        selected
                          ? 'border-[#C62828] bg-[#FFF8E7] shadow-md scale-105'
                          : 'border-[#F8B229]/30 bg-white hover:border-[#165B33]/50'
                      }`}
                    >
                      <IconComp className="w-10 h-10" />
                      <span className="text-[10px] font-bold text-[#0B3D2E] truncate w-full text-center">
                        {item.label.split(' ').pop()}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <label className="block text-sm font-bold text-[#0B3D2E] mb-1.5" htmlFor="reg-name">
                Full Name
              </label>
              <div className="relative">
                <User className="w-4 h-4 text-[#165B33] absolute left-4 top-1/2 -translate-y-1/2" />
                <input
                  id="reg-name"
                  type="text"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Buddy the Elf"
                  className="w-full pl-11 pr-4 py-2.5 rounded-2xl bg-[#FFF8E7]/60 border-2 border-[#F8B229]/40 focus:border-[#165B33] focus:bg-white focus:outline-none text-sm font-semibold"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-bold text-[#0B3D2E] mb-1.5" htmlFor="reg-email">
                Email Address
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-[#165B33] absolute left-4 top-1/2 -translate-y-1/2" />
                <input
                  id="reg-email"
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="buddy@northpole.com"
                  className="w-full pl-11 pr-4 py-2.5 rounded-2xl bg-[#FFF8E7]/60 border-2 border-[#F8B229]/40 focus:border-[#165B33] focus:bg-white focus:outline-none text-sm font-semibold"
                  required
                />
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-3.5">
              <div>
                <label className="block text-sm font-bold text-[#0B3D2E] mb-1.5" htmlFor="reg-pass">
                  Password
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-[#165B33] absolute left-4 top-1/2 -translate-y-1/2" />
                  <input
                    id="reg-pass"
                    type={showPassword ? 'text' : 'password'}
                    value={form.password}
                    onChange={(e) => setForm({ ...form, password: e.target.value })}
                    placeholder="Min. 6 characters"
                    className="w-full pl-11 pr-10 py-2.5 rounded-2xl bg-[#FFF8E7]/60 border-2 border-[#F8B229]/40 focus:border-[#165B33] focus:bg-white focus:outline-none text-sm font-semibold"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((p) => !p)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-[#0B3D2E]/60"
                    aria-label="Toggle password visibility"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-sm font-bold text-[#0B3D2E] mb-1.5" htmlFor="reg-confirm">
                  Confirm Password
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-[#165B33] absolute left-4 top-1/2 -translate-y-1/2" />
                  <input
                    id="reg-confirm"
                    type={showPassword ? 'text' : 'password'}
                    value={form.confirmPassword}
                    onChange={(e) => setForm({ ...form, confirmPassword: e.target.value })}
                    placeholder="Repeat password"
                    className="w-full pl-11 pr-4 py-2.5 rounded-2xl bg-[#FFF8E7]/60 border-2 border-[#F8B229]/40 focus:border-[#165B33] focus:bg-white focus:outline-none text-sm font-semibold"
                    required
                  />
                </div>
              </div>
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full inline-flex items-center justify-center gap-2 py-3.5 rounded-full bg-[#165B33] text-white font-bold text-base hover:bg-[#0B3D2E] disabled:opacity-60 shadow-md transition-all mt-2"
            >
              {submitting ? (
                <span>Creating Account...</span>
              ) : (
                <>
                  <UserPlus className="w-5 h-5" />
                  <span>Create Account</span>
                </>
              )}
            </button>
          </form>

          <p className="mt-6 text-center text-sm font-semibold text-[#0B3D2E]/75">
            Already have an account?{' '}
            <Link to="/login" className="text-[#C62828] font-bold hover:underline">
              Login here
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
