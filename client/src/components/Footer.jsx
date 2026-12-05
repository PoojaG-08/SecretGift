import { Link } from 'react-router-dom';
import { Gift, Sparkles } from 'lucide-react';
import { CandyCaneIllustration, StockingIllustration } from './ChristmasIllustrations';

export default function Footer() {
  return (
    <footer className="bg-[#0B3D2E] text-[#FFF8E7] border-t-4 border-[#F8B229] mt-auto">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-[#C62828] flex items-center justify-center border-2 border-[#F8B229]">
              <Gift className="w-5 h-5 text-white" />
            </div>
            <div>
              <p className="font-display font-bold text-xl">
                Secret<span className="text-[#F8B229]">Gift</span>
              </p>
              <p className="text-xs text-[#FFF8E7]/75">
                Anonymous Christmas Gift Exchange
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <CandyCaneIllustration className="w-8 h-9" />
            <p className="text-sm text-[#FFF8E7]/85 text-center flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-[#F8B229]" />
              Spread joy, keep the secret, celebrate together!
            </p>
            <StockingIllustration className="w-9 h-9" />
          </div>

          <div className="flex items-center gap-5 text-sm font-semibold">
            <Link to="/" className="hover:text-[#F8B229] transition-colors">
              Home
            </Link>
            <Link to="/dashboard" className="hover:text-[#F8B229] transition-colors">
              Dashboard
            </Link>
            <Link to="/wishlist" className="hover:text-[#F8B229] transition-colors">
              Wishlist
            </Link>
          </div>
        </div>
        <div className="mt-8 pt-6 border-t border-[#FFF8E7]/15 text-center text-xs text-[#FFF8E7]/65">
          © {new Date().getFullYear()} SecretGift. Crafted with holiday cheer for memorable Secret Santa exchanges.
        </div>
      </div>
    </footer>
  );
}
