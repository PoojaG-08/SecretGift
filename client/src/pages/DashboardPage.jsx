import { useCallback, useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Plus,
  KeyRound,
  Users,
  Gift,
  Calendar,
  Sparkles,
  Copy,
  Check,
  ArrowRight,
  PartyPopper,
  DollarSign,
  X,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { groupAPI } from '../services/api';
import CountdownTimer from '../components/CountdownTimer';
import LoadingSpinner from '../components/LoadingSpinner';
import {
  CharacterAvatar,
} from '../components/ChristmasIllustrations';
import { CHRISTMAS_IMAGES } from '../assets/christmasImages';

export default function DashboardPage() {
  const { user } = useAuth();
  const toast = useToast();

  const [groups, setGroups] = useState([]);
  const [loading, setLoading] = useState(true);
  const [copiedCode, setCopiedCode] = useState('');

  // Create Group Modal
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [createForm, setCreateForm] = useState({
    name: '',
    description: '',
    budget: '25',
    revealDate: '',
  });
  const [creating, setCreating] = useState(false);

  // Join Group Modal
  const [showJoinModal, setShowJoinModal] = useState(false);
  const [inviteCode, setInviteCode] = useState('');
  const [joining, setJoining] = useState(false);

  const fetchGroups = useCallback(async () => {
    try {
      const { data } = await groupAPI.getAll();
      setGroups(data.groups || []);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to load your groups');
    } finally {
      setLoading(false);
    }
  }, [toast]);

  useEffect(() => {
    fetchGroups();
  }, [fetchGroups]);

  const stats = useMemo(() => {
    const now = Date.now();
    const activeExchanges = groups.filter((g) => g.status === 'assigned').length;
    const upcomingGroups = groups
      .filter((g) => new Date(g.revealDate).getTime() > now)
      .sort((a, b) => new Date(a.revealDate) - new Date(b.revealDate));

    return {
      totalGroups: groups.length,
      activeExchanges,
      upcomingCount: upcomingGroups.length,
      nextRevealGroup: upcomingGroups[0] || null,
    };
  }, [groups]);

  const handleCopyCode = async (code) => {
    try {
      await navigator.clipboard.writeText(code);
      setCopiedCode(code);
      toast.success(`Copied invite code ${code}!`);
      setTimeout(() => setCopiedCode(''), 2000);
    } catch {
      toast.info(`Invite code: ${code}`);
    }
  };

  const handleCreateGroup = async (e) => {
    e.preventDefault();
    if (!createForm.name.trim() || !createForm.budget || !createForm.revealDate) {
      toast.error('Please fill in group name, budget, and reveal date.');
      return;
    }

    setCreating(true);
    try {
      const { data } = await groupAPI.create({
        name: createForm.name.trim(),
        description: createForm.description.trim(),
        budget: Number(createForm.budget),
        revealDate: new Date(createForm.revealDate).toISOString(),
      });
      toast.success(`Group "${data.group.name}" created! Invite code: ${data.group.inviteCode}`);
      setShowCreateModal(false);
      setCreateForm({ name: '', description: '', budget: '25', revealDate: '' });
      fetchGroups();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to create group');
    } finally {
      setCreating(false);
    }
  };

  const handleJoinGroup = async (e) => {
    e.preventDefault();
    if (!inviteCode.trim()) {
      toast.error('Please enter an invitation code.');
      return;
    }

    setJoining(true);
    try {
      const { data } = await groupAPI.join(inviteCode.trim());
      toast.success(data.message || 'Joined group successfully!');
      setShowJoinModal(false);
      setInviteCode('');
      fetchGroups();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Could not join group');
    } finally {
      setJoining(false);
    }
  };

  if (loading) {
    return <LoadingSpinner message="Loading your festive dashboard..." />;
  }

  // Default min datetime-local string for create group modal
  const minDateTimeLocal = new Date(Date.now() + 60 * 1000).toISOString().slice(0, 16);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-8">
      {/* Welcome Banner */}
      <section className="bg-gradient-to-r from-[#165B33] via-[#0B3D2E] to-[#165B33] text-white rounded-[2rem] p-6 sm:p-8 shadow-festive border-2 border-[#F8B229]/60 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <CharacterAvatar character={user?.avatarCharacter} size="lg" />
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-[#F8B229]">
              <Sparkles className="w-3.5 h-3.5" />
              North Pole Dashboard
            </div>
            <h1 className="font-display font-bold text-2xl sm:text-3xl mt-0.5">
              Merry Christmas, {user?.name}!
            </h1>
            <p className="text-sm text-[#FFF8E7]/85 mt-1">
              Manage your Secret Santa groups, check your matches, and keep your wishlist ready.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3 w-full lg:w-auto">
          <button
            type="button"
            onClick={() => setShowCreateModal(true)}
            className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-[#C62828] hover:bg-[#9E1B1B] text-white font-bold text-sm shadow-md border border-[#F8B229]/50 transition-all"
          >
            <Plus className="w-4 h-4" />
            Create Group
          </button>
          <button
            type="button"
            onClick={() => setShowJoinModal(true)}
            className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-[#F8B229] hover:bg-[#FFD54F] text-[#0B3D2E] font-extrabold text-sm shadow-md transition-all"
          >
            <KeyRound className="w-4 h-4" />
            Join Group
          </button>
        </div>
      </section>

      {/* Summary Stats & Next Countdown */}
      <section className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
        <div className="bg-white rounded-3xl p-5 border-2 border-[#F8B229]/35 shadow-card flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-[#C62828]/10 text-[#C62828] flex items-center justify-center shrink-0">
            <Users className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-[#0B3D2E]/65">
              Total Groups
            </p>
            <p className="font-display font-bold text-3xl text-[#0B3D2E]">{stats.totalGroups}</p>
          </div>
        </div>

        <div className="bg-white rounded-3xl p-5 border-2 border-[#F8B229]/35 shadow-card flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-[#165B33]/10 text-[#165B33] flex items-center justify-center shrink-0">
            <Gift className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-[#0B3D2E]/65">
              Active Exchanges
            </p>
            <p className="font-display font-bold text-3xl text-[#0B3D2E]">
              {stats.activeExchanges}
            </p>
          </div>
        </div>

        <div className="bg-white rounded-3xl p-5 border-2 border-[#F8B229]/35 shadow-card flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-[#F8B229]/20 text-[#B7791F] flex items-center justify-center shrink-0">
            <Calendar className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-[#0B3D2E]/65">
              Upcoming Reveals
            </p>
            <p className="font-display font-bold text-3xl text-[#0B3D2E]">
              {stats.upcomingCount}
            </p>
          </div>
        </div>

        <div className="bg-white rounded-3xl p-5 border-2 border-[#C62828]/25 shadow-card flex flex-col justify-center">
          <p className="text-xs font-bold uppercase tracking-wider text-[#C62828] mb-1.5">
            Next Reveal Countdown
          </p>
          {stats.nextRevealGroup ? (
            <div>
              <p className="text-xs font-bold text-[#0B3D2E] truncate mb-1.5">
                {stats.nextRevealGroup.name}
              </p>
              <CountdownTimer targetDate={stats.nextRevealGroup.revealDate} compact />
            </div>
          ) : (
            <p className="text-sm font-semibold text-[#0B3D2E]/65">
              No upcoming reveals scheduled
            </p>
          )}
        </div>
      </section>

      {/* Group Cards Section */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="font-display font-bold text-2xl text-[#0B3D2E]">
            Your Secret Santa Groups
          </h2>
          <Link
            to="/wishlist"
            className="text-sm font-bold text-[#C62828] hover:underline inline-flex items-center gap-1"
          >
            Manage My Wishlist
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {groups.length === 0 ? (
          <div className="bg-white rounded-[2rem] border-2 border-dashed border-[#F8B229] p-10 text-center flex flex-col items-center">
            <div className="w-52 h-44 rounded-3xl overflow-hidden border-2 border-[#F8B229]/60 bg-[#FFF8E7] shadow-md mb-5">
              <img
                src={CHRISTMAS_IMAGES.hero}
                alt="Santa, reindeer, snowman, and Christmas tree"
                className="w-full h-full object-cover"
              />
            </div>
            <h3 className="font-display font-bold text-2xl text-[#0B3D2E] mb-2">
              No Gift Exchanges Yet!
            </h3>
            <p className="text-sm text-[#0B3D2E]/75 max-w-md mb-6">
              Create your first Secret Santa group and invite friends, or join an existing group
              with an invitation code.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <button
                type="button"
                onClick={() => setShowCreateModal(true)}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#C62828] text-white font-bold text-sm shadow-md hover:bg-[#9E1B1B]"
              >
                <Plus className="w-4 h-4" />
                Create a Group
              </button>
              <button
                type="button"
                onClick={() => setShowJoinModal(true)}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#165B33] text-white font-bold text-sm shadow-md hover:bg-[#0B3D2E]"
              >
                <KeyRound className="w-4 h-4" />
                Join with Code
              </button>
            </div>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {groups.map((group) => {
              const isAssigned = group.status === 'assigned';
              const isRevealed = group.isRevealed;

              return (
                <div
                  key={group._id}
                  className="bg-white rounded-3xl p-6 border-2 border-[#F8B229]/40 shadow-card hover:shadow-festive transition-all flex flex-col justify-between gap-4"
                >
                  <div className="space-y-3">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <span
                          className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-extrabold ${
                            isRevealed && isAssigned
                              ? 'bg-[#F8B229]/25 text-[#9C6500]'
                              : isAssigned
                              ? 'bg-[#165B33]/15 text-[#165B33]'
                              : 'bg-[#C62828]/10 text-[#C62828]'
                          }`}
                        >
                          {isRevealed && isAssigned
                            ? 'Revealed!'
                            : isAssigned
                            ? 'Exchange Active'
                            : 'Open for Members'}
                        </span>
                        <h3 className="font-display font-bold text-xl text-[#0B3D2E] mt-2">
                          {group.name}
                        </h3>
                      </div>
                      {group.isCreator && (
                        <span className="text-[11px] font-extrabold uppercase tracking-wider px-2.5 py-1 rounded-full bg-[#0B3D2E] text-[#F8B229]">
                          Host
                        </span>
                      )}
                    </div>

                    {group.description && (
                      <p className="text-sm text-[#0B3D2E]/75 line-clamp-2">
                        {group.description}
                      </p>
                    )}

                    <div className="grid grid-cols-2 gap-2.5 text-xs font-bold bg-[#FFF8E7] p-3 rounded-2xl border border-[#F8B229]/35">
                      <div className="flex items-center gap-1.5 text-[#0B3D2E]">
                        <DollarSign className="w-4 h-4 text-[#165B33]" />
                        <span>Budget: ${group.budget}</span>
                      </div>
                      <div className="flex items-center gap-1.5 text-[#0B3D2E]">
                        <Users className="w-4 h-4 text-[#C62828]" />
                        <span>{group.memberCount} Members</span>
                      </div>
                      <div className="col-span-2 flex items-center gap-1.5 text-[#0B3D2E]/80">
                        <Calendar className="w-4 h-4 text-[#F8B229]" />
                        <span>
                          Reveal: {new Date(group.revealDate).toLocaleString()}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center justify-between gap-2 bg-[#0B3D2E]/5 px-3.5 py-2 rounded-xl">
                      <span className="text-xs font-bold text-[#0B3D2E]/70">
                        Code: <strong className="text-[#0B3D2E] tracking-wider">{group.inviteCode}</strong>
                      </span>
                      <button
                        type="button"
                        onClick={() => handleCopyCode(group.inviteCode)}
                        className="inline-flex items-center gap-1 text-xs font-bold text-[#165B33] hover:text-[#C62828]"
                      >
                        {copiedCode === group.inviteCode ? (
                          <>
                            <Check className="w-3.5 h-3.5" /> Copied
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" /> Copy
                          </>
                        )}
                      </button>
                    </div>

                    <div className="pt-1">
                      <CountdownTimer targetDate={group.revealDate} compact />
                    </div>
                  </div>

                  {/* Card Actions */}
                  <div className="pt-2 border-t border-[#F8B229]/25 flex flex-wrap gap-2">
                    <Link
                      to={`/groups/${group._id}`}
                      className="flex-1 text-center px-3.5 py-2.5 rounded-full bg-[#0B3D2E] text-white text-xs font-bold hover:bg-[#165B33] transition-colors"
                    >
                      Group Details
                    </Link>
                    {isAssigned && (
                      <Link
                        to={`/groups/${group._id}/my-santa`}
                        className="flex-1 text-center px-3.5 py-2.5 rounded-full bg-[#C62828] text-white text-xs font-bold hover:bg-[#9E1B1B] transition-colors inline-flex items-center justify-center gap-1"
                      >
                        <Gift className="w-3.5 h-3.5" />
                        My Santa
                      </Link>
                    )}
                    {isAssigned && (
                      <Link
                        to={`/groups/${group._id}/reveal`}
                        className="w-full text-center px-3.5 py-2 rounded-full bg-[#F8B229]/25 text-[#0B3D2E] text-xs font-extrabold hover:bg-[#F8B229]/45 transition-colors inline-flex items-center justify-center gap-1"
                      >
                        <PartyPopper className="w-3.5 h-3.5 text-[#C62828]" />
                        {isRevealed ? 'View Final Reveal' : 'Reveal Countdown'}
                      </Link>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* Create Group Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 z-50 bg-[#0B3D2E]/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-[2rem] max-w-lg w-full p-6 sm:p-8 shadow-2xl border-2 border-[#F8B229]">
            <div className="flex items-center justify-between mb-5">
              <h2 className="font-display font-bold text-2xl text-[#0B3D2E]">
                Create Secret Santa Group
              </h2>
              <button
                type="button"
                onClick={() => setShowCreateModal(false)}
                className="p-2 rounded-full hover:bg-[#FFF8E7] text-[#0B3D2E]"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateGroup} className="space-y-4">
              <div>
                <label className="block text-sm font-bold text-[#0B3D2E] mb-1">
                  Group Name
                </label>
                <input
                  type="text"
                  value={createForm.name}
                  onChange={(e) => setCreateForm({ ...createForm, name: e.target.value })}
                  placeholder="e.g., Family Christmas 2026"
                  className="w-full px-4 py-2.5 rounded-2xl bg-[#FFF8E7]/60 border-2 border-[#F8B229]/40 focus:border-[#165B33] focus:bg-white focus:outline-none text-sm font-semibold"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-[#0B3D2E] mb-1">
                  Description (Optional)
                </label>
                <textarea
                  rows={3}
                  value={createForm.description}
                  onChange={(e) => setCreateForm({ ...createForm, description: e.target.value })}
                  placeholder="Share gift rules, party location, or holiday notes..."
                  className="w-full px-4 py-2.5 rounded-2xl bg-[#FFF8E7]/60 border-2 border-[#F8B229]/40 focus:border-[#165B33] focus:bg-white focus:outline-none text-sm font-semibold"
                />
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-bold text-[#0B3D2E] mb-1">
                    Gift Budget ($)
                  </label>
                  <input
                    type="number"
                    min="1"
                    step="1"
                    value={createForm.budget}
                    onChange={(e) => setCreateForm({ ...createForm, budget: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-2xl bg-[#FFF8E7]/60 border-2 border-[#F8B229]/40 focus:border-[#165B33] focus:bg-white focus:outline-none text-sm font-semibold"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-bold text-[#0B3D2E] mb-1">
                    Reveal Date &amp; Time
                  </label>
                  <input
                    type="datetime-local"
                    min={minDateTimeLocal}
                    value={createForm.revealDate}
                    onChange={(e) => setCreateForm({ ...createForm, revealDate: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-2xl bg-[#FFF8E7]/60 border-2 border-[#F8B229]/40 focus:border-[#165B33] focus:bg-white focus:outline-none text-sm font-semibold"
                    required
                  />
                </div>
              </div>

              <div className="flex justify-end gap-3 pt-3">
                <button
                  type="button"
                  onClick={() => setShowCreateModal(false)}
                  className="px-5 py-2.5 rounded-full font-bold text-sm text-[#0B3D2E] hover:bg-[#FFF8E7]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={creating}
                  className="px-6 py-2.5 rounded-full bg-[#C62828] text-white font-bold text-sm hover:bg-[#9E1B1B] disabled:opacity-60 shadow-md"
                >
                  {creating ? 'Creating...' : 'Create Group'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Join Group Modal */}
      {showJoinModal && (
        <div className="fixed inset-0 z-50 bg-[#0B3D2E]/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-[2rem] max-w-md w-full p-6 sm:p-8 shadow-2xl border-2 border-[#F8B229]">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-display font-bold text-2xl text-[#0B3D2E]">Join a Group</h2>
              <button
                type="button"
                onClick={() => setShowJoinModal(false)}
                className="p-2 rounded-full hover:bg-[#FFF8E7] text-[#0B3D2E]"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <p className="text-sm text-[#0B3D2E]/75 mb-4">
              Enter the 8-character invitation code shared by your group organizer.
            </p>
            <form onSubmit={handleJoinGroup} className="space-y-4">
              <input
                type="text"
                value={inviteCode}
                onChange={(e) => setInviteCode(e.target.value.toUpperCase())}
                placeholder="e.g., XMAS2026"
                className="w-full px-4 py-3 rounded-2xl bg-[#FFF8E7]/60 border-2 border-[#F8B229]/50 focus:border-[#165B33] focus:bg-white focus:outline-none text-center font-display font-bold text-lg tracking-widest uppercase"
                required
              />
              <div className="flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setShowJoinModal(false)}
                  className="px-5 py-2.5 rounded-full font-bold text-sm text-[#0B3D2E] hover:bg-[#FFF8E7]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={joining}
                  className="px-6 py-2.5 rounded-full bg-[#165B33] text-white font-bold text-sm hover:bg-[#0B3D2E] disabled:opacity-60 shadow-md"
                >
                  {joining ? 'Joining...' : 'Join Group'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
