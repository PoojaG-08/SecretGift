import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { Gift, LayoutDashboard, Heart, LogOut, Menu, X, Sparkles } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { CharacterAvatar } from './ChristmasIllustrations';

export default function Navbar() {
  const { user, isAuthenticated, logout } = useAuth();
  const toast = useToast();
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLogout = async () => {
    await logout();
    toast.info('See you soon! Happy Holidays!');
    setMobileOpen(false);
    navigate('/');
  };

  const navLinkClass = ({ isActive }) =>
    `inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-bold transition-all ${
      isActive
        ? 'bg-[#C62828] text-white shadow-sm'
        : 'text-[#0B3D2E] hover:bg-[#165B33]/10 hover:text-[#165B33]'
    }`;

  return (
    <header className="sticky top-0 z-40 bg-[#FFF8E7]/90 backdrop-blur-md border-b-2 border-[#F8B229]/40">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 sm:h-20 flex items-center justify-between gap-4">
        {/* Brand Logo */}
        <Link
          to={isAuthenticated ? '/dashboard' : '/'}
          className="flex items-center gap-2.5 group"
          onClick={() => setMobileOpen(false)}
        >
          <div className="w-10 h-10 rounded-2xl bg-[#C62828] flex items-center justify-center shadow-md group-hover:scale-105 transition-transform border-2 border-[#F8B229]">
            <Gift className="w-5 h-5 text-white" />
          </div>
          <div>
            <span className="font-display font-bold text-xl sm:text-2xl text-[#0B3D2E] tracking-tight">
              Secret<span className="text-[#C62828]">Gift</span>
            </span>
            <span className="hidden sm:flex items-center gap-1 text-[10px] font-extrabold uppercase tracking-widest text-[#165B33] -mt-1">
              <Sparkles className="w-2.5 h-2.5 text-[#F8B229]" /> Secret Santa
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-2">
          {isAuthenticated ? (
            <>
              <NavLink to="/dashboard" className={navLinkClass}>
                <LayoutDashboard className="w-4 h-4" />
                Dashboard
              </NavLink>
              <NavLink to="/wishlist" className={navLinkClass}>
                <Heart className="w-4 h-4" />
                My Wishlist
              </NavLink>
            </>
          ) : (
            <>
              <a
                href="/#how-it-works"
                className="px-4 py-2 rounded-full text-sm font-bold text-[#0B3D2E] hover:text-[#C62828] transition-colors"
              >
                How It Works
              </a>
              <a
                href="/#features"
                className="px-4 py-2 rounded-full text-sm font-bold text-[#0B3D2E] hover:text-[#C62828] transition-colors"
              >
                Features
              </a>
            </>
          )}
        </nav>

        {/* Right Actions */}
        <div className="hidden md:flex items-center gap-3">
          {isAuthenticated ? (
            <>
              <div className="flex items-center gap-2.5 bg-white px-3 py-1.5 rounded-full border border-[#F8B229]/50 shadow-sm">
                <CharacterAvatar character={user?.avatarCharacter} size="sm" />
                <span className="text-sm font-bold text-[#0B3D2E] max-w-[130px] truncate">
                  {user?.name}
                </span>
              </div>
              <button
                type="button"
                onClick={handleLogout}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-bold text-[#C62828] bg-[#C62828]/10 hover:bg-[#C62828] hover:text-white transition-all"
              >
                <LogOut className="w-4 h-4" />
                Logout
              </button>
            </>
          ) : (
            <>
              <Link
                to="/login"
                className="px-5 py-2.5 rounded-full text-sm font-bold text-[#165B33] hover:bg-[#165B33]/10 transition-all"
              >
                Login
              </Link>
              <Link
                to="/register"
                className="px-5 py-2.5 rounded-full text-sm font-bold bg-[#C62828] text-white hover:bg-[#9E1B1B] shadow-md hover:shadow-lg transition-all border border-[#F8B229]/40"
              >
                Get Started
              </Link>
            </>
          )}
        </div>

        {/* Mobile Hamburger */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="md:hidden p-2 rounded-xl bg-white border border-[#F8B229]/50 text-[#0B3D2E]"
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="md:hidden bg-[#FFF8E7] border-t border-[#F8B229]/40 px-4 py-4 space-y-2 shadow-lg">
          {isAuthenticated ? (
            <>
              <div className="flex items-center gap-3 pb-3 mb-2 border-b border-[#F8B229]/30">
                <CharacterAvatar character={user?.avatarCharacter} size="md" />
                <div>
                  <p className="font-bold text-[#0B3D2E]">{user?.name}</p>
                  <p className="text-xs text-[#0B3D2E]/70">{user?.email}</p>
                </div>
              </div>
              <NavLink
                to="/dashboard"
                onClick={() => setMobileOpen(false)}
                className={navLinkClass}
              >
                <LayoutDashboard className="w-4 h-4" />
                Dashboard
              </NavLink>
              <NavLink
                to="/wishlist"
                onClick={() => setMobileOpen(false)}
                className={navLinkClass}
              >
                <Heart className="w-4 h-4" />
                My Wishlist
              </NavLink>
              <button
                type="button"
                onClick={handleLogout}
                className="w-full flex items-center gap-2 px-4 py-2.5 rounded-full text-sm font-bold text-[#C62828] bg-[#C62828]/10 mt-2"
              >
                <LogOut className="w-4 h-4" />
                Logout
              </button>
            </>
          ) : (
            <div className="flex flex-col gap-2">
              <a
                href="/#how-it-works"
                onClick={() => setMobileOpen(false)}
                className="px-4 py-2 rounded-xl font-bold text-[#0B3D2E]"
              >
                How It Works
              </a>
              <a
                href="/#features"
                onClick={() => setMobileOpen(false)}
                className="px-4 py-2 rounded-xl font-bold text-[#0B3D2E]"
              >
                Features
              </a>
              <Link
                to="/login"
                onClick={() => setMobileOpen(false)}
                className="px-4 py-2.5 rounded-full text-center font-bold border-2 border-[#165B33] text-[#165B33]"
              >
                Login
              </Link>
              <Link
                to="/register"
                onClick={() => setMobileOpen(false)}
                className="px-4 py-2.5 rounded-full text-center font-bold bg-[#C62828] text-white"
              >
                Get Started
              </Link>
            </div>
          )}
        </div>
      )}
    </header>
  );
}
