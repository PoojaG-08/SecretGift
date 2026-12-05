import { useCallback, useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  Calendar,
  DollarSign,
  ExternalLink,
  Gift,
  Heart,
  Lock,
  Sparkles,
} from 'lucide-react';
import { assignmentAPI, wishlistAPI } from '../services/api';
import { useToast } from '../context/ToastContext';
import CountdownTimer from '../components/CountdownTimer';
import LoadingSpinner from '../components/LoadingSpinner';
import {
  CharacterAvatar,
} from '../components/ChristmasIllustrations';
import { CHRISTMAS_IMAGES } from '../assets/christmasImages';

export default function MySecretSantaPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const toast = useToast();

  const [data, setData] = useState(null);
  const [wishlist, setWishlist] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadAssignment = useCallback(async () => {
    try {
      const [assignRes, wishRes] = await Promise.all([
        assignmentAPI.getMine(id),
        wishlistAPI.getRecipientWishlist(id),
      ]);
      setData(assignRes.data);
      setWishlist(wishRes.data.items || []);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Could not load your Secret Santa match');
      navigate(`/groups/${id}`);
    } finally {
      setLoading(false);
    }
  }, [id, navigate, toast]);

  useEffect(() => {
    loadAssignment();
  }, [loadAssignment]);

  if (loading || !data) {
    return <LoadingSpinner message="Fetching your secret assignment..." />;
  }

  const { group, assignment } = data;
  const recipient = assignment.recipient;

  const priorityBadge = {
    high: 'bg-[#C62828]/15 text-[#C62828]',
    medium: 'bg-[#F8B229]/25 text-[#9C6500]',
    low: 'bg-[#165B33]/15 text-[#165B33]',
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-6">
      <Link
        to={`/groups/${id}`}
        className="inline-flex items-center gap-1.5 text-sm font-bold text-[#165B33] hover:text-[#C62828]"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to {group.name}
      </Link>

      {/* Secret Match Reveal Card */}
      <section className="relative bg-gradient-to-br from-[#C62828] via-[#B71C1C] to-[#0B3D2E] text-white rounded-[2rem] p-7 sm:p-10 shadow-festive border-4 border-[#F8B229]/70 overflow-hidden">
        <span className="sparkle-item absolute top-6 right-8 text-[#F8B229] text-2xl">✦</span>
        <span className="sparkle-item absolute bottom-8 left-8 text-[#FFD54F] text-lg" style={{ animationDelay: '0.8s' }}>✧</span>

        <div className="grid md:grid-cols-12 gap-8 items-center">
          <div className="md:col-span-7 space-y-4 text-center md:text-left">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/15 border border-[#F8B229]/40 text-[#FFD54F] text-xs font-extrabold uppercase tracking-wider">
              <Lock className="w-3.5 h-3.5" />
              Top Secret Assignment
            </div>

            <h1 className="font-display font-bold text-3xl sm:text-4xl">
              You Are Secret Santa For:
            </h1>

            <div className="inline-flex items-center gap-4 bg-[#FFF8E7] text-[#0B3D2E] px-5 py-4 rounded-3xl shadow-xl border-2 border-[#F8B229]">
              <CharacterAvatar character={recipient.avatarCharacter} size="lg" />
              <div className="text-left">
                <p className="text-xs font-extrabold uppercase tracking-wider text-[#C62828]">
                  Lucky Recipient
                </p>
                <p className="font-display font-bold text-2xl sm:text-3xl text-[#0B3D2E]">
                  {recipient.name}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap justify-center md:justify-start gap-3 pt-2 text-sm font-bold">
              <div className="inline-flex items-center gap-1.5 bg-white/15 px-4 py-2 rounded-2xl">
                <DollarSign className="w-4 h-4 text-[#F8B229]" />
                Gift Budget: ${group.budget}
              </div>
              <div className="inline-flex items-center gap-1.5 bg-white/15 px-4 py-2 rounded-2xl">
                <Calendar className="w-4 h-4 text-[#F8B229]" />
                Reveal: {new Date(group.revealDate).toLocaleDateString()}
              </div>
            </div>
          </div>

          <div className="md:col-span-5 bg-[#FFF8E7] text-[#0B3D2E] rounded-3xl p-5 border-2 border-[#F8B229] space-y-4 text-center">
            <div className="w-36 h-36 mx-auto rounded-3xl overflow-hidden border-2 border-[#F8B229]/60 bg-white shadow-sm animate-floatSlow">
              <img
                src={CHRISTMAS_IMAGES.elfGift}
                alt="Christmas elf holding your secret gift"
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <p className="text-xs font-extrabold uppercase tracking-wider text-[#C62828] mb-2">
                Countdown to Reveal Day
              </p>
              <CountdownTimer targetDate={group.revealDate} />
            </div>
            <p className="text-xs text-[#0B3D2E]/75 font-semibold">
              Keep your identity hidden until the countdown ends!
            </p>
          </div>
        </div>
      </section>

      {/* Recipient Wishlist */}
      <section className="bg-white rounded-[2rem] p-6 sm:p-8 border-2 border-[#F8B229]/45 shadow-card">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-[#C62828]/10 text-[#C62828] flex items-center justify-center">
              <Heart className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-display font-bold text-2xl text-[#0B3D2E]">
                {recipient.name}&apos;s Wishlist
              </h2>
              <p className="text-xs font-semibold text-[#0B3D2E]/70">
                Only you (their assigned Secret Santa) can see these gift ideas.
              </p>
            </div>
          </div>
          <span className="inline-flex items-center gap-1.5 text-xs font-bold px-3.5 py-1.5 rounded-full bg-[#165B33]/10 text-[#165B33]">
            <Sparkles className="w-3.5 h-3.5 text-[#F8B229]" />
            {wishlist.length} {wishlist.length === 1 ? 'Item' : 'Items'}
          </span>
        </div>

        {wishlist.length === 0 ? (
          <div className="bg-[#FFF8E7] rounded-3xl p-8 text-center border-2 border-dashed border-[#F8B229]/60">
            <Gift className="w-10 h-10 text-[#C62828] mx-auto mb-3" />
            <h3 className="font-display font-bold text-xl text-[#0B3D2E] mb-1">
              Wishlist is Empty So Far
            </h3>
            <p className="text-sm text-[#0B3D2E]/75 max-w-md mx-auto">
              {recipient.name} hasn&apos;t added any wishlist items yet. Check back soon, or surprise
              them with a thoughtful gift within the ${group.budget} budget!
            </p>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 gap-4">
            {wishlist.map((item) => (
              <div
                key={item._id}
                className="bg-[#FFF8E7]/70 rounded-2xl p-5 border-2 border-[#F8B229]/35 flex flex-col justify-between gap-3"
              >
                <div className="space-y-2">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-display font-bold text-lg text-[#0B3D2E]">
                      {item.title}
                    </h3>
                    <span
                      className={`text-[11px] font-extrabold uppercase px-2.5 py-0.5 rounded-full shrink-0 ${
                        priorityBadge[item.priority] || priorityBadge.medium
                      }`}
                    >
                      {item.priority}
                    </span>
                  </div>
                  {item.description && (
                    <p className="text-sm text-[#0B3D2E]/80 leading-relaxed">
                      {item.description}
                    </p>
                  )}
                </div>

                {item.link && (
                  <a
                    href={item.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#C62828] hover:text-[#165B33] pt-1"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    View Product Link
                  </a>
                )}
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
