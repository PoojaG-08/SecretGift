import { useCallback, useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Lock, PartyPopper, Sparkles } from 'lucide-react';
import { assignmentAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import CountdownTimer from '../components/CountdownTimer';
import LoadingSpinner from '../components/LoadingSpinner';
import {
  CharacterAvatar,
} from '../components/ChristmasIllustrations';
import { CHRISTMAS_IMAGES } from '../assets/christmasImages';

export default function FinalRevealPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const toast = useToast();

  const [loading, setLoading] = useState(true);
  const [lockedInfo, setLockedInfo] = useState(null);
  const [revealData, setRevealData] = useState(null);

  const loadReveal = useCallback(async () => {
    setLoading(true);
    try {
      const { data } = await assignmentAPI.getReveal(id);
      setRevealData(data);
      setLockedInfo(null);
    } catch (err) {
      if (err.response?.status === 403 && err.response?.data?.locked) {
        setLockedInfo({
          revealDate: err.response.data.revealDate,
          message: err.response.data.message,
        });
        setRevealData(null);
      } else {
        toast.error(err.response?.data?.message || 'Could not load final reveal');
        navigate(`/groups/${id}`);
      }
    } finally {
      setLoading(false);
    }
  }, [id, navigate, toast]);

  useEffect(() => {
    loadReveal();
  }, [loadReveal]);

  if (loading) {
    return <LoadingSpinner message="Checking the North Pole vault..." />;
  }

  // Locked State (before revealDate)
  if (lockedInfo) {
    return (
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-10 space-y-6">
        <Link
          to={`/groups/${id}`}
          className="inline-flex items-center gap-1.5 text-sm font-bold text-[#165B33] hover:text-[#C62828]"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Group
        </Link>

        <div className="bg-white rounded-[2rem] p-8 sm:p-12 border-2 border-[#F8B229]/60 shadow-festive text-center space-y-6">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#C62828]/10 text-[#C62828] font-extrabold text-xs uppercase tracking-wider">
            <Lock className="w-4 h-4" />
            Locked Until Reveal Day
          </div>

          <div className="w-56 h-56 mx-auto rounded-3xl overflow-hidden border-2 border-[#F8B229]/70 bg-[#FFF8E7] shadow-lg animate-floatSlow">
            <img
              src={CHRISTMAS_IMAGES.lockedGift}
              alt="Locked mystery Secret Santa gift box"
              className="w-full h-full object-cover"
            />
          </div>

          <div className="space-y-2 max-w-md mx-auto">
            <h1 className="font-display font-bold text-3xl text-[#0B3D2E]">
              Shhh! It&apos;s Still a Secret!
            </h1>
            <p className="text-sm sm:text-base text-[#0B3D2E]/75">
              All Secret Santa pairings are securely locked on the server until{' '}
              <strong>{new Date(lockedInfo.revealDate).toLocaleString()}</strong>.
            </p>
          </div>

          <div className="max-w-md mx-auto">
            <CountdownTimer targetDate={lockedInfo.revealDate} onUnlock={loadReveal} />
          </div>

          <div className="pt-2">
            <Link
              to={`/groups/${id}/my-santa`}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#165B33] text-white font-bold text-sm hover:bg-[#0B3D2E] shadow-md"
            >
              View My Own Secret Match
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    );
  }

  // Unlocked Celebration State (after revealDate)
  const confettiPieces = Array.from({ length: 18 }, (_, i) => ({
    id: i,
    left: `${(i * 5.7) % 98}%`,
    delay: `${(i % 6) * 0.45}s`,
    color: i % 3 === 0 ? '#C62828' : i % 3 === 1 ? '#F8B229' : '#165B33',
  }));

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-8">
      <Link
        to={`/groups/${id}`}
        className="inline-flex items-center gap-1.5 text-sm font-bold text-[#165B33] hover:text-[#C62828]"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to {revealData.group.name}
      </Link>

      {/* Celebration Header */}
      <section className="relative bg-gradient-to-r from-[#C62828] via-[#B71C1C] to-[#165B33] text-white rounded-[2rem] p-8 sm:p-10 border-4 border-[#F8B229] shadow-festive overflow-hidden text-center">
        {/* Confetti Animation */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
          {confettiPieces.map((piece) => (
            <span
              key={piece.id}
              className="confetti-piece absolute top-0 w-3 h-3 rounded-sm"
              style={{
                left: piece.left,
                animationDelay: piece.delay,
                backgroundColor: piece.color,
              }}
            />
          ))}
        </div>

        <div className="relative z-10 space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/15 border border-[#F8B229]/50 text-[#FFD54F] text-xs font-extrabold uppercase tracking-wider">
            <PartyPopper className="w-4 h-4" />
            Christmas Grand Reveal
          </div>

          <div className="max-w-sm mx-auto rounded-3xl overflow-hidden border-2 border-[#F8B229] bg-[#FFF8E7] shadow-xl">
            <img
              src={CHRISTMAS_IMAGES.revealCelebration}
              alt="Santa, reindeer, snowman, and elf celebrating the grand reveal"
              className="w-full h-auto object-cover"
            />
          </div>

          <h1 className="font-display font-bold text-3xl sm:text-5xl">
            The Secret Is Out!
          </h1>
          <p className="text-sm sm:text-base text-[#FFF8E7]/90 max-w-xl mx-auto">
            Here is every Secret Santa giver and recipient pair for{' '}
            <strong>{revealData.group.name}</strong>. Happy Holidays!
          </p>
        </div>
      </section>

      {/* Giver -> Recipient Pairs */}
      <section className="grid sm:grid-cols-2 gap-5">
        {revealData.assignments.map((pair) => {
          const isMe = pair.giver?._id === user?._id || pair.recipient?._id === user?._id;
          return (
            <div
              key={pair._id}
              className={`rounded-3xl p-5 border-2 shadow-card transition-all ${
                isMe
                  ? 'bg-[#FFF8E7] border-[#C62828] ring-2 ring-[#F8B229]/50'
                  : 'bg-white border-[#F8B229]/40'
              }`}
            >
              {isMe && (
                <div className="inline-flex items-center gap-1 text-[11px] font-extrabold uppercase tracking-wider text-[#C62828] mb-2">
                  <Sparkles className="w-3.5 h-3.5 text-[#F8B229]" />
                  Your Exchange Pair
                </div>
              )}

              <div className="flex items-center justify-between gap-3">
                {/* Giver */}
                <div className="flex items-center gap-2.5 min-w-0 flex-1">
                  <CharacterAvatar character={pair.giver?.avatarCharacter} size="md" />
                  <div className="min-w-0">
                    <p className="text-[10px] font-extrabold uppercase tracking-wider text-[#165B33]">
                      Secret Santa
                    </p>
                    <p className="font-display font-bold text-base sm:text-lg text-[#0B3D2E] truncate">
                      {pair.giver?.name}
                    </p>
                  </div>
                </div>

                {/* Arrow */}
                <div className="shrink-0 w-9 h-9 rounded-full bg-[#F8B229]/25 flex items-center justify-center text-[#C62828]">
                  <ArrowRight className="w-4 h-4" />
                </div>

                {/* Recipient */}
                <div className="flex items-center gap-2.5 min-w-0 flex-1 justify-end text-right">
                  <div className="min-w-0">
                    <p className="text-[10px] font-extrabold uppercase tracking-wider text-[#C62828]">
                      Gifted To
                    </p>
                    <p className="font-display font-bold text-base sm:text-lg text-[#0B3D2E] truncate">
                      {pair.recipient?.name}
                    </p>
                  </div>
                  <CharacterAvatar character={pair.recipient?.avatarCharacter} size="md" />
                </div>
              </div>
            </div>
          );
        })}
      </section>
    </div>
  );
}
