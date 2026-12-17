import React, { useState } from 'react';
import { Save, Plus, BarChart3, Megaphone, Flag, Calendar, Award, FlaskConical, Table2 } from 'lucide-react';
import {
  useKvkCms,
  InfoCardItem,
  InfoCardSection,
  OftDemoItem,
  FldDemoItem,
  TrainingCmsItem,
  SuccessStoryCmsItem,
} from '../../context/KvkCmsContext';
import { TrainingProgram } from '../../types/kvk';
import { AdminPhotoInput, EditorFeedbackProps } from './adminPhotoUtils';

export const AdminActivitiesPageEditor: React.FC<EditorFeedbackProps> = ({
  onSuccess,
  onError,
}) => {
  const { infoCards, saveInfoCard, deleteInfoCard, trainings, saveTraining, deleteTraining } = useKvkCms();
  const [subTab, setSubTab] = useState<'activity-stat' | 'activity-extension' | 'activity-flagship' | 'trainings'>('activity-stat');
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [busy, setBusy] = useState<string | null>(null);

  const [editingCardId, setEditingCardId] = useState<string | null>(null);
  const [cardForm, setCardForm] = useState<{
    badge: string;
    title: string;
    value: string;
    description: string;
    sortOrder: number;
  }>({
    badge: 'emerald',
    title: '',
    value: '',
    description: '',
    sortOrder: 1,
  });

  const [editingTrainingId, setEditingTrainingId] = useState<string | null>(null);
  const [trainingForm, setTrainingForm] = useState<Omit<TrainingCmsItem, 'id'>>({
    title: '',
    category: 'Farmers',
    startDate: '',
    endDate: '',
    duration: '3 Days',
    venue: 'KVK Campus, Malangpora, Pulwama',
    coordinator: '',
    totalSeats: 30,
    availableSeats: 15,
    eligibility: 'Registered Farmers & Orchardists of District Pulwama',
    status: 'Open',
    sortOrder: trainings.length + 1,
  });

  const resetCardForm = (section: InfoCardSection) => {
    setEditingCardId(null);
    const count = infoCards.filter((c) => c.section === section).length;
    setCardForm({
      badge: section === 'activity-extension' ? 'Extension Campaign' : 'emerald',
      title: '',
      value: section === 'activity-stat' ? '0' : '',
      description: '',
      sortOrder: count + 1,
    });
  };

  const handleSaveCard = async (e: React.FormEvent) => {
    e.preventDefault();
    if (subTab === 'trainings') return;
    setBusy('save-card');
    try {
      await saveInfoCard({
        id: editingCardId ?? undefined,
        section: subTab,
        badge: cardForm.badge.trim(),
        title: cardForm.title.trim(),
        value: cardForm.value.trim(),
        description: cardForm.description.trim(),
        sortOrder: cardForm.sortOrder,
      });
      onSuccess(editingCardId ? 'Activity entry updated live.' : 'New activity item added.');
      resetCardForm(subTab);
    } catch (err) {
      onError(err, 'Could not save activity card.');
    } finally {
      setBusy(null);
    }
  };

  const resetTrainingForm = () => {
    setEditingTrainingId(null);
    setTrainingForm({
      title: '',
      category: 'Farmers',
      startDate: '',
      endDate: '',
      duration: '3 Days',
      venue: 'KVK Campus, Malangpora, Pulwama',
      coordinator: '',
      totalSeats: 30,
      availableSeats: 15,
      eligibility: 'Registered Farmers & Orchardists of District Pulwama',
      status: 'Open',
      sortOrder: trainings.length + 1,
    });
  };

  const handleSaveTraining = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy('save-training');
    try {
      await saveTraining({
        id: editingTrainingId ?? undefined,
        ...trainingForm,
      });
      onSuccess(editingTrainingId ? 'Training schedule updated live.' : 'New training program added.');
      resetTrainingForm();
    } catch (err) {
      onError(err, 'Could not save training program.');
    } finally {
      setBusy(null);
    }
  };

  const sectionCards = subTab === 'trainings' ? [] : infoCards.filter((c) => c.section === subTab);

  return (
    <div className="space-y-5 text-xs">
      <div className="bg-white border border-stone-200 rounded-xl p-1.5 flex flex-wrap gap-1.5 shadow-xs">
        {[
          {
            id: 'activity-stat' as const,
            label: `Capacity Stats (${infoCards.filter((c) => c.section === 'activity-stat').length})`,
            icon: <BarChart3 className="w-3.5 h-3.5" />,
          },
          {
            id: 'activity-extension' as const,
            label: `Extension & Melas (${infoCards.filter((c) => c.section === 'activity-extension').length})`,
            icon: <Megaphone className="w-3.5 h-3.5" />,
          },
          {
            id: 'activity-flagship' as const,
            label: `Flagship Missions (${infoCards.filter((c) => c.section === 'activity-flagship').length})`,
            icon: <Flag className="w-3.5 h-3.5" />,
          },
          {
            id: 'trainings' as const,
            label: `Vocational Trainings (${trainings.length})`,
            icon: <Calendar className="w-3.5 h-3.5" />,
          },
        ].map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => {
              setSubTab(t.id);
              setConfirmDeleteId(null);
              if (t.id !== 'trainings') resetCardForm(t.id);
            }}
            className={`px-3 py-2 rounded-lg font-bold flex items-center gap-1.5 transition-colors ${
              subTab === t.id ? 'bg-[#255234] text-[#e6b355]' : 'text-stone-700 hover:bg-stone-100'
            }`}
          >
            {t.icon}
            <span>{t.label}</span>
          </button>
        ))}
      </div>

      {subTab !== 'trainings' ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <form
            onSubmit={handleSaveCard}
            className="lg:col-span-5 bg-white border border-stone-200 rounded-xl p-5 space-y-3.5 shadow-xs"
          >
            <div className="flex items-center justify-between border-b border-stone-200 pb-3">
              <h3 className="text-sm font-bold text-stone-900">
                {editingCardId ? 'Edit Activity Item' : 'Add Activity Item'}
              </h3>
              {editingCardId && (
                <button
                  type="button"
                  onClick={() => resetCardForm(subTab)}
                  className="font-semibold text-stone-600 hover:text-stone-900"
                >
                  Cancel
                </button>
              )}
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block font-bold text-stone-700 mb-1">
                  {subTab === 'activity-extension' ? 'Tag / Type' : 'Theme Color'}
                </label>
                {subTab === 'activity-extension' ? (
                  <input
                    type="text"
                    maxLength={60}
                    value={cardForm.badge}
                    onChange={(e) => setCardForm({ ...cardForm, badge: e.target.value })}
                    className="w-full px-3 py-2 border border-stone-300 rounded-lg"
                  />
                ) : (
                  <select
                    value={cardForm.badge}
                    onChange={(e) => setCardForm({ ...cardForm, badge: e.target.value })}
                    className="w-full px-3 py-2 border border-stone-300 rounded-lg bg-white"
                  >
                    <option value="emerald">Emerald Green</option>
                    <option value="blue">Sky Blue</option>
                    <option value="amber">Amber Gold</option>
                    <option value="purple">Royal Purple</option>
                  </select>
                )}
              </div>
              <div>
                <label className="block font-bold text-stone-700 mb-1">Order *</label>
                <input
                  type="number"
                  min={0}
                  max={500}
                  required
                  value={cardForm.sortOrder}
                  onChange={(e) => setCardForm({ ...cardForm, sortOrder: Number(e.target.value) })}
                  className="w-full px-3 py-2 border border-stone-300 rounded-lg"
                />
              </div>
            </div>

            <div>
              <label className="block font-bold text-stone-700 mb-1">Heading / Title *</label>
              <input
                type="text"
                required
                minLength={2}
                maxLength={160}
                value={cardForm.title}
                onChange={(e) => setCardForm({ ...cardForm, title: e.target.value })}
                className="w-full px-3 py-2 border border-stone-300 rounded-lg"
              />
            </div>

            <div>
              <label className="block font-bold text-stone-700 mb-1">
                {subTab === 'activity-stat'
                  ? 'Stat Figure (e.g. 1,420+) *'
                  : 'Date / Beneficiaries / Subtitle (Optional)'}
              </label>
              <input
                type="text"
                required={subTab === 'activity-stat'}
                maxLength={60}
                value={cardForm.value}
                onChange={(e) => setCardForm({ ...cardForm, value: e.target.value })}
                className="w-full px-3 py-2 border border-stone-300 rounded-lg"
              />
            </div>

            <div>
              <label className="block font-bold text-stone-700 mb-1">Details / Description *</label>
              <textarea
                rows={3}
                required
                minLength={5}
                maxLength={800}
                value={cardForm.description}
                onChange={(e) => setCardForm({ ...cardForm, description: e.target.value })}
                className="w-full px-3 py-2 border border-stone-300 rounded-lg"
              />
            </div>

            <button
              type="submit"
              disabled={busy === 'save-card'}
              className="w-full py-2.5 rounded-lg bg-[#255234] hover:bg-[#1b3c25] text-white font-bold flex items-center justify-center gap-2"
            >
              {editingCardId ? <Save className="w-4 h-4 text-[#e6b355]" /> : <Plus className="w-4 h-4 text-[#e6b355]" />}
              <span>{editingCardId ? 'Update Item' : 'Add to Activities'}</span>
            </button>
          </form>

          <div className="lg:col-span-7 bg-white border border-stone-200 rounded-xl p-5 space-y-3 shadow-xs">
            <h3 className="text-sm font-bold text-stone-900 border-b border-stone-200 pb-3">
              Published Entries ({sectionCards.length})
            </h3>
            {sectionCards.map((c: InfoCardItem) => (
              <div
                key={c.id}
                className="border border-stone-200 rounded-lg p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div className="min-w-0 space-y-0.5">
                  <div className="text-[11px] font-bold text-[#8c5d22] uppercase">
                    #{c.sortOrder} {c.value ? `· ${c.value}` : ''}
                  </div>
                  <h4 className="text-sm font-bold text-stone-900">{c.title}</h4>
                  <p className="text-stone-600 line-clamp-2">{c.description}</p>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => {
                      setEditingCardId(c.id);
                      setCardForm({
                        badge: c.badge,
                        title: c.title,
                        value: c.value,
                        description: c.description,
                        sortOrder: c.sortOrder,
                      });
                    }}
                    className="px-2.5 py-1.5 rounded border border-stone-300 hover:bg-stone-100 font-semibold"
                  >
                    Edit
                  </button>
                  {confirmDeleteId === c.id ? (
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={async () => {
                          await deleteInfoCard(c.id);
                          setConfirmDeleteId(null);
                          onSuccess('Item removed.');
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
                      onClick={() => setConfirmDeleteId(c.id)}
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
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <form
            onSubmit={handleSaveTraining}
            className="lg:col-span-5 bg-white border border-stone-200 rounded-xl p-5 space-y-3 shadow-xs"
          >
            <div className="flex items-center justify-between border-b border-stone-200 pb-3">
              <h3 className="text-sm font-bold text-stone-900">
                {editingTrainingId ? 'Edit Training Program' : 'Add Training Program'}
              </h3>
              {editingTrainingId && (
                <button
                  type="button"
                  onClick={resetTrainingForm}
                  className="font-semibold text-stone-600 hover:text-stone-900"
                >
                  Cancel
                </button>
              )}
            </div>

            <div>
              <label className="block font-bold text-stone-700 mb-1">Training Title *</label>
              <input
                type="text"
                required
                minLength={3}
                maxLength={220}
                value={trainingForm.title}
                onChange={(e) => setTrainingForm({ ...trainingForm, title: e.target.value })}
                className="w-full px-3 py-2 border border-stone-300 rounded-lg"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block font-bold text-stone-700 mb-1">Category *</label>
                <select
                  value={trainingForm.category}
                  onChange={(e) =>
                    setTrainingForm({
                      ...trainingForm,
                      category: e.target.value as TrainingProgram['category'],
                    })
                  }
                  className="w-full px-3 py-2 border border-stone-300 rounded-lg bg-white"
                >
                  <option value="Farmers">Farmers</option>
                  <option value="Rural Youth">Rural Youth</option>
                  <option value="Extension Personnel">Extension Personnel</option>
                  <option value="Women SHG">Women SHG</option>
                </select>
              </div>
              <div>
                <label className="block font-bold text-stone-700 mb-1">Status *</label>
                <select
                  value={trainingForm.status}
                  onChange={(e) =>
                    setTrainingForm({
                      ...trainingForm,
                      status: e.target.value as TrainingProgram['status'],
                    })
                  }
                  className="w-full px-3 py-2 border border-stone-300 rounded-lg bg-white"
                >
                  <option value="Open">Open</option>
                  <option value="Filling Fast">Filling Fast</option>
                  <option value="Closed">Closed</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2">
              <div>
                <label className="block font-bold text-stone-700 mb-1">Start Date *</label>
                <input
                  type="text"
                  required
                  minLength={2}
                  maxLength={60}
                  value={trainingForm.startDate}
                  onChange={(e) => setTrainingForm({ ...trainingForm, startDate: e.target.value })}
                  className="w-full px-2.5 py-2 border border-stone-300 rounded-lg"
                />
              </div>
              <div>
                <label className="block font-bold text-stone-700 mb-1">End Date *</label>
                <input
                  type="text"
                  required
                  minLength={2}
                  maxLength={60}
                  value={trainingForm.endDate}
                  onChange={(e) => setTrainingForm({ ...trainingForm, endDate: e.target.value })}
                  className="w-full px-2.5 py-2 border border-stone-300 rounded-lg"
                />
              </div>
              <div>
                <label className="block font-bold text-stone-700 mb-1">Duration *</label>
                <input
                  type="text"
                  required
                  minLength={2}
                  maxLength={60}
                  value={trainingForm.duration}
                  onChange={(e) => setTrainingForm({ ...trainingForm, duration: e.target.value })}
                  className="w-full px-2.5 py-2 border border-stone-300 rounded-lg"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block font-bold text-stone-700 mb-1">Coordinator *</label>
                <input
                  type="text"
                  required
                  minLength={2}
                  maxLength={120}
                  value={trainingForm.coordinator}
                  onChange={(e) => setTrainingForm({ ...trainingForm, coordinator: e.target.value })}
                  className="w-full px-3 py-2 border border-stone-300 rounded-lg"
                />
              </div>
              <div>
                <label className="block font-bold text-stone-700 mb-1">Venue *</label>
                <input
                  type="text"
                  required
                  minLength={2}
                  maxLength={180}
                  value={trainingForm.venue}
                  onChange={(e) => setTrainingForm({ ...trainingForm, venue: e.target.value })}
                  className="w-full px-3 py-2 border border-stone-300 rounded-lg"
                />
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2">
              <div>
                <label className="block font-bold text-stone-700 mb-1">Total Seats *</label>
                <input
                  type="number"
                  min={1}
                  max={500}
                  required
                  value={trainingForm.totalSeats}
                  onChange={(e) => setTrainingForm({ ...trainingForm, totalSeats: Number(e.target.value) })}
                  className="w-full px-2.5 py-2 border border-stone-300 rounded-lg"
                />
              </div>
              <div>
                <label className="block font-bold text-stone-700 mb-1">Open Seats *</label>
                <input
                  type="number"
                  min={0}
                  max={500}
                  required
                  value={trainingForm.availableSeats}
                  onChange={(e) => setTrainingForm({ ...trainingForm, availableSeats: Number(e.target.value) })}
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
                  value={trainingForm.sortOrder}
                  onChange={(e) => setTrainingForm({ ...trainingForm, sortOrder: Number(e.target.value) })}
                  className="w-full px-2.5 py-2 border border-stone-300 rounded-lg"
                />
              </div>
            </div>

            <div>
              <label className="block font-bold text-stone-700 mb-1">Eligibility *</label>
              <input
                type="text"
                required
                minLength={2}
                maxLength={250}
                value={trainingForm.eligibility}
                onChange={(e) => setTrainingForm({ ...trainingForm, eligibility: e.target.value })}
                className="w-full px-3 py-2 border border-stone-300 rounded-lg"
              />
            </div>

            <button
              type="submit"
              disabled={busy === 'save-training'}
              className="w-full py-2.5 rounded-lg bg-[#255234] hover:bg-[#1b3c25] text-white font-bold flex items-center justify-center gap-2"
            >
              {editingTrainingId ? <Save className="w-4 h-4 text-[#e6b355]" /> : <Plus className="w-4 h-4 text-[#e6b355]" />}
              <span>{editingTrainingId ? 'Update Training' : 'Add Training Program'}</span>
            </button>
          </form>

          <div className="lg:col-span-7 bg-white border border-stone-200 rounded-xl p-5 space-y-3 shadow-xs">
            <h3 className="text-sm font-bold text-stone-900 border-b border-stone-200 pb-3">
              Vocational Training Calendar ({trainings.length})
            </h3>
            {trainings.map((t) => (
              <div
                key={t.id}
                className="border border-stone-200 rounded-lg p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div className="min-w-0 space-y-0.5">
                  <div className="text-[11px] font-bold text-[#8c5d22] uppercase">
                    {t.category} · {t.startDate} – {t.endDate} ({t.status})
                  </div>
                  <h4 className="text-sm font-bold text-stone-900">{t.title}</h4>
                  <p className="text-stone-600">
                    {t.venue} · {t.availableSeats}/{t.totalSeats} seats open
                  </p>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => {
                      setEditingTrainingId(t.id);
                      setTrainingForm({
                        title: t.title,
                        category: t.category,
                        startDate: t.startDate,
                        endDate: t.endDate,
                        duration: t.duration,
                        venue: t.venue,
                        coordinator: t.coordinator,
                        totalSeats: t.totalSeats,
                        availableSeats: t.availableSeats,
                        eligibility: t.eligibility,
                        status: t.status,
                        sortOrder: t.sortOrder,
                      });
                    }}
                    className="px-2.5 py-1.5 rounded border border-stone-300 hover:bg-stone-100 font-semibold"
                  >
                    Edit
                  </button>
                  {confirmDeleteId === t.id ? (
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={async () => {
                          await deleteTraining(t.id);
                          setConfirmDeleteId(null);
                          onSuccess('Training removed.');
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
                      onClick={() => setConfirmDeleteId(t.id)}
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
      )}
    </div>
  );
};

export const AdminOftPageEditor: React.FC<EditorFeedbackProps> = ({ onSuccess, onError }) => {
  const { oftDemos, saveOftDemo, deleteOftDemo } = useKvkCms();
  const [editingId, setEditingId] = useState<string | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const [form, setForm] = useState<Omit<OftDemoItem, 'id'>>({
    category: 'OFT — Saffron Agronomy',
    title: '',
    description: '',
    result: '',
    sortOrder: oftDemos.length + 1,
  });

  const resetForm = () => {
    setEditingId(null);
    setForm({
      category: 'OFT — Saffron Agronomy',
      title: '',
      description: '',
      result: '',
      sortOrder: oftDemos.length + 1,
    });
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    try {
      await saveOftDemo({
        id: editingId ?? undefined,
        category: form.category.trim(),
        title: form.title.trim(),
        description: form.description.trim(),
        result: form.result.trim(),
        sortOrder: form.sortOrder,
      });
      onSuccess(editingId ? 'OFT trial updated live.' : 'New OFT trial added.');
      resetForm();
    } catch (err) {
      onError(err, 'Could not save OFT trial.');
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
            <FlaskConical className="w-4 h-4 text-[#255234]" />
            <h3 className="text-sm font-bold text-stone-900">
              {editingId ? 'Edit On-Farm Trial (OFT)' : 'Add On-Farm Trial (OFT)'}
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
            <label className="block font-bold text-stone-700 mb-1">Trial Discipline / Category *</label>
            <input
              type="text"
              required
              minLength={2}
              maxLength={80}
              value={form.category}
              onChange={(e) => setForm({ ...form, category: e.target.value })}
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

        <div>
          <label className="block font-bold text-stone-700 mb-1">OFT Experiment Title *</label>
          <input
            type="text"
            required
            minLength={3}
            maxLength={200}
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            className="w-full px-3 py-2 border border-stone-300 rounded-lg"
          />
        </div>

        <div>
          <label className="block font-bold text-stone-700 mb-1">Trial Objective &amp; Treatments *</label>
          <textarea
            rows={3}
            required
            minLength={5}
            maxLength={800}
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            className="w-full px-3 py-2 border border-stone-300 rounded-lg"
          />
        </div>

        <div>
          <label className="block font-bold text-stone-700 mb-1">Key Field Finding / Outcome *</label>
          <textarea
            rows={2}
            required
            minLength={5}
            maxLength={500}
            value={form.result}
            onChange={(e) => setForm({ ...form, result: e.target.value })}
            className="w-full px-3 py-2 border border-stone-300 rounded-lg"
          />
        </div>

        <button
          type="submit"
          disabled={busy}
          className="w-full py-2.5 rounded-lg bg-[#255234] hover:bg-[#1b3c25] text-white font-bold flex items-center justify-center gap-2"
        >
          {editingId ? <Save className="w-4 h-4 text-[#e6b355]" /> : <Plus className="w-4 h-4 text-[#e6b355]" />}
          <span>{editingId ? 'Update OFT Trial' : 'Publish OFT Trial'}</span>
        </button>
      </form>

      <div className="lg:col-span-7 bg-white border border-stone-200 rounded-xl p-5 space-y-3 shadow-xs">
        <h3 className="text-sm font-bold text-stone-900 border-b border-stone-200 pb-3">
          On-Farm Testing (OFT) Records ({oftDemos.length})
        </h3>
        {oftDemos.map((o) => (
          <div
            key={o.id}
            className="border border-stone-200 rounded-lg p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
          >
            <div className="min-w-0 space-y-0.5">
              <div className="text-[11px] font-bold text-[#8c5d22] uppercase">
                #{o.sortOrder} · {o.category}
              </div>
              <h4 className="text-sm font-bold text-stone-900">{o.title}</h4>
              <p className="text-stone-600 line-clamp-1">{o.result}</p>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => {
                  setEditingId(o.id);
                  setForm({
                    category: o.category,
                    title: o.title,
                    description: o.description,
                    result: o.result,
                    sortOrder: o.sortOrder,
                  });
                }}
                className="px-2.5 py-1.5 rounded border border-stone-300 hover:bg-stone-100 font-semibold"
              >
                Edit
              </button>
              {confirmDeleteId === o.id ? (
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={async () => {
                      await deleteOftDemo(o.id);
                      setConfirmDeleteId(null);
                      onSuccess('OFT trial deleted.');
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
                  onClick={() => setConfirmDeleteId(o.id)}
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

export const AdminFldPageEditor: React.FC<EditorFeedbackProps> = ({
  onSuccess,
  onError,
  photoPresets = [],
}) => {
  const { fldDemos, saveFldDemo, deleteFldDemo, successStories, saveSuccessStory, deleteSuccessStory } =
    useKvkCms();
  const [subTab, setSubTab] = useState<'fld' | 'stories'>('fld');
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const [editingFldId, setEditingFldId] = useState<string | null>(null);
  const [fldForm, setFldForm] = useState<Omit<FldDemoItem, 'id'>>({
    crop: '',
    technology: '',
    coverage: '',
    demoYield: '',
    checkYield: '',
    percentIncrease: '',
    sortOrder: fldDemos.length + 1,
  });

  const [editingStoryId, setEditingStoryId] = useState<string | null>(null);
  const [storyForm, setStoryForm] = useState<Omit<SuccessStoryCmsItem, 'id'>>({
    farmerName: '',
    village: '',
    enterprise: '',
    innovation: '',
    annualIncomeBefore: '',
    annualIncomeAfter: '',
    impact: '',
    image: '',
    sortOrder: successStories.length + 1,
  });

  const resetFld = () => {
    setEditingFldId(null);
    setFldForm({
      crop: '',
      technology: '',
      coverage: '',
      demoYield: '',
      checkYield: '',
      percentIncrease: '',
      sortOrder: fldDemos.length + 1,
    });
  };

  const resetStory = () => {
    setEditingStoryId(null);
    setStoryForm({
      farmerName: '',
      village: '',
      enterprise: '',
      innovation: '',
      annualIncomeBefore: '',
      annualIncomeAfter: '',
      impact: '',
      image: '',
      sortOrder: successStories.length + 1,
    });
  };

  const handleSaveFld = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    try {
      await saveFldDemo({ id: editingFldId ?? undefined, ...fldForm });
      onSuccess(editingFldId ? 'FLD table row updated live.' : 'New FLD result added.');
      resetFld();
    } catch (err) {
      onError(err, 'Could not save FLD entry.');
    } finally {
      setBusy(false);
    }
  };

  const handleSaveStory = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    try {
      await saveSuccessStory({ id: editingStoryId ?? undefined, ...storyForm });
      onSuccess(editingStoryId ? 'Farmer Success Story updated live.' : 'New Success Story added.');
      resetStory();
    } catch (err) {
      onError(err, 'Could not save Success Story.');
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="space-y-5 text-xs">
      <div className="bg-white border border-stone-200 rounded-xl p-1.5 flex flex-wrap gap-1.5 shadow-xs">
        <button
          type="button"
          onClick={() => {
            setSubTab('fld');
            setConfirmDeleteId(null);
          }}
          className={`px-3 py-2 rounded-lg font-bold flex items-center gap-1.5 ${
            subTab === 'fld' ? 'bg-[#255234] text-[#e6b355]' : 'text-stone-700 hover:bg-stone-100'
          }`}
        >
          <Table2 className="w-3.5 h-3.5" />
          <span>Frontline Demonstrations Table ({fldDemos.length})</span>
        </button>
        <button
          type="button"
          onClick={() => {
            setSubTab('stories');
            setConfirmDeleteId(null);
          }}
          className={`px-3 py-2 rounded-lg font-bold flex items-center gap-1.5 ${
            subTab === 'stories' ? 'bg-[#255234] text-[#e6b355]' : 'text-stone-700 hover:bg-stone-100'
          }`}
        >
          <Award className="w-3.5 h-3.5" />
          <span>Farmer Success Stories ({successStories.length})</span>
        </button>
      </div>

      {subTab === 'fld' ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <form
            onSubmit={handleSaveFld}
            className="lg:col-span-5 bg-white border border-stone-200 rounded-xl p-5 space-y-3 shadow-xs"
          >
            <div className="flex items-center justify-between border-b border-stone-200 pb-3">
              <h3 className="text-sm font-bold text-stone-900">
                {editingFldId ? 'Edit FLD Entry' : 'Add Frontline Demonstration'}
              </h3>
              {editingFldId && (
                <button type="button" onClick={resetFld} className="font-semibold text-stone-600">
                  Cancel
                </button>
              )}
            </div>

            <div className="grid grid-cols-3 gap-3">
              <div className="col-span-2">
                <label className="block font-bold text-stone-700 mb-1">Crop *</label>
                <input
                  type="text"
                  required
                  minLength={2}
                  maxLength={100}
                  placeholder="e.g. Saffron (GI)"
                  value={fldForm.crop}
                  onChange={(e) => setFldForm({ ...fldForm, crop: e.target.value })}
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
                  value={fldForm.sortOrder}
                  onChange={(e) => setFldForm({ ...fldForm, sortOrder: Number(e.target.value) })}
                  className="w-full px-3 py-2 border border-stone-300 rounded-lg"
                />
              </div>
            </div>

            <div>
              <label className="block font-bold text-stone-700 mb-1">Demonstrated Technology *</label>
              <input
                type="text"
                required
                minLength={2}
                maxLength={250}
                value={fldForm.technology}
                onChange={(e) => setFormSafe(fldForm, setFldForm, 'technology', e.target.value)}
                className="w-full px-3 py-2 border border-stone-300 rounded-lg"
              />
            </div>

            <div>
              <label className="block font-bold text-stone-700 mb-1">Area &amp; Farmer Coverage *</label>
              <input
                type="text"
                required
                minLength={2}
                maxLength={120}
                placeholder="e.g. 60 farmers (15 ha)"
                value={fldForm.coverage}
                onChange={(e) => setFldForm({ ...fldForm, coverage: e.target.value })}
                className="w-full px-3 py-2 border border-stone-300 rounded-lg"
              />
            </div>

            <div className="grid grid-cols-3 gap-2">
              <div>
                <label className="block font-bold text-stone-700 mb-1">Demo Yield *</label>
                <input
                  type="text"
                  required
                  maxLength={60}
                  value={fldForm.demoYield}
                  onChange={(e) => setFldForm({ ...fldForm, demoYield: e.target.value })}
                  className="w-full px-2.5 py-2 border border-stone-300 rounded-lg"
                />
              </div>
              <div>
                <label className="block font-bold text-stone-700 mb-1">Check Yield *</label>
                <input
                  type="text"
                  required
                  maxLength={60}
                  value={fldForm.checkYield}
                  onChange={(e) => setFldForm({ ...fldForm, checkYield: e.target.value })}
                  className="w-full px-2.5 py-2 border border-stone-300 rounded-lg"
                />
              </div>
              <div>
                <label className="block font-bold text-stone-700 mb-1">% Gain *</label>
                <input
                  type="text"
                  required
                  maxLength={40}
                  placeholder="+ 73%"
                  value={fldForm.percentIncrease}
                  onChange={(e) => setFldForm({ ...fldForm, percentIncrease: e.target.value })}
                  className="w-full px-2.5 py-2 border border-stone-300 rounded-lg"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={busy}
              className="w-full py-2.5 rounded-lg bg-[#255234] hover:bg-[#1b3c25] text-white font-bold flex items-center justify-center gap-2"
            >
              {editingFldId ? <Save className="w-4 h-4 text-[#e6b355]" /> : <Plus className="w-4 h-4 text-[#e6b355]" />}
              <span>{editingFldId ? 'Update FLD Row' : 'Add FLD Row'}</span>
            </button>
          </form>

          <div className="lg:col-span-7 bg-white border border-stone-200 rounded-xl p-5 space-y-3 shadow-xs">
            <h3 className="text-sm font-bold text-stone-900 border-b border-stone-200 pb-3">
              FLD Yield Impact Records ({fldDemos.length})
            </h3>
            {fldDemos.map((f) => (
              <div
                key={f.id}
                className="border border-stone-200 rounded-lg p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div className="min-w-0">
                  <div className="text-[11px] font-bold text-[#8c5d22] uppercase">
                    {f.crop} · {f.coverage} · Gain {f.percentIncrease}
                  </div>
                  <h4 className="text-sm font-bold text-stone-900">{f.technology}</h4>
                  <p className="text-stone-600">
                    Demo: {f.demoYield} vs Local Check: {f.checkYield}
                  </p>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => {
                      setEditingFldId(f.id);
                      setFldForm({
                        crop: f.crop,
                        technology: f.technology,
                        coverage: f.coverage,
                        demoYield: f.demoYield,
                        checkYield: f.checkYield,
                        percentIncrease: f.percentIncrease,
                        sortOrder: f.sortOrder,
                      });
                    }}
                    className="px-2.5 py-1.5 rounded border border-stone-300 hover:bg-stone-100 font-semibold"
                  >
                    Edit
                  </button>
                  {confirmDeleteId === f.id ? (
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={async () => {
                          await deleteFldDemo(f.id);
                          setConfirmDeleteId(null);
                          onSuccess('FLD row deleted.');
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
                      onClick={() => setConfirmDeleteId(f.id)}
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
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <form
            onSubmit={handleSaveStory}
            className="lg:col-span-5 bg-white border border-stone-200 rounded-xl p-5 space-y-3 shadow-xs"
          >
            <div className="flex items-center justify-between border-b border-stone-200 pb-3">
              <h3 className="text-sm font-bold text-stone-900">
                {editingStoryId ? 'Edit Farmer Success Story' : 'Add Farmer Success Story'}
              </h3>
              {editingStoryId && (
                <button type="button" onClick={resetStory} className="font-semibold text-stone-600">
                  Cancel
                </button>
              )}
            </div>

            <div className="grid grid-cols-3 gap-3">
              <div className="col-span-2">
                <label className="block font-bold text-stone-700 mb-1">Farmer / SHG Name *</label>
                <input
                  type="text"
                  required
                  minLength={2}
                  maxLength={120}
                  value={storyForm.farmerName}
                  onChange={(e) => setStoryForm({ ...storyForm, farmerName: e.target.value })}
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
                  value={storyForm.sortOrder}
                  onChange={(e) => setStoryForm({ ...storyForm, sortOrder: Number(e.target.value) })}
                  className="w-full px-3 py-2 border border-stone-300 rounded-lg"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block font-bold text-stone-700 mb-1">Village / Block *</label>
                <input
                  type="text"
                  required
                  minLength={2}
                  maxLength={120}
                  value={storyForm.village}
                  onChange={(e) => setStoryForm({ ...storyForm, village: e.target.value })}
                  className="w-full px-3 py-2 border border-stone-300 rounded-lg"
                />
              </div>
              <div>
                <label className="block font-bold text-stone-700 mb-1">Enterprise *</label>
                <input
                  type="text"
                  required
                  minLength={2}
                  maxLength={200}
                  value={storyForm.enterprise}
                  onChange={(e) => setStoryForm({ ...storyForm, enterprise: e.target.value })}
                  className="w-full px-3 py-2 border border-stone-300 rounded-lg"
                />
              </div>
            </div>

            <AdminPhotoInput
              label="Farmer / Field Photo (Optional)"
              value={storyForm.image}
              onChange={(url) => setStoryForm({ ...storyForm, image: url })}
              presets={photoPresets}
              onError={onError}
              onUploaded={(name) => onSuccess(`Photo "${name}" attached.`)}
            />

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block font-bold text-stone-700 mb-1">Income Before *</label>
                <input
                  type="text"
                  required
                  maxLength={80}
                  placeholder="e.g. ₹ 1.2 Lakh / yr"
                  value={storyForm.annualIncomeBefore}
                  onChange={(e) => setStoryForm({ ...storyForm, annualIncomeBefore: e.target.value })}
                  className="w-full px-3 py-2 border border-stone-300 rounded-lg"
                />
              </div>
              <div>
                <label className="block font-bold text-stone-700 mb-1">Income After *</label>
                <input
                  type="text"
                  required
                  maxLength={80}
                  placeholder="e.g. ₹ 4.8 Lakh / yr"
                  value={storyForm.annualIncomeAfter}
                  onChange={(e) => setStoryForm({ ...storyForm, annualIncomeAfter: e.target.value })}
                  className="w-full px-3 py-2 border border-stone-300 rounded-lg"
                />
              </div>
            </div>

            <div>
              <label className="block font-bold text-stone-700 mb-1">KVK Intervention / Innovation *</label>
              <textarea
                rows={2}
                required
                minLength={5}
                maxLength={800}
                value={storyForm.innovation}
                onChange={(e) => setStoryForm({ ...storyForm, innovation: e.target.value })}
                className="w-full px-3 py-2 border border-stone-300 rounded-lg"
              />
            </div>

            <div>
              <label className="block font-bold text-stone-700 mb-1">Socio-Economic Impact *</label>
              <textarea
                rows={2}
                required
                minLength={5}
                maxLength={600}
                value={storyForm.impact}
                onChange={(e) => setStoryForm({ ...storyForm, impact: e.target.value })}
                className="w-full px-3 py-2 border border-stone-300 rounded-lg"
              />
            </div>

            <button
              type="submit"
              disabled={busy}
              className="w-full py-2.5 rounded-lg bg-[#255234] hover:bg-[#1b3c25] text-white font-bold flex items-center justify-center gap-2"
            >
              {editingStoryId ? <Save className="w-4 h-4 text-[#e6b355]" /> : <Plus className="w-4 h-4 text-[#e6b355]" />}
              <span>{editingStoryId ? 'Update Success Story' : 'Publish Success Story'}</span>
            </button>
          </form>

          <div className="lg:col-span-7 bg-white border border-stone-200 rounded-xl p-5 space-y-3 shadow-xs">
            <h3 className="text-sm font-bold text-stone-900 border-b border-stone-200 pb-3">
              Progressive Farmer Case Studies ({successStories.length})
            </h3>
            {successStories.map((s) => (
              <div
                key={s.id}
                className="border border-stone-200 rounded-lg p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div className="flex items-center gap-3 min-w-0">
                  {s.image && (
                    <img
                      src={s.image}
                      alt={s.farmerName}
                      referrerPolicy="no-referrer"
                      className="w-14 h-12 rounded object-cover border border-stone-200 shrink-0"
                    />
                  )}
                  <div className="min-w-0">
                    <div className="text-[11px] font-bold text-[#8c5d22] uppercase">
                      {s.village} · {s.annualIncomeBefore} → {s.annualIncomeAfter}
                    </div>
                    <h4 className="text-sm font-bold text-stone-900 truncate">{s.farmerName}</h4>
                    <p className="text-stone-600 truncate">{s.enterprise}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => {
                      setEditingStoryId(s.id);
                      setStoryForm({
                        farmerName: s.farmerName,
                        village: s.village,
                        enterprise: s.enterprise,
                        innovation: s.innovation,
                        annualIncomeBefore: s.annualIncomeBefore,
                        annualIncomeAfter: s.annualIncomeAfter,
                        impact: s.impact,
                        image: s.image,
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
                          await deleteSuccessStory(s.id);
                          setConfirmDeleteId(null);
                          onSuccess('Success story deleted.');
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
      )}
    </div>
  );
};

function setFormSafe(
  curr: Omit<FldDemoItem, 'id'>,
  setter: React.Dispatch<React.SetStateAction<Omit<FldDemoItem, 'id'>>>,
  key: keyof Omit<FldDemoItem, 'id'>,
  val: string
) {
  setter({ ...curr, [key]: val });
}
