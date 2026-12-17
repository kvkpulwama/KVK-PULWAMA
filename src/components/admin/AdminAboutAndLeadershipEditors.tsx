import React, { useState } from 'react';
import { Save, Plus, Edit3, Trash2, BookOpen, Shield, Compass, Building2 } from 'lucide-react';
import {
  useKvkCms,
  SiteConfigData,
  InfoCardItem,
  LeaderItem,
  ThrustAreaItem,
} from '../../context/KvkCmsContext';
import { AdminPhotoInput, EditorFeedbackProps } from './adminPhotoUtils';

interface ConfigBackedEditorProps extends EditorFeedbackProps {
  configForm: SiteConfigData;
  onChangeConfig: (next: SiteConfigData) => void;
  onSaveConfig: (e: React.FormEvent) => Promise<void>;
  savingConfig: boolean;
}

export const AdminAboutPageEditor: React.FC<ConfigBackedEditorProps> = ({
  configForm,
  onChangeConfig,
  onSaveConfig,
  savingConfig,
  onSuccess,
  onError,
  photoPresets = [],
}) => {
  const { infoCards, saveInfoCard, deleteInfoCard, thrustAreas, saveThrustArea, deleteThrustArea } =
    useKvkCms();

  const [aboutTab, setAboutTab] = useState<'genesis' | 'mandates' | 'facilities' | 'thrusts'>('genesis');
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [busyId, setBusyId] = useState<string | null>(null);

  // Mandate / Facility InfoCard form
  const [editingCardId, setEditingCardId] = useState<string | null>(null);
  const [cardForm, setCardForm] = useState<{
    badge: string;
    title: string;
    value: string;
    description: string;
    sortOrder: number;
  }>({
    badge: 'ICAR Mandate',
    title: '',
    value: '',
    description: '',
    sortOrder: 1,
  });

  // Thrust Area form
  const [editingThrustId, setEditingThrustId] = useState<string | null>(null);
  const [thrustForm, setThrustForm] = useState<{
    title: string;
    subtitle: string;
    badge: string;
    image: string;
    description: string;
    pointsText: string;
    impactStat: string;
    sortOrder: number;
  }>({
    title: '',
    subtitle: '',
    badge: 'Thrust Area',
    image: '',
    description: '',
    pointsText: '',
    impactStat: '',
    sortOrder: thrustAreas.length + 1,
  });

  const activeSection = aboutTab === 'facilities' ? 'about-facility' : 'about-mandate';
  const filteredCards = infoCards.filter((c) => c.section === activeSection);

  const resetCardForm = (section: 'about-mandate' | 'about-facility') => {
    setEditingCardId(null);
    const count = infoCards.filter((c) => c.section === section).length;
    setCardForm({
      badge: section === 'about-mandate' ? `Mandate 0${count + 1}` : 'Campus Facility',
      title: '',
      value: section === 'about-mandate' ? '' : 'Available',
      description: '',
      sortOrder: count + 1,
    });
  };

  const startEditCard = (card: InfoCardItem) => {
    setEditingCardId(card.id);
    setCardForm({
      badge: card.badge,
      title: card.title,
      value: card.value,
      description: card.description,
      sortOrder: card.sortOrder,
    });
  };

  const handleSaveCard = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusyId('save-card');
    try {
      await saveInfoCard({
        id: editingCardId ?? undefined,
        section: activeSection,
        badge: cardForm.badge.trim(),
        title: cardForm.title.trim(),
        value: cardForm.value.trim(),
        description: cardForm.description.trim(),
        sortOrder: cardForm.sortOrder,
      });
      onSuccess(
        editingCardId
          ? 'About page card updated live.'
          : `${aboutTab === 'facilities' ? 'Facility' : 'Mandate'} card added to About page.`
      );
      resetCardForm(activeSection);
    } catch (err) {
      onError(err, 'Could not save About page card.');
    } finally {
      setBusyId(null);
    }
  };

  const handleDeleteCard = async (id: string) => {
    setBusyId(`del-${id}`);
    try {
      await deleteInfoCard(id);
      if (editingCardId === id) resetCardForm(activeSection);
      setConfirmDeleteId(null);
      onSuccess('Card deleted from About page.');
    } catch (err) {
      onError(err, 'Could not delete card.');
    } finally {
      setBusyId(null);
    }
  };

  const resetThrustForm = () => {
    setEditingThrustId(null);
    setThrustForm({
      title: '',
      subtitle: '',
      badge: 'Core Programme',
      image: '',
      description: '',
      pointsText: '',
      impactStat: '',
      sortOrder: thrustAreas.length + 1,
    });
  };

  const startEditThrust = (t: ThrustAreaItem) => {
    setEditingThrustId(t.id);
    setThrustForm({
      title: t.title,
      subtitle: t.subtitle,
      badge: t.badge,
      image: t.image,
      description: t.description,
      pointsText: t.points.join('\n'),
      impactStat: t.impactStat,
      sortOrder: t.sortOrder,
    });
  };

  const handleSaveThrust = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusyId('save-thrust');
    try {
      const points = thrustForm.pointsText
        .split('\n')
        .map((line) => line.trim())
        .filter(Boolean)
        .slice(0, 15);
      await saveThrustArea({
        id: editingThrustId ?? undefined,
        title: thrustForm.title.trim(),
        subtitle: thrustForm.subtitle.trim(),
        badge: thrustForm.badge.trim(),
        image: thrustForm.image.trim(),
        description: thrustForm.description.trim(),
        points: points.length > 0 ? points : ['Field demonstration and farmer capacity building'],
        impactStat: thrustForm.impactStat.trim(),
        sortOrder: thrustForm.sortOrder,
      });
      onSuccess(editingThrustId ? 'Thrust Area updated live.' : 'New Thrust Area added to About page.');
      resetThrustForm();
    } catch (err) {
      onError(err, 'Failed to save Thrust Area. Check field lengths.');
    } finally {
      setBusyId(null);
    }
  };

  const handleDeleteThrust = async (id: string) => {
    setBusyId(`del-${id}`);
    try {
      await deleteThrustArea(id);
      if (editingThrustId === id) resetThrustForm();
      setConfirmDeleteId(null);
      onSuccess('Thrust Area removed.');
    } catch (err) {
      onError(err, 'Could not remove Thrust Area.');
    } finally {
      setBusyId(null);
    }
  };

  return (
    <div className="space-y-5">
      {/* Sub-navigation inside About Page Editor */}
      <div className="bg-white border border-stone-200 rounded-xl p-1.5 flex flex-wrap gap-1.5 shadow-xs">
        {[
          { id: 'genesis' as const, label: 'Genesis & District Agro Profile', icon: <BookOpen className="w-3.5 h-3.5" /> },
          {
            id: 'mandates' as const,
            label: `ICAR Mandates (${infoCards.filter((c) => c.section === 'about-mandate').length})`,
            icon: <Shield className="w-3.5 h-3.5" />,
          },
          {
            id: 'facilities' as const,
            label: `Campus Facilities (${infoCards.filter((c) => c.section === 'about-facility').length})`,
            icon: <Building2 className="w-3.5 h-3.5" />,
          },
          {
            id: 'thrusts' as const,
            label: `Thrust Areas (${thrustAreas.length})`,
            icon: <Compass className="w-3.5 h-3.5" />,
          },
        ].map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => {
              setAboutTab(item.id);
              setConfirmDeleteId(null);
              if (item.id === 'mandates' || item.id === 'facilities') {
                resetCardForm(item.id === 'facilities' ? 'about-facility' : 'about-mandate');
              }
            }}
            className={`px-3 py-2 rounded-lg text-xs font-bold flex items-center gap-1.5 transition-colors ${
              aboutTab === item.id ? 'bg-[#255234] text-[#e6b355]' : 'text-stone-700 hover:bg-stone-100'
            }`}
          >
            {item.icon}
            <span>{item.label}</span>
          </button>
        ))}
      </div>

      {/* Genesis & Agro-Climatic District Profile */}
      {aboutTab === 'genesis' && (
        <form
          onSubmit={onSaveConfig}
          className="bg-white border border-stone-200 rounded-xl p-5 sm:p-6 space-y-5 shadow-xs text-xs"
        >
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-stone-200 pb-3">
            <div>
              <h3 className="text-base font-bold text-stone-900">
                About Page — Genesis &amp; District Pulwama Profile
              </h3>
              <p className="text-stone-500">
                Updates the introductory narrative and Agro-Climatic Fact Box on the About KVK Pulwama page.
              </p>
            </div>
            <button
              type="submit"
              disabled={savingConfig}
              className="px-4 py-2 rounded-lg bg-[#255234] hover:bg-[#1b3c25] text-white font-bold flex items-center gap-1.5"
            >
              <Save className="w-4 h-4 text-[#e6b355]" />
              <span>{savingConfig ? 'Saving...' : 'Save About Page'}</span>
            </button>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block font-bold text-stone-700 mb-1">
                About Page Header Subtitle (10–1000 chars) *
              </label>
              <textarea
                rows={2}
                required
                minLength={10}
                maxLength={1000}
                value={configForm.aboutHeaderDesc}
                onChange={(e) => onChangeConfig({ ...configForm, aboutHeaderDesc: e.target.value })}
                className="w-full px-3 py-2 border border-stone-300 rounded-lg"
              />
            </div>

            <div>
              <label className="block font-bold text-stone-700 mb-1">
                Institutional Genesis Paragraph 1 (10–2000 chars) *
              </label>
              <textarea
                rows={3}
                required
                minLength={10}
                maxLength={2000}
                value={configForm.aboutGenesis}
                onChange={(e) => onChangeConfig({ ...configForm, aboutGenesis: e.target.value })}
                className="w-full px-3 py-2 border border-stone-300 rounded-lg"
              />
            </div>

            <div>
              <label className="block font-bold text-stone-700 mb-1">
                Institutional Genesis Paragraph 2 (max 1500 chars)
              </label>
              <textarea
                rows={3}
                maxLength={1500}
                value={configForm.aboutSecondPara}
                onChange={(e) => onChangeConfig({ ...configForm, aboutSecondPara: e.target.value })}
                className="w-full px-3 py-2 border border-stone-300 rounded-lg"
              />
            </div>

            <div className="border-t border-stone-200 pt-4">
              <h4 className="font-bold text-stone-800 uppercase tracking-wider mb-3">
                District Pulwama Agro-Climatic Parameters
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-stone-700 mb-1">Agro-Climatic Zone</label>
                  <input
                    type="text"
                    maxLength={180}
                    value={configForm.agroClimaticZone}
                    onChange={(e) => onChangeConfig({ ...configForm, agroClimaticZone: e.target.value })}
                    className="w-full px-3 py-2 border border-stone-300 rounded-lg"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-stone-700 mb-1">Geographical Area</label>
                  <input
                    type="text"
                    maxLength={80}
                    value={configForm.districtArea}
                    onChange={(e) => onChangeConfig({ ...configForm, districtArea: e.target.value })}
                    className="w-full px-3 py-2 border border-stone-300 rounded-lg"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-stone-700 mb-1">Altitude Range</label>
                  <input
                    type="text"
                    maxLength={80}
                    value={configForm.districtAltitude}
                    onChange={(e) => onChangeConfig({ ...configForm, districtAltitude: e.target.value })}
                    className="w-full px-3 py-2 border border-stone-300 rounded-lg"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-stone-700 mb-1">Annual Rainfall</label>
                  <input
                    type="text"
                    maxLength={80}
                    value={configForm.districtRainfall}
                    onChange={(e) => onChangeConfig({ ...configForm, districtRainfall: e.target.value })}
                    className="w-full px-3 py-2 border border-stone-300 rounded-lg"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-stone-700 mb-1">Dominant Soil Types</label>
                  <input
                    type="text"
                    maxLength={200}
                    value={configForm.districtSoils}
                    onChange={(e) => onChangeConfig({ ...configForm, districtSoils: e.target.value })}
                    className="w-full px-3 py-2 border border-stone-300 rounded-lg"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-stone-700 mb-1">Major Crops &amp; Enterprises</label>
                  <input
                    type="text"
                    maxLength={400}
                    value={configForm.districtCrops}
                    onChange={(e) => onChangeConfig({ ...configForm, districtCrops: e.target.value })}
                    className="w-full px-3 py-2 border border-stone-300 rounded-lg"
                  />
                </div>
              </div>
            </div>
          </div>
        </form>
      )}

      {/* Mandates & Campus Facilities */}
      {(aboutTab === 'mandates' || aboutTab === 'facilities') && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start text-xs">
          <form
            onSubmit={handleSaveCard}
            className="lg:col-span-5 bg-white border border-stone-200 rounded-xl p-5 space-y-3.5 shadow-xs"
          >
            <div className="flex items-center justify-between border-b border-stone-200 pb-3">
              <h3 className="text-sm font-bold text-stone-900">
                {editingCardId
                  ? `Edit ${aboutTab === 'facilities' ? 'Campus Facility' : 'ICAR Mandate'}`
                  : `Add ${aboutTab === 'facilities' ? 'Campus Facility' : 'ICAR Mandate'}`}
              </h3>
              {editingCardId && (
                <button
                  type="button"
                  onClick={() => resetCardForm(activeSection)}
                  className="font-semibold text-stone-600 hover:text-stone-900"
                >
                  Cancel
                </button>
              )}
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block font-bold text-stone-700 mb-1">Badge / Label</label>
                <input
                  type="text"
                  maxLength={60}
                  value={cardForm.badge}
                  onChange={(e) => setCardForm({ ...cardForm, badge: e.target.value })}
                  className="w-full px-3 py-2 border border-stone-300 rounded-lg"
                />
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
                {aboutTab === 'facilities' ? 'Unit Status / Tag (Optional)' : 'Highlight Value (Optional)'}
              </label>
              <input
                type="text"
                maxLength={60}
                placeholder={aboutTab === 'facilities' ? 'e.g. Operational / 12 Ha Farm' : 'e.g. Core Mandate'}
                value={cardForm.value}
                onChange={(e) => setCardForm({ ...cardForm, value: e.target.value })}
                className="w-full px-3 py-2 border border-stone-300 rounded-lg"
              />
            </div>

            <div>
              <label className="block font-bold text-stone-700 mb-1">Description (5–800 chars) *</label>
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
              disabled={busyId === 'save-card'}
              className="w-full py-2.5 rounded-lg bg-[#255234] hover:bg-[#1b3c25] text-white font-bold flex items-center justify-center gap-2"
            >
              {editingCardId ? <Save className="w-4 h-4 text-[#e6b355]" /> : <Plus className="w-4 h-4 text-[#e6b355]" />}
              <span>{editingCardId ? 'Update Item' : 'Add to About Page'}</span>
            </button>
          </form>

          <div className="lg:col-span-7 bg-white border border-stone-200 rounded-xl p-5 space-y-3 shadow-xs">
            <h3 className="text-sm font-bold text-stone-900 border-b border-stone-200 pb-3">
              {aboutTab === 'facilities' ? 'Campus Facilities & Units' : 'ICAR Strategic Mandates'} ({filteredCards.length})
            </h3>
            {filteredCards.map((c) => (
              <div
                key={c.id}
                className="border border-stone-200 rounded-lg p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div className="space-y-0.5 min-w-0">
                  <div className="text-[11px] font-bold text-[#8c5d22] uppercase">
                    #{c.sortOrder} · {c.badge} {c.value ? `· ${c.value}` : ''}
                  </div>
                  <h4 className="text-sm font-bold text-stone-900">{c.title}</h4>
                  <p className="text-stone-600 line-clamp-2">{c.description}</p>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => startEditCard(c)}
                    className="px-2.5 py-1.5 rounded border border-stone-300 hover:bg-stone-100 font-semibold flex items-center gap-1"
                  >
                    <Edit3 className="w-3.5 h-3.5" />
                    <span>Edit</span>
                  </button>
                  {confirmDeleteId === c.id ? (
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => void handleDeleteCard(c.id)}
                        disabled={busyId === `del-${c.id}`}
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
                      className="px-2.5 py-1.5 rounded border border-red-200 text-red-700 hover:bg-red-50 font-semibold flex items-center gap-1"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>Delete</span>
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Thrust Areas */}
      {aboutTab === 'thrusts' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start text-xs">
          <form
            onSubmit={handleSaveThrust}
            className="lg:col-span-5 bg-white border border-stone-200 rounded-xl p-5 space-y-3.5 shadow-xs"
          >
            <div className="flex items-center justify-between border-b border-stone-200 pb-3">
              <h3 className="text-sm font-bold text-stone-900">
                {editingThrustId ? 'Edit Thrust Area' : 'Add Thrust Area'}
              </h3>
              {editingThrustId && (
                <button
                  type="button"
                  onClick={resetThrustForm}
                  className="font-semibold text-stone-600 hover:text-stone-900"
                >
                  Cancel
                </button>
              )}
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block font-bold text-stone-700 mb-1">Badge *</label>
                <input
                  type="text"
                  required
                  minLength={1}
                  maxLength={80}
                  value={thrustForm.badge}
                  onChange={(e) => setThrustForm({ ...thrustForm, badge: e.target.value })}
                  className="w-full px-3 py-2 border border-stone-300 rounded-lg"
                />
              </div>
              <div>
                <label className="block font-bold text-stone-700 mb-1">Order *</label>
                <input
                  type="number"
                  min={0}
                  max={100}
                  required
                  value={thrustForm.sortOrder}
                  onChange={(e) => setThrustForm({ ...thrustForm, sortOrder: Number(e.target.value) })}
                  className="w-full px-3 py-2 border border-stone-300 rounded-lg"
                />
              </div>
            </div>

            <div>
              <label className="block font-bold text-stone-700 mb-1">Thrust Area Title *</label>
              <input
                type="text"
                required
                minLength={2}
                maxLength={160}
                value={thrustForm.title}
                onChange={(e) => setThrustForm({ ...thrustForm, title: e.target.value })}
                className="w-full px-3 py-2 border border-stone-300 rounded-lg"
              />
            </div>

            <div>
              <label className="block font-bold text-stone-700 mb-1">Subtitle / Focus *</label>
              <input
                type="text"
                required
                minLength={2}
                maxLength={180}
                value={thrustForm.subtitle}
                onChange={(e) => setThrustForm({ ...thrustForm, subtitle: e.target.value })}
                className="w-full px-3 py-2 border border-stone-300 rounded-lg"
              />
            </div>

            <AdminPhotoInput
              label="Thrust Area Photo (Optional)"
              value={thrustForm.image}
              onChange={(url) => setThrustForm({ ...thrustForm, image: url })}
              presets={photoPresets}
              onError={onError}
              onUploaded={(name) => onSuccess(`Photo "${name}" attached. Save Thrust Area to publish.`)}
            />

            <div>
              <label className="block font-bold text-stone-700 mb-1">Overview Description (5–1000 chars) *</label>
              <textarea
                rows={3}
                required
                minLength={5}
                maxLength={1000}
                value={thrustForm.description}
                onChange={(e) => setThrustForm({ ...thrustForm, description: e.target.value })}
                className="w-full px-3 py-2 border border-stone-300 rounded-lg"
              />
            </div>

            <div>
              <label className="block font-bold text-stone-700 mb-1">Key Bullet Points (One per line, max 15) *</label>
              <textarea
                rows={4}
                required
                placeholder="Enter one action point per line..."
                value={thrustForm.pointsText}
                onChange={(e) => setThrustForm({ ...thrustForm, pointsText: e.target.value })}
                className="w-full px-3 py-2 border border-stone-300 rounded-lg"
              />
            </div>

            <div>
              <label className="block font-bold text-stone-700 mb-1">Impact Highlight Stat *</label>
              <input
                type="text"
                required
                minLength={2}
                maxLength={300}
                placeholder="e.g. 280% higher net return compared to traditional beds"
                value={thrustForm.impactStat}
                onChange={(e) => setThrustForm({ ...thrustForm, impactStat: e.target.value })}
                className="w-full px-3 py-2 border border-stone-300 rounded-lg"
              />
            </div>

            <button
              type="submit"
              disabled={busyId === 'save-thrust'}
              className="w-full py-2.5 rounded-lg bg-[#255234] hover:bg-[#1b3c25] text-white font-bold flex items-center justify-center gap-2"
            >
              {editingThrustId ? <Save className="w-4 h-4 text-[#e6b355]" /> : <Plus className="w-4 h-4 text-[#e6b355]" />}
              <span>{editingThrustId ? 'Update Thrust Area' : 'Add Thrust Area'}</span>
            </button>
          </form>

          <div className="lg:col-span-7 bg-white border border-stone-200 rounded-xl p-5 space-y-3 shadow-xs">
            <h3 className="text-sm font-bold text-stone-900 border-b border-stone-200 pb-3">
              District Pulwama Thrust Areas ({thrustAreas.length})
            </h3>
            {thrustAreas.map((t) => (
              <div
                key={t.id}
                className="border border-stone-200 rounded-lg p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div className="flex items-center gap-3 min-w-0">
                  {t.image && (
                    <img
                      src={t.image}
                      alt={t.title}
                      referrerPolicy="no-referrer"
                      className="w-16 h-12 object-cover rounded border border-stone-200 shrink-0"
                    />
                  )}
                  <div className="min-w-0">
                    <div className="text-[11px] font-bold text-[#8c5d22] uppercase">
                      #{t.sortOrder} · {t.badge}
                    </div>
                    <h4 className="text-sm font-bold text-stone-900 truncate">{t.title}</h4>
                    <p className="text-stone-600 line-clamp-1">{t.impactStat}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => startEditThrust(t)}
                    className="px-2.5 py-1.5 rounded border border-stone-300 hover:bg-stone-100 font-semibold"
                  >
                    Edit
                  </button>
                  {confirmDeleteId === t.id ? (
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => void handleDeleteThrust(t.id)}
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

export const AdminLeadershipPageEditor: React.FC<ConfigBackedEditorProps> = ({
  configForm,
  onChangeConfig,
  onSaveConfig,
  savingConfig,
  onSuccess,
  onError,
  photoPresets = [],
}) => {
  const { leaders, saveLeader, deleteLeader } = useKvkCms();
  const [editingId, setEditingId] = useState<string | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [busy, setBusy] = useState<string | null>(null);

  const [form, setForm] = useState<Omit<LeaderItem, 'id'>>({
    name: '',
    role: '',
    subtitle: '',
    message: '',
    photo: '',
    initials: '',
    sortOrder: leaders.length + 1,
  });

  const resetForm = () => {
    setEditingId(null);
    setForm({
      name: '',
      role: '',
      subtitle: '',
      message: '',
      photo: '',
      initials: '',
      sortOrder: leaders.length + 1,
    });
  };

  const startEdit = (l: LeaderItem) => {
    setEditingId(l.id);
    setForm({
      name: l.name,
      role: l.role,
      subtitle: l.subtitle,
      message: l.message,
      photo: l.photo,
      initials: l.initials,
      sortOrder: l.sortOrder,
    });
  };

  const handleSaveLeader = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy('save');
    try {
      const derivedInitials =
        form.initials.trim() ||
        form.name
          .split(' ')
          .filter(Boolean)
          .slice(0, 2)
          .map((w) => w[0]?.toUpperCase() || '')
          .join('') ||
        'KV';

      await saveLeader({
        id: editingId ?? undefined,
        name: form.name.trim(),
        role: form.role.trim(),
        subtitle: form.subtitle.trim(),
        message: form.message.trim(),
        photo: form.photo.trim(),
        initials: derivedInitials.slice(0, 8),
        sortOrder: form.sortOrder,
      });
      onSuccess(editingId ? 'Leadership profile updated live.' : 'Leadership profile added.');
      resetForm();
    } catch (err) {
      onError(err, 'Could not save leadership profile.');
    } finally {
      setBusy(null);
    }
  };

  const handleDeleteLeader = async (id: string) => {
    setBusy(`del-${id}`);
    try {
      await deleteLeader(id);
      if (editingId === id) resetForm();
      setConfirmDeleteId(null);
      onSuccess('Leadership profile removed.');
    } catch (err) {
      onError(err, 'Could not delete leadership profile.');
    } finally {
      setBusy(null);
    }
  };

  return (
    <div className="space-y-6 text-xs">
      {/* Quick edit HoD block shown on Leadership & Home */}
      <form
        onSubmit={onSaveConfig}
        className="bg-white border border-stone-200 rounded-xl p-5 space-y-4 shadow-xs"
      >
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-stone-200 pb-3">
          <div>
            <h3 className="text-sm font-bold text-stone-900">
              Head / Programme Coordinator Highlight (Leadership &amp; Front Page)
            </h3>
            <p className="text-stone-500">
              Updates the HoD Name, Role, Video URL, Thumbnail Photo, and Welcome Message shown on both Leadership &amp; Home pages.
            </p>
          </div>
          <button
            type="submit"
            disabled={savingConfig}
            className="px-4 py-2 rounded-lg bg-[#255234] hover:bg-[#1b3c25] text-white font-bold flex items-center gap-1.5"
          >
            <Save className="w-4 h-4 text-[#e6b355]" />
            <span>{savingConfig ? 'Saving...' : 'Save HoD Details'}</span>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <div>
            <label className="block font-bold text-stone-700 mb-1">HoD Name *</label>
            <input
              type="text"
              required
              minLength={2}
              maxLength={120}
              value={configForm.headName}
              onChange={(e) => onChangeConfig({ ...configForm, headName: e.target.value })}
              className="w-full px-3 py-2 border border-stone-300 rounded-lg"
            />
          </div>
          <div>
            <label className="block font-bold text-stone-700 mb-1">HoD Designation *</label>
            <input
              type="text"
              required
              minLength={2}
              maxLength={150}
              value={configForm.headRole}
              onChange={(e) => onChangeConfig({ ...configForm, headRole: e.target.value })}
              className="w-full px-3 py-2 border border-stone-300 rounded-lg"
            />
          </div>
          <div className="md:col-span-2">
            <label className="block font-bold text-stone-700 mb-1">HoD Welcome Statement *</label>
            <textarea
              rows={2}
              required
              minLength={10}
              maxLength={2000}
              value={configForm.headMessage}
              onChange={(e) => onChangeConfig({ ...configForm, headMessage: e.target.value })}
              className="w-full px-3 py-2 border border-stone-300 rounded-lg"
            />
          </div>
        </div>
      </form>

      {/* Patron / University / Zone Leadership Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <form
          onSubmit={handleSaveLeader}
          className="lg:col-span-5 bg-white border border-stone-200 rounded-xl p-5 space-y-3.5 shadow-xs"
        >
          <div className="flex items-center justify-between border-b border-stone-200 pb-3">
            <h3 className="text-sm font-bold text-stone-900">
              {editingId ? 'Edit Leadership Dignitary' : 'Add Leadership Dignitary'}
            </h3>
            {editingId && (
              <button
                type="button"
                onClick={resetForm}
                className="font-semibold text-stone-600 hover:text-stone-900"
              >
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
                max={100}
                required
                value={form.sortOrder}
                onChange={(e) => setForm({ ...form, sortOrder: Number(e.target.value) })}
                className="w-full px-3 py-2 border border-stone-300 rounded-lg"
              />
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3">
            <div className="col-span-2">
              <label className="block font-bold text-stone-700 mb-1">Role / Office *</label>
              <input
                type="text"
                required
                minLength={2}
                maxLength={150}
                placeholder="e.g. Hon'ble Vice Chancellor"
                value={form.role}
                onChange={(e) => setForm({ ...form, role: e.target.value })}
                className="w-full px-3 py-2 border border-stone-300 rounded-lg"
              />
            </div>
            <div>
              <label className="block font-bold text-stone-700 mb-1">Initials *</label>
              <input
                type="text"
                required
                minLength={1}
                maxLength={8}
                placeholder="e.g. VC"
                value={form.initials}
                onChange={(e) => setForm({ ...form, initials: e.target.value })}
                className="w-full px-3 py-2 border border-stone-300 rounded-lg"
              />
            </div>
          </div>

          <div>
            <label className="block font-bold text-stone-700 mb-1">Institution / Subtitle *</label>
            <input
              type="text"
              required
              minLength={2}
              maxLength={200}
              placeholder="e.g. SKUAST-Kashmir, Shalimar"
              value={form.subtitle}
              onChange={(e) => setForm({ ...form, subtitle: e.target.value })}
              className="w-full px-3 py-2 border border-stone-300 rounded-lg"
            />
          </div>

          <AdminPhotoInput
            label="Official Portrait Photo (Optional)"
            value={form.photo}
            onChange={(url) => setForm({ ...form, photo: url })}
            presets={photoPresets}
            previewClassName="aspect-square max-w-[160px]"
            onError={onError}
            onUploaded={(name) => onSuccess(`Portrait "${name}" attached. Save Dignitary to publish.`)}
          />

          <div>
            <label className="block font-bold text-stone-700 mb-1">Message / Quote (5–1000 chars) *</label>
            <textarea
              rows={3}
              required
              minLength={5}
              maxLength={1000}
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              className="w-full px-3 py-2 border border-stone-300 rounded-lg"
            />
          </div>

          <button
            type="submit"
            disabled={busy === 'save'}
            className="w-full py-2.5 rounded-lg bg-[#255234] hover:bg-[#1b3c25] text-white font-bold flex items-center justify-center gap-2"
          >
            {editingId ? <Save className="w-4 h-4 text-[#e6b355]" /> : <Plus className="w-4 h-4 text-[#e6b355]" />}
            <span>{editingId ? 'Update Leadership Card' : 'Add Leadership Card'}</span>
          </button>
        </form>

        <div className="lg:col-span-7 bg-white border border-stone-200 rounded-xl p-5 space-y-3 shadow-xs">
          <h3 className="text-sm font-bold text-stone-900 border-b border-stone-200 pb-3">
            Leadership &amp; Administrative Hierarchy ({leaders.length})
          </h3>
          {leaders.map((l) => (
            <div
              key={l.id}
              className="border border-stone-200 rounded-lg p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
            >
              <div className="flex items-center gap-3 min-w-0">
                {l.photo ? (
                  <img
                    src={l.photo}
                    alt={l.name}
                    referrerPolicy="no-referrer"
                    className="w-12 h-12 rounded-full object-cover border border-stone-200 shrink-0"
                  />
                ) : (
                  <div className="w-12 h-12 rounded-full bg-[#255234] text-[#e6b355] font-bold flex items-center justify-center shrink-0">
                    {l.initials}
                  </div>
                )}
                <div className="min-w-0">
                  <div className="text-[11px] font-bold text-[#8c5d22] uppercase">
                    #{l.sortOrder} · {l.role}
                  </div>
                  <h4 className="text-sm font-bold text-stone-900 truncate">{l.name}</h4>
                  <p className="text-stone-600 line-clamp-1">{l.subtitle}</p>
                </div>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => startEdit(l)}
                  className="px-2.5 py-1.5 rounded border border-stone-300 hover:bg-stone-100 font-semibold"
                >
                  Edit
                </button>
                {confirmDeleteId === l.id ? (
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => void handleDeleteLeader(l.id)}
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
                    onClick={() => setConfirmDeleteId(l.id)}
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
    </div>
  );
};
