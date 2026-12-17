import React, { useState } from 'react';
import { Save, Plus, Tractor, Users, FileText } from 'lucide-react';
import {
  useKvkCms,
  MachineryItem,
  StaffCmsItem,
  PublicationItem,
} from '../../context/KvkCmsContext';
import { AdminPhotoInput, EditorFeedbackProps } from './adminPhotoUtils';

export const AdminCustomHiringPageEditor: React.FC<EditorFeedbackProps> = ({
  onSuccess,
  onError,
}) => {
  const { machinery, saveMachineryItem, deleteMachineryItem } = useKvkCms();
  const [editingId, setEditingId] = useState<string | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const [form, setForm] = useState<Omit<MachineryItem, 'id'>>({
    name: '',
    model: '',
    rate: '',
    availability: 'Available',
    purpose: '',
    sortOrder: machinery.length + 1,
  });

  const resetForm = () => {
    setEditingId(null);
    setForm({
      name: '',
      model: '',
      rate: '',
      availability: 'Available',
      purpose: '',
      sortOrder: machinery.length + 1,
    });
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    try {
      await saveMachineryItem({
        id: editingId ?? undefined,
        ...form,
      });
      onSuccess(editingId ? 'Machinery entry updated live.' : 'New CHC implement added.');
      resetForm();
    } catch (err) {
      onError(err, 'Could not save machinery item.');
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start text-xs">
      <form
        onSubmit={handleSave}
        className="lg:col-span-5 bg-white border border-stone-200 rounded-xl p-5 space-y-3.5 shadow-xs"
      >
        <div className="flex items-center justify-between border-b border-stone-200 pb-3">
          <div className="flex items-center gap-2">
            <Tractor className="w-4 h-4 text-[#255234]" />
            <h3 className="text-sm font-bold text-stone-900">
              {editingId ? 'Edit CHC Machinery / Implement' : 'Add CHC Machinery / Implement'}
            </h3>
          </div>
          {editingId && (
            <button type="button" onClick={resetForm} className="font-semibold text-stone-600">
              Cancel
            </button>
          )}
        </div>

        <div>
          <label className="block font-bold text-stone-700 mb-1">Machine / Implement Name *</label>
          <input
            type="text"
            required
            minLength={2}
            maxLength={160}
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            className="w-full px-3 py-2 border border-stone-300 rounded-lg"
          />
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block font-bold text-stone-700 mb-1">Specification / Model *</label>
            <input
              type="text"
              required
              minLength={2}
              maxLength={120}
              value={form.model}
              onChange={(e) => setForm({ ...form, model: e.target.value })}
              className="w-full px-3 py-2 border border-stone-300 rounded-lg"
            />
          </div>
          <div>
            <label className="block font-bold text-stone-700 mb-1">Rental Tariff *</label>
            <input
              type="text"
              required
              minLength={1}
              maxLength={60}
              placeholder="₹ 350 / hour"
              value={form.rate}
              onChange={(e) => setForm({ ...form, rate: e.target.value })}
              className="w-full px-3 py-2 border border-stone-300 rounded-lg"
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block font-bold text-stone-700 mb-1">Availability *</label>
            <select
              value={form.availability}
              onChange={(e) =>
                setForm({
                  ...form,
                  availability: e.target.value === 'Booked' ? 'Booked' : 'Available',
                })
              }
              className="w-full px-3 py-2 border border-stone-300 rounded-lg bg-white"
            >
              <option value="Available">Available</option>
              <option value="Booked">Booked</option>
            </select>
          </div>
          <div>
            <label className="block font-bold text-stone-700 mb-1">Order *</label>
            <input
              type="number"
              min={0}
              max={200}
              required
              value={form.sortOrder}
              onChange={(e) => setForm({ ...form, sortOrder: Number(e.target.value) })}
              className="w-full px-3 py-2 border border-stone-300 rounded-lg"
            />
          </div>
        </div>

        <div>
          <label className="block font-bold text-stone-700 mb-1">Agricultural Purpose *</label>
          <textarea
            rows={2}
            required
            minLength={5}
            maxLength={400}
            value={form.purpose}
            onChange={(e) => setForm({ ...form, purpose: e.target.value })}
            className="w-full px-3 py-2 border border-stone-300 rounded-lg"
          />
        </div>

        <button
          type="submit"
          disabled={busy}
          className="w-full py-2.5 rounded-lg bg-[#255234] hover:bg-[#1b3c25] text-white font-bold flex items-center justify-center gap-2"
        >
          {editingId ? <Save className="w-4 h-4 text-[#e6b355]" /> : <Plus className="w-4 h-4 text-[#e6b355]" />}
          <span>{editingId ? 'Update Machinery' : 'Add Machinery'}</span>
        </button>
      </form>

      <div className="lg:col-span-7 bg-white border border-stone-200 rounded-xl p-5 space-y-3 shadow-xs">
        <h3 className="text-sm font-bold text-stone-900 border-b border-stone-200 pb-3">
          Custom Hiring Centre (CHC) Bank ({machinery.length})
        </h3>
        {machinery.map((m) => (
          <div
            key={m.id}
            className="border border-stone-200 rounded-lg p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
          >
            <div className="min-w-0">
              <div className="text-[11px] font-bold text-[#8c5d22] uppercase">
                {m.rate} · {m.availability} · {m.model}
              </div>
              <h4 className="text-sm font-bold text-stone-900">{m.name}</h4>
              <p className="text-stone-600 line-clamp-1">{m.purpose}</p>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => {
                  setEditingId(m.id);
                  setForm({
                    name: m.name,
                    model: m.model,
                    rate: m.rate,
                    availability: m.availability,
                    purpose: m.purpose,
                    sortOrder: m.sortOrder,
                  });
                }}
                className="px-2.5 py-1.5 rounded border border-stone-300 hover:bg-stone-100 font-semibold"
              >
                Edit
              </button>
              {confirmDeleteId === m.id ? (
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={async () => {
                      await deleteMachineryItem(m.id);
                      setConfirmDeleteId(null);
                      onSuccess('Machinery item deleted.');
                    }}
                    className="px-2.5 py-1.5 rounded bg-red-600 text-white font-bold"
                  >
                    Confirm
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmDeleteId(null)}
                    className="px-2 py-1.5 rounded text-stone-600"
                  >
                    Cancel
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => setConfirmDeleteId(m.id)}
                  className="px-2.5 py-1.5 rounded border border-red-200 text-red-700 hover:bg-red-50 font-semibold"
                >
                  Delete
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export const AdminTeamPageEditor: React.FC<EditorFeedbackProps> = ({
  onSuccess,
  onError,
  photoPresets = [],
}) => {
  const { staffMembers, saveStaffMember, deleteStaffMember } = useKvkCms();
  const [editingId, setEditingId] = useState<string | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const [form, setForm] = useState<Omit<StaffCmsItem, 'id'>>({
    name: '',
    designation: 'Subject Matter Specialist (SMS)',
    discipline: '',
    qualification: 'Ph.D.',
    email: '',
    phone: '',
    photoUrl: '',
    specialization: '',
    sortOrder: staffMembers.length + 1,
  });

  const resetForm = () => {
    setEditingId(null);
    setForm({
      name: '',
      designation: 'Subject Matter Specialist (SMS)',
      discipline: '',
      qualification: 'Ph.D.',
      email: '',
      phone: '',
      photoUrl: '',
      specialization: '',
      sortOrder: staffMembers.length + 1,
    });
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    try {
      await saveStaffMember({ id: editingId ?? undefined, ...form });
      onSuccess(editingId ? 'Team member updated live.' : 'Team member added to directory.');
      resetForm();
    } catch (err) {
      onError(err, 'Could not save staff member.');
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start text-xs">
      <form
        onSubmit={handleSave}
        className="lg:col-span-5 bg-white border border-stone-200 rounded-xl p-5 space-y-3 shadow-xs"
      >
        <div className="flex items-center justify-between border-b border-stone-200 pb-3">
          <div className="flex items-center gap-2">
            <Users className="w-4 h-4 text-[#255234]" />
            <h3 className="text-sm font-bold text-stone-900">
              {editingId ? 'Edit Scientist / Staff Profile' : 'Add Scientist / Staff Profile'}
            </h3>
          </div>
          {editingId && (
            <button type="button" onClick={resetForm} className="font-semibold text-stone-600">
              Cancel
            </button>
          )}
        </div>

        <div className="grid grid-cols-3 gap-3">
          <div className="col-span-2">
            <label className="block font-bold text-stone-700 mb-1">Full Name *</label>
            <input
              type="text"
              required
              minLength={2}
              maxLength={120}
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="w-full px-3 py-2 border border-stone-300 rounded-lg"
            />
          </div>
          <div>
            <label className="block font-bold text-stone-700 mb-1">Order *</label>
            <input
              type="number"
              min={0}
              max={200}
              required
              value={form.sortOrder}
              onChange={(e) => setForm({ ...form, sortOrder: Number(e.target.value) })}
              className="w-full px-3 py-2 border border-stone-300 rounded-lg"
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block font-bold text-stone-700 mb-1">Designation *</label>
            <input
              type="text"
              required
              minLength={2}
              maxLength={140}
              value={form.designation}
              onChange={(e) => setForm({ ...form, designation: e.target.value })}
              className="w-full px-3 py-2 border border-stone-300 rounded-lg"
            />
          </div>
          <div>
            <label className="block font-bold text-stone-700 mb-1">Discipline *</label>
            <input
              type="text"
              required
              minLength={2}
              maxLength={140}
              value={form.discipline}
              onChange={(e) => setForm({ ...form, discipline: e.target.value })}
              className="w-full px-3 py-2 border border-stone-300 rounded-lg"
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block font-bold text-stone-700 mb-1">Qualification *</label>
            <input
              type="text"
              required
              minLength={2}
              maxLength={120}
              value={form.qualification}
              onChange={(e) => setForm({ ...form, qualification: e.target.value })}
              className="w-full px-3 py-2 border border-stone-300 rounded-lg"
            />
          </div>
          <div>
            <label className="block font-bold text-stone-700 mb-1">Phone (Optional)</label>
            <input
              type="text"
              maxLength={40}
              value={form.phone || ''}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
              className="w-full px-3 py-2 border border-stone-300 rounded-lg"
            />
          </div>
        </div>

        <div>
          <label className="block font-bold text-stone-700 mb-1">Email *</label>
          <input
            type="email"
            required
            minLength={5}
            maxLength={120}
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            className="w-full px-3 py-2 border border-stone-300 rounded-lg"
          />
        </div>

        <AdminPhotoInput
          label="Staff Photo (Optional)"
          value={form.photoUrl}
          onChange={(url) => setForm({ ...form, photoUrl: url })}
          presets={photoPresets}
          previewClassName="aspect-square max-w-[140px]"
          onError={onError}
          onUploaded={(name) => onSuccess(`Photo "${name}" attached.`)}
        />

        <div>
          <label className="block font-bold text-stone-700 mb-1">Research &amp; Extension Specialization *</label>
          <textarea
            rows={2}
            required
            minLength={3}
            maxLength={500}
            value={form.specialization}
            onChange={(e) => setForm({ ...form, specialization: e.target.value })}
            className="w-full px-3 py-2 border border-stone-300 rounded-lg"
          />
        </div>

        <button
          type="submit"
          disabled={busy}
          className="w-full py-2.5 rounded-lg bg-[#255234] hover:bg-[#1b3c25] text-white font-bold flex items-center justify-center gap-2"
        >
          {editingId ? <Save className="w-4 h-4 text-[#e6b355]" /> : <Plus className="w-4 h-4 text-[#e6b355]" />}
          <span>{editingId ? 'Update Staff Profile' : 'Add Staff Profile'}</span>
        </button>
      </form>

      <div className="lg:col-span-7 bg-white border border-stone-200 rounded-xl p-5 space-y-3 shadow-xs">
        <h3 className="text-sm font-bold text-stone-900 border-b border-stone-200 pb-3">
          Faculty &amp; Supporting Staff Directory ({staffMembers.length})
        </h3>
        {staffMembers.map((s) => (
          <div
            key={s.id}
            className="border border-stone-200 rounded-lg p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
          >
            <div className="flex items-center gap-3 min-w-0">
              {s.photoUrl ? (
                <img
                  src={s.photoUrl}
                  alt={s.name}
                  referrerPolicy="no-referrer"
                  className="w-11 h-11 rounded-full object-cover border border-stone-200 shrink-0"
                />
              ) : (
                <div className="w-11 h-11 rounded-full bg-emerald-100 text-emerald-900 font-bold flex items-center justify-center shrink-0">
                  {s.name.split(' ').filter((p) => !p.startsWith('Dr')).slice(0, 2).map((w) => w[0]).join('')}
                </div>
              )}
              <div className="min-w-0">
                <div className="text-[11px] font-bold text-[#8c5d22] uppercase">
                  #{s.sortOrder} · {s.discipline}
                </div>
                <h4 className="text-sm font-bold text-stone-900 truncate">{s.name}</h4>
                <p className="text-stone-600 truncate">
                  {s.designation} · {s.email}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => {
                  setEditingId(s.id);
                  setForm({
                    name: s.name,
                    designation: s.designation,
                    discipline: s.discipline,
                    qualification: s.qualification,
                    email: s.email,
                    phone: s.phone || '',
                    photoUrl: s.photoUrl,
                    specialization: s.specialization,
                    sortOrder: s.sortOrder,
                  });
                }}
                className="px-2.5 py-1.5 rounded border border-stone-300 hover:bg-stone-100 font-semibold"
              >
                Edit
              </button>
              {confirmDeleteId === s.id ? (
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={async () => {
                      await deleteStaffMember(s.id);
                      setConfirmDeleteId(null);
                      onSuccess('Staff member removed.');
                    }}
                    className="px-2.5 py-1.5 rounded bg-red-600 text-white font-bold"
                  >
                    Confirm
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmDeleteId(null)}
                    className="px-2 py-1.5 rounded text-stone-600"
                  >
                    Cancel
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => setConfirmDeleteId(s.id)}
                  className="px-2.5 py-1.5 rounded border border-red-200 text-red-700 hover:bg-red-50 font-semibold"
                >
                  Delete
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export const AdminPublicationsPageEditor: React.FC<EditorFeedbackProps> = ({
  onSuccess,
  onError,
}) => {
  const { publications, savePublication, deletePublication } = useKvkCms();
  const [editingId, setEditingId] = useState<string | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const [form, setForm] = useState<{
    title: string;
    date: string;
    category: string;
    summary: string;
    highlightsText: string;
    sortOrder: number;
  }>({
    title: '',
    date: '',
    category: 'Annual Report',
    summary: '',
    highlightsText: '',
    sortOrder: publications.length + 1,
  });

  const resetForm = () => {
    setEditingId(null);
    setForm({
      title: '',
      date: '',
      category: 'Annual Report',
      summary: '',
      highlightsText: '',
      sortOrder: publications.length + 1,
    });
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    try {
      const highlights = form.highlightsText
        .split('\n')
        .map((line) => line.trim())
        .filter(Boolean)
        .slice(0, 15);
      await savePublication({
        id: editingId ?? undefined,
        title: form.title.trim(),
        date: form.date.trim(),
        category: form.category.trim(),
        summary: form.summary.trim(),
        highlights: highlights.length > 0 ? highlights : ['Published by KVK Pulwama, SKUAST-K'],
        sortOrder: form.sortOrder,
      });
      onSuccess(editingId ? 'Publication updated live.' : 'New publication added.');
      resetForm();
    } catch (err) {
      onError(err, 'Could not save publication.');
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start text-xs">
      <form
        onSubmit={handleSave}
        className="lg:col-span-5 bg-white border border-stone-200 rounded-xl p-5 space-y-3.5 shadow-xs"
      >
        <div className="flex items-center justify-between border-b border-stone-200 pb-3">
          <div className="flex items-center gap-2">
            <FileText className="w-4 h-4 text-[#255234]" />
            <h3 className="text-sm font-bold text-stone-900">
              {editingId ? 'Edit Publication / Report' : 'Add Publication / SAC / Action Plan'}
            </h3>
          </div>
          {editingId && (
            <button type="button" onClick={resetForm} className="font-semibold text-stone-600">
              Cancel
            </button>
          )}
        </div>

        <div>
          <label className="block font-bold text-stone-700 mb-1">Report / Document Title *</label>
          <input
            type="text"
            required
            minLength={3}
            maxLength={220}
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            className="w-full px-3 py-2 border border-stone-300 rounded-lg"
          />
        </div>

        <div className="grid grid-cols-3 gap-2">
          <div>
            <label className="block font-bold text-stone-700 mb-1">Category *</label>
            <input
              type="text"
              required
              minLength={2}
              maxLength={80}
              value={form.category}
              onChange={(e) => setForm({ ...form, category: e.target.value })}
              className="w-full px-2.5 py-2 border border-stone-300 rounded-lg"
            />
          </div>
          <div>
            <label className="block font-bold text-stone-700 mb-1">Period / Date *</label>
            <input
              type="text"
              required
              minLength={2}
              maxLength={80}
              value={form.date}
              onChange={(e) => setForm({ ...form, date: e.target.value })}
              className="w-full px-2.5 py-2 border border-stone-300 rounded-lg"
            />
          </div>
          <div>
            <label className="block font-bold text-stone-700 mb-1">Order *</label>
            <input
              type="number"
              min={0}
              max={200}
              required
              value={form.sortOrder}
              onChange={(e) => setForm({ ...form, sortOrder: Number(e.target.value) })}
              className="w-full px-2.5 py-2 border border-stone-300 rounded-lg"
            />
          </div>
        </div>

        <div>
          <label className="block font-bold text-stone-700 mb-1">Executive Summary *</label>
          <textarea
            rows={3}
            required
            minLength={5}
            maxLength={1200}
            value={form.summary}
            onChange={(e) => setForm({ ...form, summary: e.target.value })}
            className="w-full px-3 py-2 border border-stone-300 rounded-lg"
          />
        </div>

        <div>
          <label className="block font-bold text-stone-700 mb-1">Key Highlights (One per line, max 15) *</label>
          <textarea
            rows={4}
            required
            placeholder="Enter one highlight per line..."
            value={form.highlightsText}
            onChange={(e) => setForm({ ...form, highlightsText: e.target.value })}
            className="w-full px-3 py-2 border border-stone-300 rounded-lg"
          />
        </div>

        <button
          type="submit"
          disabled={busy}
          className="w-full py-2.5 rounded-lg bg-[#255234] hover:bg-[#1b3c25] text-white font-bold flex items-center justify-center gap-2"
        >
          {editingId ? <Save className="w-4 h-4 text-[#e6b355]" /> : <Plus className="w-4 h-4 text-[#e6b355]" />}
          <span>{editingId ? 'Update Publication' : 'Publish Report'}</span>
        </button>
      </form>

      <div className="lg:col-span-7 bg-white border border-stone-200 rounded-xl p-5 space-y-3 shadow-xs">
        <h3 className="text-sm font-bold text-stone-900 border-b border-stone-200 pb-3">
          Official Reports &amp; Action Plans ({publications.length})
        </h3>
        {publications.map((p) => (
          <div
            key={p.id}
            className="border border-stone-200 rounded-lg p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
          >
            <div className="min-w-0 space-y-0.5">
              <div className="text-[11px] font-bold text-[#8c5d22] uppercase">
                #{p.sortOrder} · {p.category} · {p.date}
              </div>
              <h4 className="text-sm font-bold text-stone-900">{p.title}</h4>
              <p className="text-stone-600 line-clamp-2">{p.summary}</p>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => {
                  setEditingId(p.id);
                  setForm({
                    title: p.title,
                    date: p.date,
                    category: p.category,
                    summary: p.summary,
                    highlightsText: p.highlights.join('\n'),
                    sortOrder: p.sortOrder,
                  });
                }}
                className="px-2.5 py-1.5 rounded border border-stone-300 hover:bg-stone-100 font-semibold"
              >
                Edit
              </button>
              {confirmDeleteId === p.id ? (
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={async () => {
                      await deletePublication(p.id);
                      setConfirmDeleteId(null);
                      onSuccess('Publication removed.');
                    }}
                    className="px-2.5 py-1.5 rounded bg-red-600 text-white font-bold"
                  >
                    Confirm
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmDeleteId(null)}
                    className="px-2 py-1.5 rounded text-stone-600"
                  >
                    Cancel
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => setConfirmDeleteId(p.id)}
                  className="px-2.5 py-1.5 rounded border border-red-200 text-red-700 hover:bg-red-50 font-semibold"
                >
                  Delete
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
