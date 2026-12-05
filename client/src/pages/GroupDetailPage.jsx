import { useCallback, useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  Calendar,
  Check,
  Copy,
  Crown,
  DollarSign,
  Edit3,
  Gift,
  LogOut,
  PartyPopper,
  Sparkles,
  Trash2,
  Users,
  X,
} from 'lucide-react';
import { groupAPI } from '../services/api';
import { useToast } from '../context/ToastContext';
import CountdownTimer from '../components/CountdownTimer';
import LoadingSpinner from '../components/LoadingSpinner';
import {
  CharacterAvatar,
} from '../components/ChristmasIllustrations';
import { CHRISTMAS_IMAGES } from '../assets/christmasImages';

export default function GroupDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const toast = useToast();

  const [group, setGroup] = useState(null);
  const [loading, setLoading] = useState(true);
  const [startingExchange, setStartingExchange] = useState(false);
  const [copied, setCopied] = useState(false);

  // Edit modal
  const [showEdit, setShowEdit] = useState(false);
  const [editForm, setEditForm] = useState({
    name: '',
    description: '',
    budget: '',
    revealDate: '',
  });
  const [savingEdit, setSavingEdit] = useState(false);

  const loadGroup = useCallback(async () => {
    try {
      const { data } = await groupAPI.getById(id);
      setGroup(data.group);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Unable to load group');
      navigate('/dashboard');
    } finally {
      setLoading(false);
    }
  }, [id, navigate, toast]);

  useEffect(() => {
    loadGroup();
  }, [loadGroup]);

  const handleCopyCode = async () => {
    if (!group) return;
    try {
      await navigator.clipboard.writeText(group.inviteCode);
      setCopied(true);
      toast.success(`Copied invite code ${group.inviteCode}`);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.info(`Invite code: ${group.inviteCode}`);
    }
  };

  const handleStartExchange = async () => {
    if (!group) return;
    if (group.memberCount < 3) {
      toast.error('At least 3 members are required to start the gift exchange.');
      return;
    }

    setStartingExchange(true);
    try {
      const { data } = await groupAPI.startExchange(group._id);
      toast.success(data.message || 'Secret Santa assignments generated!');
      await loadGroup();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Could not start gift exchange');
    } finally {
      setStartingExchange(false);
    }
  };

  const openEditModal = () => {
    if (!group) return;
    const localDate = new Date(
      new Date(group.revealDate).getTime() - new Date().getTimezoneOffset() * 60000
    )
      .toISOString()
      .slice(0, 16);

    setEditForm({
      name: group.name,
      description: group.description || '',
      budget: String(group.budget),
      revealDate: localDate,
    });
    setShowEdit(true);
  };

  const handleSaveEdit = async (e) => {
    e.preventDefault();
    setSavingEdit(true);
    try {
      const payload = {
        name: editForm.name.trim(),
        description: editForm.description.trim(),
      };
      if (group.status === 'open') {
        payload.budget = Number(editForm.budget);
        payload.revealDate = new Date(editForm.revealDate).toISOString();
      }
      await groupAPI.update(group._id, payload);
      toast.success('Group details updated!');
      setShowEdit(false);
      await loadGroup();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to update group');
    } finally {
      setSavingEdit(false);
    }
  };

  const handleDeleteGroup = async () => {
    if (!window.confirm(`Are you sure you want to delete "${group.name}"? This cannot be undone.`)) {
      return;
    }
    try {
      await groupAPI.delete(group._id);
      toast.success('Group deleted');
      navigate('/dashboard');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Could not delete group');
    }
  };

  const handleLeaveGroup = async () => {
    if (!window.confirm(`Leave "${group.name}"?`)) return;
    try {
      await groupAPI.leave(group._id);
      toast.info('You left the group');
      navigate('/dashboard');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Could not leave group');
    }
  };

  if (loading || !group) {
    return <LoadingSpinner message="Loading group details..." />;
  }

  const isAssigned = group.status === 'assigned';
  const canStart = group.isCreator && !isAssigned && group.memberCount >= 3;

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-6">
      <Link
        to="/dashboard"
        className="inline-flex items-center gap-1.5 text-sm font-bold text-[#165B33] hover:text-[#C62828] transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to Dashboard
      </Link>

      {/* Group Header Card */}
      <section className="bg-white rounded-[2rem] p-6 sm:p-8 border-2 border-[#F8B229]/50 shadow-festive">
        <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6">
          <div className="space-y-3 flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <span
                className={`px-3 py-1 rounded-full text-xs font-extrabold ${
                  isAssigned
                    ? 'bg-[#165B33]/15 text-[#165B33]'
                    : 'bg-[#C62828]/10 text-[#C62828]'
                }`}
              >
                {isAssigned ? 'Gift Exchange Active' : 'Open for Joining'}
              </span>
              {group.isCreator && (
                <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-extrabold bg-[#0B3D2E] text-[#F8B229]">
                  <Crown className="w-3.5 h-3.5" /> Group Host
                </span>
              )}
            </div>

            <h1 className="font-display font-bold text-3xl sm:text-4xl text-[#0B3D2E]">
              {group.name}
            </h1>

            {group.description && (
              <p className="text-sm sm:text-base text-[#0B3D2E]/80 max-w-2xl">
                {group.description}
              </p>
            )}

            <div className="flex flex-wrap gap-3 pt-2">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-2xl bg-[#FFF8E7] border border-[#F8B229]/45 text-sm font-bold">
                <DollarSign className="w-4 h-4 text-[#165B33]" />
                Gift Budget: ${group.budget}
              </div>
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-2xl bg-[#FFF8E7] border border-[#F8B229]/45 text-sm font-bold">
                <Calendar className="w-4 h-4 text-[#C62828]" />
                Reveal: {new Date(group.revealDate).toLocaleString()}
              </div>
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-2xl bg-[#FFF8E7] border border-[#F8B229]/45 text-sm font-bold">
                <Users className="w-4 h-4 text-[#0B3D2E]" />
                {group.memberCount} Members
              </div>
            </div>
          </div>

          {/* Right Invite & Countdown Box */}
          <div className="lg:w-80 bg-[#FFF8E7] rounded-3xl p-5 border-2 border-[#F8B229]/50 space-y-4 shrink-0">
            <div>
              <p className="text-xs font-extrabold uppercase tracking-wider text-[#0B3D2E]/70 mb-1.5">
                Invitation Code
              </p>
              <div className="flex items-center justify-between gap-2 bg-white px-4 py-2.5 rounded-2xl border border-[#F8B229]/40">
                <span className="font-display font-bold text-xl tracking-widest text-[#C62828]">
                  {group.inviteCode}
                </span>
                <button
                  type="button"
                  onClick={handleCopyCode}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-[#165B33] text-white text-xs font-bold hover:bg-[#0B3D2E]"
                >
                  {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  {copied ? 'Copied' : 'Copy'}
                </button>
              </div>
            </div>

            <div>
              <p className="text-xs font-extrabold uppercase tracking-wider text-[#0B3D2E]/70 mb-2">
                Countdown to Reveal Day
              </p>
              <CountdownTimer targetDate={group.revealDate} />
            </div>
          </div>
        </div>

        {/* Action Bar */}
        <div className="mt-7 pt-6 border-t border-[#F8B229]/30 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-3">
            {isAssigned ? (
              <>
                <Link
                  to={`/groups/${group._id}/my-santa`}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#C62828] text-white font-bold text-sm hover:bg-[#9E1B1B] shadow-md transition-all"
                >
                  <Gift className="w-4 h-4" />
                  My Secret Santa
                </Link>
                <Link
                  to={`/groups/${group._id}/reveal`}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#F8B229] text-[#0B3D2E] font-extrabold text-sm hover:bg-[#FFD54F] shadow-md transition-all"
                >
                  <PartyPopper className="w-4 h-4" />
                  {group.isRevealed ? 'View Final Reveal' : 'Final Reveal Status'}
                </Link>
              </>
            ) : group.isCreator ? (
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={handleStartExchange}
                  disabled={!canStart || startingExchange}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#C62828] text-white font-bold text-sm hover:bg-[#9E1B1B] disabled:opacity-50 disabled:cursor-not-allowed shadow-md transition-all"
                >
                  <Sparkles className="w-4 h-4 text-[#F8B229]" />
                  {startingExchange ? 'Generating Matches...' : 'Start Gift Exchange'}
                </button>
                {group.memberCount < 3 && (
                  <span className="text-xs font-bold text-[#C62828] bg-[#C62828]/10 px-3 py-1.5 rounded-full">
                    Need at least 3 members ({group.memberCount}/3 joined)
                  </span>
                )}
              </div>
            ) : (
              <span className="text-sm font-bold text-[#165B33] bg-[#165B33]/10 px-4 py-2 rounded-full">
                Waiting for host ({group.creator?.name}) to start the gift exchange...
              </span>
            )}
          </div>

          <div className="flex items-center gap-2">
            {group.isCreator ? (
              <>
                <button
                  type="button"
                  onClick={openEditModal}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-[#165B33]/30 text-[#165B33] text-xs font-bold hover:bg-[#165B33]/10"
                >
                  <Edit3 className="w-3.5 h-3.5" />
                  Edit Group
                </button>
                <button
                  type="button"
                  onClick={handleDeleteGroup}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-[#C62828]/30 text-[#C62828] text-xs font-bold hover:bg-[#C62828]/10"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  Delete
                </button>
              </>
            ) : (
              !isAssigned && (
                <button
                  type="button"
                  onClick={handleLeaveGroup}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-[#C62828]/30 text-[#C62828] text-xs font-bold hover:bg-[#C62828]/10"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  Leave Group
                </button>
              )
            )}
          </div>
        </div>
      </section>

      {/* Members List */}
      <section className="grid lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-8 bg-white rounded-[2rem] p-6 sm:p-8 border-2 border-[#F8B229]/40 shadow-card">
          <div className="flex items-center justify-between mb-5">
            <h2 className="font-display font-bold text-2xl text-[#0B3D2E]">
              Group Members ({group.memberCount})
            </h2>
            {!isAssigned && (
              <span className="text-xs font-bold text-[#0B3D2E]/65">
                Minimum 3 required to draw
              </span>
            )}
          </div>

          <div className="grid sm:grid-cols-2 gap-3.5">
            {group.members.map((member) => {
              const isHost = member._id === group.creator?._id;
              return (
                <div
                  key={member._id}
                  className="flex items-center gap-3 p-3.5 rounded-2xl bg-[#FFF8E7]/70 border border-[#F8B229]/35"
                >
                  <CharacterAvatar character={member.avatarCharacter} size="md" />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <p className="font-bold text-[#0B3D2E] truncate">{member.name}</p>
                      {isHost && (
                        <span className="text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-full bg-[#F8B229] text-[#0B3D2E]">
                          Host
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-[#0B3D2E]/65 truncate">{member.email}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Festive Tip Sidebar */}
        <div className="lg:col-span-4 bg-gradient-to-b from-[#0B3D2E] to-[#165B33] text-[#FFF8E7] rounded-[2rem] p-6 border-2 border-[#F8B229]/60 shadow-festive text-center space-y-4">
          <div className="w-40 h-40 mx-auto rounded-3xl overflow-hidden border-2 border-[#F8B229]/70 bg-[#FFF8E7] shadow-md">
            <img
              src={isAssigned ? CHRISTMAS_IMAGES.elfGift : CHRISTMAS_IMAGES.penguinGift}
              alt={isAssigned ? 'Christmas elf with gift' : 'Christmas penguin inviting friends'}
              className="w-full h-full object-cover"
            />
          </div>
          <h3 className="font-display font-bold text-xl text-[#F8B229]">
            {isAssigned ? 'Matches Are Ready!' : 'Invite Your Crew!'}
          </h3>
          <p className="text-sm text-[#FFF8E7]/85 leading-relaxed">
            {isAssigned
              ? 'Everyone has a secret recipient. Check "My Secret Santa" to see who you are gifting and view their wishlist!'
              : `Share code "${group.inviteCode}" with your friends and family so they can join before you start the exchange.`}
          </p>
          <Link
            to="/wishlist"
            className="inline-block w-full py-2.5 rounded-full bg-[#F8B229] text-[#0B3D2E] font-extrabold text-sm hover:bg-[#FFD54F] transition-colors"
          >
            Update My Wishlist
          </Link>
        </div>
      </section>

      {/* Edit Group Modal */}
      {showEdit && (
        <div className="fixed inset-0 z-50 bg-[#0B3D2E]/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-[2rem] max-w-lg w-full p-6 sm:p-8 shadow-2xl border-2 border-[#F8B229]">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-display font-bold text-2xl text-[#0B3D2E]">Edit Group</h2>
              <button
                type="button"
                onClick={() => setShowEdit(false)}
                className="p-2 rounded-full hover:bg-[#FFF8E7]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleSaveEdit} className="space-y-4">
              <div>
                <label className="block text-sm font-bold text-[#0B3D2E] mb-1">Group Name</label>
                <input
                  type="text"
                  value={editForm.name}
                  onChange={(e) => setEditForm({ ...editForm, name: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-2xl bg-[#FFF8E7]/60 border-2 border-[#F8B229]/40 text-sm font-semibold"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-[#0B3D2E] mb-1">Description</label>
                <textarea
                  rows={3}
                  value={editForm.description}
                  onChange={(e) => setEditForm({ ...editForm, description: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-2xl bg-[#FFF8E7]/60 border-2 border-[#F8B229]/40 text-sm font-semibold"
                />
              </div>
              {group.status === 'open' ? (
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-bold text-[#0B3D2E] mb-1">
                      Budget ($)
                    </label>
                    <input
                      type="number"
                      min="1"
                      value={editForm.budget}
                      onChange={(e) => setEditForm({ ...editForm, budget: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-2xl bg-[#FFF8E7]/60 border-2 border-[#F8B229]/40 text-sm font-semibold"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-[#0B3D2E] mb-1">
                      Reveal Date
                    </label>
                    <input
                      type="datetime-local"
                      value={editForm.revealDate}
                      onChange={(e) => setEditForm({ ...editForm, revealDate: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-2xl bg-[#FFF8E7]/60 border-2 border-[#F8B229]/40 text-sm font-semibold"
                      required
                    />
                  </div>
                </div>
              ) : (
                <p className="text-xs font-bold text-[#C62828] bg-[#C62828]/10 p-3 rounded-xl">
                  Budget and reveal date are locked once Secret Santa assignments are generated.
                </p>
              )}
              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setShowEdit(false)}
                  className="px-5 py-2.5 rounded-full text-sm font-bold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={savingEdit}
                  className="px-6 py-2.5 rounded-full bg-[#165B33] text-white text-sm font-bold hover:bg-[#0B3D2E]"
                >
                  {savingEdit ? 'Saving...' : 'Save Changes'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
