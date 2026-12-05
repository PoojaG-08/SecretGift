import { useCallback, useEffect, useState } from 'react';
import {
  Edit3,
  ExternalLink,
  Heart,
  Plus,
  Sparkles,
  Trash2,
  X,
} from 'lucide-react';
import { groupAPI, wishlistAPI } from '../services/api';
import { useToast } from '../context/ToastContext';
import LoadingSpinner from '../components/LoadingSpinner';
import { CHRISTMAS_IMAGES } from '../assets/christmasImages';

const EMPTY_FORM = {
  title: '',
  description: '',
  link: '',
  priority: 'medium',
  group: '',
};

export default function WishlistPage() {
  const toast = useToast();

  const [items, setItems] = useState([]);
  const [groups, setGroups] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filterGroup, setFilterGroup] = useState('all');

  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [saving, setSaving] = useState(false);

  const loadData = useCallback(async () => {
    try {
      const [wishRes, groupRes] = await Promise.all([
        wishlistAPI.getMine(),
        groupAPI.getAll(),
      ]);
      setItems(wishRes.data.items || []);
      setGroups(groupRes.data.groups || []);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to load your wishlist');
    } finally {
      setLoading(false);
    }
  }, [toast]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const openAddModal = () => {
    setEditingId(null);
    setForm(EMPTY_FORM);
    setShowModal(true);
  };

  const openEditModal = (item) => {
    setEditingId(item._id);
    setForm({
      title: item.title,
      description: item.description || '',
      link: item.link || '',
      priority: item.priority || 'medium',
      group: item.group?._id || '',
    });
    setShowModal(true);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    if (!form.title.trim()) {
      toast.error('Please enter an item name.');
      return;
    }

    setSaving(true);
    try {
      const payload = {
        title: form.title.trim(),
        description: form.description.trim(),
        link: form.link.trim(),
        priority: form.priority,
        group: form.group || null,
      };

      if (editingId) {
        await wishlistAPI.update(editingId, payload);
        toast.success('Wishlist item updated!');
      } else {
        await wishlistAPI.create(payload);
        toast.success('Added to your holiday wishlist!');
      }

      setShowModal(false);
      await loadData();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Could not save wishlist item');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (item) => {
    if (!window.confirm(`Remove "${item.title}" from your wishlist?`)) return;
    try {
      await wishlistAPI.delete(item._id);
      toast.info('Wishlist item deleted');
      setItems((prev) => prev.filter((i) => i._id !== item._id));
    } catch (err) {
      toast.error(err.response?.data?.message || 'Could not delete item');
    }
  };

  const filteredItems = items.filter((item) => {
    if (filterGroup === 'all') return true;
    if (filterGroup === 'general') return !item.group;
    return item.group?._id === filterGroup;
  });

  const priorityBadge = {
    high: 'bg-[#C62828]/15 text-[#C62828]',
    medium: 'bg-[#F8B229]/25 text-[#9C6500]',
    low: 'bg-[#165B33]/15 text-[#165B33]',
  };

  if (loading) {
    return <LoadingSpinner message="Loading your Christmas wishlist..." />;
  }

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-8">
      {/* Header Banner */}
      <section className="bg-gradient-to-r from-[#C62828] to-[#165B33] text-white rounded-[2rem] p-6 sm:p-8 shadow-festive border-2 border-[#F8B229]/60 flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-4 text-center sm:text-left">
          <div className="w-24 h-20 rounded-2xl overflow-hidden border-2 border-[#F8B229] bg-[#FFF8E7] shrink-0 hidden sm:block shadow-md">
            <img
              src={CHRISTMAS_IMAGES.wishlistScene}
              alt="Snowman and elf writing a holiday wishlist"
              className="w-full h-full object-cover"
            />
          </div>
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-[#FFD54F]">
              <Sparkles className="w-3.5 h-3.5" />
              Dear Santa...
            </div>
            <h1 className="font-display font-bold text-3xl sm:text-4xl">My Holiday Wishlist</h1>
            <p className="text-sm text-[#FFF8E7]/90 mt-1 max-w-lg">
              Add gift ideas, notes, and product links. Only your assigned Secret Santa can see your list!
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={openAddModal}
          className="shrink-0 inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#F8B229] text-[#0B3D2E] font-extrabold text-sm hover:bg-[#FFD54F] shadow-lg transition-all"
        >
          <Plus className="w-4 h-4" />
          Add Wishlist Item
        </button>
      </section>

      {/* Filter Pills */}
      {items.length > 0 && (
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setFilterGroup('all')}
            className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all ${
              filterGroup === 'all'
                ? 'bg-[#0B3D2E] text-white'
                : 'bg-white text-[#0B3D2E] border border-[#F8B229]/40'
            }`}
          >
            All Items ({items.length})
          </button>
          <button
            type="button"
            onClick={() => setFilterGroup('general')}
            className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all ${
              filterGroup === 'general'
                ? 'bg-[#0B3D2E] text-white'
                : 'bg-white text-[#0B3D2E] border border-[#F8B229]/40'
            }`}
          >
            All Groups
          </button>
          {groups.map((g) => (
            <button
              key={g._id}
              type="button"
              onClick={() => setFilterGroup(g._id)}
              className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all ${
                filterGroup === g._id
                  ? 'bg-[#0B3D2E] text-white'
                  : 'bg-white text-[#0B3D2E] border border-[#F8B229]/40'
              }`}
            >
              {g.name}
            </button>
          ))}
        </div>
      )}

      {/* Wishlist Items Grid */}
      {filteredItems.length === 0 ? (
        <div className="bg-white rounded-[2rem] p-10 border-2 border-dashed border-[#F8B229] text-center space-y-4">
          <div className="w-56 h-44 mx-auto rounded-3xl overflow-hidden border-2 border-[#F8B229]/60 bg-[#FFF8E7] shadow-md">
            <img
              src={CHRISTMAS_IMAGES.wishlistScene}
              alt="Snowman and elf creating a wishlist"
              className="w-full h-full object-cover"
            />
          </div>
          <h2 className="font-display font-bold text-2xl text-[#0B3D2E]">
            Your Wishlist Is Empty!
          </h2>
          <p className="text-sm text-[#0B3D2E]/75 max-w-md mx-auto">
            Help your Secret Santa pick the perfect present by adding a few items you&apos;d love.
          </p>
          <button
            type="button"
            onClick={openAddModal}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#C62828] text-white font-bold text-sm hover:bg-[#9E1B1B] shadow-md"
          >
            <Plus className="w-4 h-4" />
            Add Your First Wish
          </button>
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 gap-5">
          {filteredItems.map((item) => (
            <div
              key={item._id}
              className="bg-white rounded-3xl p-6 border-2 border-[#F8B229]/40 shadow-card flex flex-col justify-between gap-4"
            >
              <div className="space-y-2.5">
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <Heart className="w-4 h-4 text-[#C62828] shrink-0" />
                    <h3 className="font-display font-bold text-xl text-[#0B3D2E]">
                      {item.title}
                    </h3>
                  </div>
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

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <span className="text-xs font-bold px-3 py-1 rounded-full bg-[#FFF8E7] border border-[#F8B229]/40 text-[#0B3D2E]">
                    {item.group ? `Group: ${item.group.name}` : 'Visible to All My Groups'}
                  </span>
                  {item.link && (
                    <a
                      href={item.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-extrabold text-[#165B33] hover:text-[#C62828]"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                      Product Link
                    </a>
                  )}
                </div>
              </div>

              <div className="pt-3 border-t border-[#F8B229]/25 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => openEditModal(item)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#165B33]/10 text-[#165B33] text-xs font-bold hover:bg-[#165B33] hover:text-white transition-colors"
                >
                  <Edit3 className="w-3.5 h-3.5" />
                  Edit
                </button>
                <button
                  type="button"
                  onClick={() => handleDelete(item)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#C62828]/10 text-[#C62828] text-xs font-bold hover:bg-[#C62828] hover:text-white transition-colors"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Add/Edit Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 bg-[#0B3D2E]/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-[2rem] max-w-lg w-full p-6 sm:p-8 shadow-2xl border-2 border-[#F8B229]">
            <div className="flex items-center justify-between mb-5">
              <h2 className="font-display font-bold text-2xl text-[#0B3D2E]">
                {editingId ? 'Edit Wishlist Item' : 'Add Wishlist Item'}
              </h2>
              <button
                type="button"
                onClick={() => setShowModal(false)}
                className="p-2 rounded-full hover:bg-[#FFF8E7]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSave} className="space-y-4">
              <div>
                <label className="block text-sm font-bold text-[#0B3D2E] mb-1">
                  Item Name
                </label>
                <input
                  type="text"
                  value={form.title}
                  onChange={(e) => setForm({ ...form, title: e.target.value })}
                  placeholder="e.g., Cozy Wool Scarf or Ceramic Mug"
                  className="w-full px-4 py-2.5 rounded-2xl bg-[#FFF8E7]/60 border-2 border-[#F8B229]/40 focus:border-[#165B33] focus:bg-white focus:outline-none text-sm font-semibold"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-[#0B3D2E] mb-1">
                  Description / Notes (Optional)
                </label>
                <textarea
                  rows={3}
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                  placeholder="Preferred color, size, or helpful details..."
                  className="w-full px-4 py-2.5 rounded-2xl bg-[#FFF8E7]/60 border-2 border-[#F8B229]/40 focus:border-[#165B33] focus:bg-white focus:outline-none text-sm font-semibold"
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-[#0B3D2E] mb-1">
                  Product Link (Optional)
                </label>
                <input
                  type="url"
                  value={form.link}
                  onChange={(e) => setForm({ ...form, link: e.target.value })}
                  placeholder="https://example.com/gift"
                  className="w-full px-4 py-2.5 rounded-2xl bg-[#FFF8E7]/60 border-2 border-[#F8B229]/40 focus:border-[#165B33] focus:bg-white focus:outline-none text-sm font-semibold"
                />
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-bold text-[#0B3D2E] mb-1">
                    Priority
                  </label>
                  <select
                    value={form.priority}
                    onChange={(e) => setForm({ ...form, priority: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-2xl bg-[#FFF8E7]/60 border-2 border-[#F8B229]/40 text-sm font-semibold"
                  >
                    <option value="high">High (Top Wish!)</option>
                    <option value="medium">Medium</option>
                    <option value="low">Low (Nice to Have)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-bold text-[#0B3D2E] mb-1">
                    Group Scope
                  </label>
                  <select
                    value={form.group}
                    onChange={(e) => setForm({ ...form, group: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-2xl bg-[#FFF8E7]/60 border-2 border-[#F8B229]/40 text-sm font-semibold"
                  >
                    <option value="">All My Groups</option>
                    {groups.map((g) => (
                      <option key={g._id} value={g._id}>
                        {g.name} (${g.budget})
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="px-5 py-2.5 rounded-full text-sm font-bold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="px-6 py-2.5 rounded-full bg-[#C62828] text-white text-sm font-bold hover:bg-[#9E1B1B] disabled:opacity-60 shadow-md"
                >
                  {saving ? 'Saving...' : editingId ? 'Update Item' : 'Add Item'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
