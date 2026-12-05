import { Link } from 'react-router-dom';
import {
  Gift,
  Sparkles,
  Users,
  Lock,
  Heart,
  CalendarClock,
  ShieldCheck,
  PartyPopper,
  ArrowRight,
  KeyRound,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import {
  HeroChristmasScene,
} from '../components/ChristmasIllustrations';
import { CHRISTMAS_IMAGES } from '../assets/christmasImages';

const STEPS = [
  {
    step: '01',
    title: 'Create or Join a Group',
    desc: 'Set your gift budget and reveal date, then share your unique invite code with friends, family, or coworkers.',
    icon: Users,
    image: CHRISTMAS_IMAGES.penguinGift,
    alt: 'Cute Christmas penguin holding a candy cane and present',
  },
  {
    step: '02',
    title: 'Build Your Wishlist',
    desc: 'Add gift ideas, helpful descriptions, and optional product links so your Secret Santa knows what brings you joy.',
    icon: Heart,
    image: CHRISTMAS_IMAGES.wishlistScene,
    alt: 'Snowman and Christmas elf writing a holiday wishlist',
  },
  {
    step: '03',
    title: 'Secret Santa Draw',
    desc: 'With one click, our random matcher assigns everyone a secret recipient — never yourself, and completely private.',
    icon: KeyRound,
    image: CHRISTMAS_IMAGES.lockedGift,
    alt: 'Mystery Secret Santa gift locked with a golden padlock',
  },
  {
    step: '04',
    title: 'Celebrate Reveal Day',
    desc: 'Watch the live countdown tick down. When Reveal Day arrives, unlock all giver-recipient pairs together!',
    icon: PartyPopper,
    image: CHRISTMAS_IMAGES.revealCelebration,
    alt: 'Santa, reindeer, snowman, and elf celebrating Reveal Day',
  },
];

const FEATURES = [
  {
    title: '100% Anonymous Matching',
    desc: 'Assignments are strictly protected on the server. Nobody can peek at anyone else’s match before Reveal Day.',
    icon: ShieldCheck,
    accent: 'bg-red-50 text-[#C62828] border-[#C62828]/20',
  },
  {
    title: 'Private Recipient Wishlists',
    desc: 'Only your assigned Secret Santa can see your wishlist for that exchange — keeping gift-giving thoughtful and stress-free.',
    icon: Heart,
    accent: 'bg-emerald-50 text-[#165B33] border-[#165B33]/20',
  },
  {
    title: 'Countdown & Reveal Lock',
    desc: 'A live countdown builds excitement while the backend enforces the reveal lock until the exact date arrives.',
    icon: Lock,
    accent: 'bg-amber-50 text-[#B7791F] border-[#F8B229]/40',
  },
  {
    title: 'Effortless Invite Codes',
    desc: 'Every group gets an automatic 8-character North Pole invite code with duplicate-membership protection.',
    icon: Gift,
    accent: 'bg-red-50 text-[#C62828] border-[#C62828]/20',
  },
  {
    title: 'Clear Gift Budgets',
    desc: 'Set fair spending limits per group so everyone feels comfortable and joyful exchanging presents.',
    icon: Sparkles,
    accent: 'bg-emerald-50 text-[#165B33] border-[#165B33]/20',
  },
  {
    title: 'Festive Reveal Celebration',
    desc: 'Once the timer hits zero, unlock the grand reveal screen showing every Secret Santa pair in your group.',
    icon: CalendarClock,
    accent: 'bg-amber-50 text-[#B7791F] border-[#F8B229]/40',
  },
];

export default function LandingPage() {
  const { isAuthenticated } = useAuth();

  return (
    <div className="pb-16">
      {/* Hero Section */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 pt-10 pb-16 sm:pt-14 sm:pb-24">
        <div className="grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-6 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#165B33]/10 border border-[#165B33]/25 text-[#165B33] font-bold text-xs sm:text-sm">
              <Sparkles className="w-4 h-4 text-[#F8B229]" />
              <span>Anonymous Christmas Gift Exchange</span>
            </div>

            <h1 className="font-display font-bold text-4xl sm:text-5xl lg:text-[3.4rem] leading-tight text-[#0B3D2E]">
              Make This Christmas{' '}
              <span className="text-[#C62828] relative inline-block">
                Extra Special!
                <span className="absolute -bottom-1 left-0 right-0 h-2 bg-[#F8B229]/40 rounded-full -z-10" />
              </span>
            </h1>

            <p className="text-base sm:text-lg text-[#0B3D2E]/80 max-w-xl mx-auto lg:mx-0 leading-relaxed font-medium">
              Organize joyful Secret Santa gift exchanges with family, friends, and coworkers.
              Create groups in seconds, share wishlists privately, and celebrate together on Reveal Day.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5 pt-2">
              {isAuthenticated ? (
                <Link
                  to="/dashboard"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[#C62828] text-white font-bold text-base shadow-lg hover:bg-[#9E1B1B] hover:-translate-y-0.5 transition-all border-2 border-[#F8B229]/50"
                >
                  Go to My Dashboard
                  <ArrowRight className="w-5 h-5" />
                </Link>
              ) : (
                <>
                  <Link
                    to="/register"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[#C62828] text-white font-bold text-base shadow-lg hover:bg-[#9E1B1B] hover:-translate-y-0.5 transition-all border-2 border-[#F8B229]/50"
                  >
                    Get Started Free
                    <ArrowRight className="w-5 h-5" />
                  </Link>
                  <Link
                    to="/login"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-white text-[#165B33] font-bold text-base border-2 border-[#165B33] hover:bg-[#165B33] hover:text-white transition-all shadow-sm"
                  >
                    Login
                  </Link>
                </>
              )}
            </div>

            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-6 pt-3 text-xs sm:text-sm font-bold text-[#0B3D2E]/75">
              <span className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-[#165B33]" />
                Fair Random Draw
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-[#C62828]" />
                Private Wishlists
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-[#F8B229]" />
                Backend-Locked Reveals
              </span>
            </div>
          </div>

          <div className="lg:col-span-6">
            <HeroChristmasScene />
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="bg-white/75 border-y-2 border-[#F8B229]/30 py-16 sm:py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-12 space-y-3">
            <span className="inline-block px-4 py-1 rounded-full bg-[#C62828]/10 text-[#C62828] font-bold text-xs uppercase tracking-wider">
              Simple &amp; Magical
            </span>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#0B3D2E]">
              How SecretGift Works
            </h2>
            <p className="text-[#0B3D2E]/75 font-medium">
              Four easy steps from creating your holiday group to unwrapping the big reveal.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {STEPS.map((item) => (
              <div
                key={item.step}
                className="bg-[#FFF8E7] rounded-3xl p-6 border-2 border-[#F8B229]/45 shadow-card hover:-translate-y-1 transition-transform flex flex-col items-center text-center"
              >
                <div className="w-full flex items-center justify-between mb-3">
                  <span className="font-display font-bold text-sm px-3 py-1 rounded-full bg-[#165B33] text-white">
                    Step {item.step}
                  </span>
                  <item.icon className="w-5 h-5 text-[#C62828]" />
                </div>
                <div className="w-full aspect-square max-w-[160px] rounded-2xl overflow-hidden border-2 border-[#F8B229]/50 bg-white shadow-sm my-2">
                  <img
                    src={item.image}
                    alt={item.alt}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <h3 className="font-display font-bold text-lg text-[#0B3D2E] mt-2 mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-[#0B3D2E]/75 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-20">
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-3">
          <span className="inline-block px-4 py-1 rounded-full bg-[#165B33]/10 text-[#165B33] font-bold text-xs uppercase tracking-wider">
            Built For Holiday Joy
          </span>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#0B3D2E]">
            Everything You Need for Secret Santa
          </h2>
          <p className="text-[#0B3D2E]/75 font-medium">
            Thoughtfully designed with real privacy, clean wishlists, and festive cheer.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {FEATURES.map((feature) => (
            <div
              key={feature.title}
              className="bg-white rounded-3xl p-6 border-2 border-[#F8B229]/30 shadow-card hover:border-[#F8B229] transition-all"
            >
              <div
                className={`w-12 h-12 rounded-2xl border flex items-center justify-center mb-4 ${feature.accent}`}
              >
                <feature.icon className="w-6 h-6" />
              </div>
              <h3 className="font-display font-bold text-xl text-[#0B3D2E] mb-2">
                {feature.title}
              </h3>
              <p className="text-sm text-[#0B3D2E]/75 leading-relaxed">{feature.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Festive Cast CTA Banner */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6">
        <div className="bg-gradient-to-r from-[#C62828] via-[#B71C1C] to-[#165B33] rounded-[2rem] p-8 sm:p-10 text-white shadow-festive border-4 border-[#F8B229]/70 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-3xl overflow-hidden border-2 border-[#F8B229] bg-[#FFF8E7] shrink-0 shadow-lg animate-floatSlow">
            <img
              src={CHRISTMAS_IMAGES.elfGift}
              alt="Cheerful Christmas elf holding a wrapped gift box"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="text-center md:text-left flex-1 space-y-2">
            <h2 className="font-display font-bold text-2xl sm:text-3xl">
              Ready to Start Your Gift Exchange?
            </h2>
            <p className="text-sm sm:text-base text-[#FFF8E7]/90">
              Create your SecretGift account in seconds and invite your favorite people!
            </p>
          </div>
          <Link
            to={isAuthenticated ? '/dashboard' : '/register'}
            className="shrink-0 inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#F8B229] text-[#0B3D2E] font-extrabold text-base hover:bg-[#FFD54F] shadow-lg transition-all"
          >
            {isAuthenticated ? 'Open Dashboard' : 'Get Started Now'}
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>
    </div>
  );
}
