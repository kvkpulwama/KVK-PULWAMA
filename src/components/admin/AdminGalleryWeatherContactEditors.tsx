import React, { useState, useEffect } from 'react';
import { Save, Plus, Image as ImageIcon, CloudSun, MapPin } from 'lucide-react';
import {
  useKvkCms,
  SiteConfigData,
  GalleryCmsItem,
  WeatherBulletinData,
  WeatherCropItem,
} from '../../context/KvkCmsContext';
import { GalleryImage } from '../../types/kvk';
import { AdminPhotoInput, EditorFeedbackProps } from './adminPhotoUtils';

export const AdminGalleryPageEditor: React.FC<EditorFeedbackProps> = ({
  onSuccess,
  onError,
  photoPresets = [],
}) => {
  const { galleryItems, saveGalleryItem, deleteGalleryItem } = useKvkCms();
  const [editingId, setEditingId] = useState<string | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const [form, setForm] = useState<Omit<GalleryCmsItem, 'id'>>({
    title: '',
    category: 'Events',
    url: '',
    date: new Date().toLocaleDateString('en-IN', { month: 'long', year: 'numeric' }),
    description: '',
    sortOrder: galleryItems.length + 1,
  });

  const resetForm = () => {
    setEditingId(null);
    setForm({
      title: '',
      category: 'Events',
      url: '',
      date: new Date().toLocaleDateString('en-IN', { month: 'long', year: 'numeric' }),
      description: '',
      sortOrder: galleryItems.length + 1,
    });
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    try {
      await saveGalleryItem({
        id: editingId ?? undefined,
        ...form,
      });
      onSuccess(editingId ? 'Gallery photo updated live.' : 'New photo published to Gallery.');
      resetForm();
    } catch (err) {
      onError(err, 'Could not save gallery photo. Make sure an image is attached.');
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
            <ImageIcon className="w-4 h-4 text-[#255234]" />
            <h3 className="text-sm font-bold text-stone-900">
              {editingId ? 'Edit Gallery Photo' : 'Add Photo to Gallery'}
            </h3>
          </div>
          {editingId && (
            <button type="button" onClick={resetForm} className="font-semibold text-stone-600">
              Cancel
            </button>
          )}
        </div>

        <div>
          <label className="block font-bold text-stone-700 mb-1">Photo Caption / Title *</label>
          <input
            type="text"
            required
            minLength={2}
            maxLength={180}
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            className="w-full px-3 py-2 border border-stone-300 rounded-lg"
          />
        </div>

        <div className="grid grid-cols-3 gap-2">
          <div>
            <label className="block font-bold text-stone-700 mb-1">Category *</label>
            <select
              value={form.category}
              onChange={(e) =>
                setForm({ ...form, category: e.target.value as GalleryImage['category'] })
              }
              className="w-full px-2.5 py-2 border border-stone-300 rounded-lg bg-white"
            >
              <option value="Events">Events</option>
              <option value="Kisan Mela">Kisan Mela</option>
              <option value="Trainings">Trainings</option>
              <option value="Apple Orchards">Apple Orchards</option>
              <option value="Labs & Farm">Labs &amp; Farm</option>
              <option value="Saffron">Saffron</option>
            </select>
          </div>
          <div>
            <label className="block font-bold text-stone-700 mb-1">Date / Month *</label>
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
              max={500}
              required
              value={form.sortOrder}
              onChange={(e) => setForm({ ...form, sortOrder: Number(e.target.value) })}
              className="w-full px-2.5 py-2 border border-stone-300 rounded-lg"
            />
          </div>
        </div>

        <AdminPhotoInput
          label="Upload Gallery Photograph *"
          value={form.url}
          required
          onChange={(url) => setForm({ ...form, url })}
          presets={photoPresets}
          onError={onError}
          onUploaded={(name) => onSuccess(`Photo "${name}" ready to publish.`)}
        />

        <div>
          <label className="block font-bold text-stone-700 mb-1">Photo Description (Optional)</label>
          <textarea
            rows={2}
            maxLength={500}
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            className="w-full px-3 py-2 border border-stone-300 rounded-lg"
          />
        </div>

        <button
          type="submit"
          disabled={busy}
          className="w-full py-2.5 rounded-lg bg-[#255234] hover:bg-[#1b3c25] text-white font-bold flex items-center justify-center gap-2"
        >
          {editingId ? <Save className="w-4 h-4 text-[#e6b355]" /> : <Plus className="w-4 h-4 text-[#e6b355]" />}
          <span>{editingId ? 'Update Gallery Photo' : 'Publish to Gallery'}</span>
        </button>
      </form>

      <div className="lg:col-span-7 bg-white border border-stone-200 rounded-xl p-5 space-y-3 shadow-xs">
        <h3 className="text-sm font-bold text-stone-900 border-b border-stone-200 pb-3">
          Photo Gallery Items ({galleryItems.length})
        </h3>
        {galleryItems.map((g) => (
          <div
            key={g.id}
            className="border border-stone-200 rounded-lg p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
          >
            <div className="flex items-center gap-3 min-w-0">
              {g.url && (
                <img
                  src={g.url}
                  alt={g.title}
                  referrerPolicy="no-referrer"
                  className="w-16 h-12 rounded object-cover border border-stone-200 shrink-0"
                />
              )}
              <div className="min-w-0">
                <div className="text-[11px] font-bold text-[#8c5d22] uppercase">
                  #{g.sortOrder} · {g.category} · {g.date}
                </div>
                <h4 className="text-sm font-bold text-stone-900 truncate">{g.title}</h4>
                <p className="text-stone-600 line-clamp-1">{g.description || 'No description'}</p>
              </div>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => {
                  setEditingId(g.id);
                  setForm({
                    title: g.title,
                    category: g.category,
                    url: g.url,
                    date: g.date,
                    description: g.description,
                    sortOrder: g.sortOrder,
                  });
                }}
                className="px-2.5 py-1.5 rounded border border-stone-300 hover:bg-stone-100 font-semibold"
              >
                Edit
              </button>
              {confirmDeleteId === g.id ? (
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={async () => {
                      await deleteGalleryItem(g.id);
                      setConfirmDeleteId(null);
                      onSuccess('Gallery photo deleted.');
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
                  onClick={() => setConfirmDeleteId(g.id)}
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

export const AdminWeatherPageEditor: React.FC<EditorFeedbackProps> = ({
  onSuccess,
  onError,
}) => {
  const { weatherBulletin, saveWeatherBulletin, weatherCrops, saveWeatherCrop, deleteWeatherCrop } =
    useKvkCms();

  const [bulletinForm, setBulletinForm] = useState<WeatherBulletinData>(weatherBulletin);
  useEffect(() => {
    setBulletinForm(weatherBulletin);
  }, [weatherBulletin]);

  const [editingCropId, setEditingCropId] = useState<string | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [busy, setBusy] = useState<string | null>(null);

  const [cropForm, setCropForm] = useState<Omit<WeatherCropItem, 'id'>>({
    crop: '',
    stage: '',
    advisory: '',
    preventiveMeasure: '',
    sortOrder: weatherCrops.length + 1,
  });

  const resetCropForm = () => {
    setEditingCropId(null);
    setCropForm({
      crop: '',
      stage: '',
      advisory: '',
      preventiveMeasure: '',
      sortOrder: weatherCrops.length + 1,
    });
  };

  const handleSaveBulletin = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy('bulletin');
    try {
      await saveWeatherBulletin(bulletinForm);
      onSuccess('Weather bulletin & forecast metrics updated live.');
    } catch (err) {
      onError(err, 'Could not save weather bulletin.');
    } finally {
      setBusy(null);
    }
  };

  const handleSaveCrop = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy('crop');
    try {
      await saveWeatherCrop({ id: editingCropId ?? undefined, ...cropForm });
      onSuccess(editingCropId ? 'Crop advisory updated live.' : 'New crop advisory added.');
      resetCropForm();
    } catch (err) {
      onError(err, 'Could not save crop advisory.');
    } finally {
      setBusy(null);
    }
  };

  return (
    <div className="space-y-6 text-xs">
      {/* Bulletin Header & Forecast Metrics */}
      <form
        onSubmit={handleSaveBulletin}
        className="bg-white border border-stone-200 rounded-xl p-5 sm:p-6 space-y-4 shadow-xs"
      >
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-stone-200 pb-3">
          <div className="flex items-center gap-2">
            <CloudSun className="w-4 h-4 text-[#255234]" />
            <div>
              <h3 className="text-sm font-bold text-stone-900">
                DAMU Agromet Weather Bulletin &amp; Forecast Metrics
              </h3>
              <p className="text-stone-500">Updates the live District Agromet Forecast banner and weather parameters.</p>
            </div>
          </div>
          <button
            type="submit"
            disabled={busy === 'bulletin'}
            className="px-4 py-2 rounded-lg bg-[#255234] hover:bg-[#1b3c25] text-white font-bold flex items-center gap-1.5"
          >
            <Save className="w-4 h-4 text-[#e6b355]" />
            <span>{busy === 'bulletin' ? 'Saving...' : 'Update Weather Bulletin'}</span>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
          <div>
            <label className="block font-bold text-stone-700 mb-1">Bulletin No *</label>
            <input
              type="text"
              required
              minLength={2}
              maxLength={80}
              value={bulletinForm.bulletinNo}
              onChange={(e) => setBulletinForm({ ...bulletinForm, bulletinNo: e.target.value })}
              className="w-full px-3 py-2 border border-stone-300 rounded-lg"
            />
          </div>
          <div className="md:col-span-2">
            <label className="block font-bold text-stone-700 mb-1">Bulletin Heading *</label>
            <input
              type="text"
              required
              minLength={3}
              maxLength={180}
              value={bulletinForm.title}
              onChange={(e) => setBulletinForm({ ...bulletinForm, title: e.target.value })}
              className="w-full px-3 py-2 border border-stone-300 rounded-lg"
            />
          </div>
          <div>
            <label className="block font-bold text-stone-700 mb-1">Issue Date *</label>
            <input
              type="text"
              required
              minLength={2}
              maxLength={60}
              value={bulletinForm.issueDate}
              onChange={(e) => setBulletinForm({ ...bulletinForm, issueDate: e.target.value })}
              className="w-full px-3 py-2 border border-stone-300 rounded-lg"
            />
          </div>

          <div>
            <label className="block font-bold text-stone-700 mb-1">Valid Until *</label>
            <input
              type="text"
              required
              minLength={2}
              maxLength={60}
              value={bulletinForm.validUntil}
              onChange={(e) => setBulletinForm({ ...bulletinForm, validUntil: e.target.value })}
              className="w-full px-3 py-2 border border-stone-300 rounded-lg"
            />
          </div>
          <div>
            <label className="block font-bold text-stone-700 mb-1">Temperature Range *</label>
            <input
              type="text"
              required
              maxLength={60}
              value={bulletinForm.tempRange}
              onChange={(e) => setBulletinForm({ ...bulletinForm, tempRange: e.target.value })}
              className="w-full px-3 py-2 border border-stone-300 rounded-lg"
            />
          </div>
          <div>
            <label className="block font-bold text-stone-700 mb-1">Relative Humidity *</label>
            <input
              type="text"
              required
              maxLength={60}
              value={bulletinForm.humidity}
              onChange={(e) => setBulletinForm({ ...bulletinForm, humidity: e.target.value })}
              className="w-full px-3 py-2 border border-stone-300 rounded-lg"
            />
          </div>
          <div>
            <label className="block font-bold text-stone-700 mb-1">Rainfall Probability *</label>
            <input
              type="text"
              required
              maxLength={60}
              value={bulletinForm.rainfallChance}
              onChange={(e) => setBulletinForm({ ...bulletinForm, rainfallChance: e.target.value })}
              className="w-full px-3 py-2 border border-stone-300 rounded-lg"
            />
          </div>

          <div>
            <label className="block font-bold text-stone-700 mb-1">Wind Velocity *</label>
            <input
              type="text"
              required
              maxLength={60}
              value={bulletinForm.windVelocity}
              onChange={(e) => setBulletinForm({ ...bulletinForm, windVelocity: e.target.value })}
              className="w-full px-3 py-2 border border-stone-300 rounded-lg"
            />
          </div>
          <div>
            <label className="block font-bold text-stone-700 mb-1">Temp Sub-note</label>
            <input
              type="text"
              maxLength={60}
              value={bulletinForm.tempNote}
              onChange={(e) => setBulletinForm({ ...bulletinForm, tempNote: e.target.value })}
              className="w-full px-3 py-2 border border-stone-300 rounded-lg"
            />
          </div>
          <div>
            <label className="block font-bold text-stone-700 mb-1">Rainfall Sub-note</label>
            <input
              type="text"
              maxLength={60}
              value={bulletinForm.rainfallNote}
              onChange={(e) => setBulletinForm({ ...bulletinForm, rainfallNote: e.target.value })}
              className="w-full px-3 py-2 border border-stone-300 rounded-lg"
            />
          </div>
          <div>
            <label className="block font-bold text-stone-700 mb-1">Wind Sub-note</label>
            <input
              type="text"
              maxLength={60}
              value={bulletinForm.windNote}
              onChange={(e) => setBulletinForm({ ...bulletinForm, windNote: e.target.value })}
              className="w-full px-3 py-2 border border-stone-300 rounded-lg"
            />
          </div>
        </div>

        <div>
          <label className="block font-bold text-stone-700 mb-1">General Weather Synopsis *</label>
          <textarea
            rows={2}
            required
            minLength={5}
            maxLength={1500}
            value={bulletinForm.summary}
            onChange={(e) => setBulletinForm({ ...bulletinForm, summary: e.target.value })}
            className="w-full px-3 py-2 border border-stone-300 rounded-lg"
          />
        </div>
      </form>

      {/* Crop-wise Advisories */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <form
          onSubmit={handleSaveCrop}
          className="lg:col-span-5 bg-white border border-stone-200 rounded-xl p-5 space-y-3 shadow-xs"
        >
          <div className="flex items-center justify-between border-b border-stone-200 pb-3">
            <h3 className="text-sm font-bold text-stone-900">
              {editingCropId ? 'Edit Crop Weather Advisory' : 'Add Crop Weather Advisory'}
            </h3>
            {editingCropId && (
              <button type="button" onClick={resetCropForm} className="font-semibold text-stone-600">
                Cancel
              </button>
            )}
          </div>

          <div className="grid grid-cols-3 gap-3">
            <div className="col-span-2">
              <label className="block font-bold text-stone-700 mb-1">Crop / Enterprise *</label>
              <input
                type="text"
                required
                minLength={2}
                maxLength={120}
                value={cropForm.crop}
                onChange={(e) => setCropForm({ ...cropForm, crop: e.target.value })}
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
                value={cropForm.sortOrder}
                onChange={(e) => setCropForm({ ...cropForm, sortOrder: Number(e.target.value) })}
                className="w-full px-3 py-2 border border-stone-300 rounded-lg"
              />
            </div>
          </div>

          <div>
            <label className="block font-bold text-stone-700 mb-1">Current Crop Stage *</label>
            <input
              type="text"
              required
              minLength={2}
              maxLength={140}
              value={cropForm.stage}
              onChange={(e) => setCropForm({ ...cropForm, stage: e.target.value })}
              className="w-full px-3 py-2 border border-stone-300 rounded-lg"
            />
          </div>

          <div>
            <label className="block font-bold text-stone-700 mb-1">Advisory Recommendation *</label>
            <textarea
              rows={3}
              required
              minLength={5}
              maxLength={1500}
              value={cropForm.advisory}
              onChange={(e) => setCropForm({ ...cropForm, advisory: e.target.value })}
              className="w-full px-3 py-2 border border-stone-300 rounded-lg"
            />
          </div>

          <div>
            <label className="block font-bold text-stone-700 mb-1">Preventive Plant Protection Measure *</label>
            <textarea
              rows={2}
              required
              minLength={5}
              maxLength={800}
              value={cropForm.preventiveMeasure}
              onChange={(e) => setCropForm({ ...cropForm, preventiveMeasure: e.target.value })}
              className="w-full px-3 py-2 border border-stone-300 rounded-lg"
            />
          </div>

          <button
            type="submit"
            disabled={busy === 'crop'}
            className="w-full py-2.5 rounded-lg bg-[#255234] hover:bg-[#1b3c25] text-white font-bold flex items-center justify-center gap-2"
          >
            {editingCropId ? <Save className="w-4 h-4 text-[#e6b355]" /> : <Plus className="w-4 h-4 text-[#e6b355]" />}
            <span>{editingCropId ? 'Update Crop Advisory' : 'Add Crop Advisory'}</span>
          </button>
        </form>

        <div className="lg:col-span-7 bg-white border border-stone-200 rounded-xl p-5 space-y-3 shadow-xs">
          <h3 className="text-sm font-bold text-stone-900 border-b border-stone-200 pb-3">
            Crop-Wise Weather Advisories ({weatherCrops.length})
          </h3>
          {weatherCrops.map((w) => (
            <div
              key={w.id}
              className="border border-stone-200 rounded-lg p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
            >
              <div className="min-w-0 space-y-0.5">
                <div className="text-[11px] font-bold text-[#8c5d22] uppercase">
                  #{w.sortOrder} · {w.stage}
                </div>
                <h4 className="text-sm font-bold text-stone-900">{w.crop}</h4>
                <p className="text-stone-600 line-clamp-2">{w.advisory}</p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => {
                    setEditingCropId(w.id);
                    setCropForm({
                      crop: w.crop,
                      stage: w.stage,
                      advisory: w.advisory,
                      preventiveMeasure: w.preventiveMeasure,
                      sortOrder: w.sortOrder,
                    });
                  }}
                  className="px-2.5 py-1.5 rounded border border-stone-300 hover:bg-stone-100 font-semibold"
                >
                  Edit
                </button>
                {confirmDeleteId === w.id ? (
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={async () => {
                        await deleteWeatherCrop(w.id);
                        setConfirmDeleteId(null);
                        onSuccess('Crop advisory deleted.');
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
                    onClick={() => setConfirmDeleteId(w.id)}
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

interface ContactEditorProps {
  configForm: SiteConfigData;
  onChangeConfig: (next: SiteConfigData) => void;
  onSaveConfig: (e: React.FormEvent) => Promise<void>;
  savingConfig: boolean;
}

export const AdminContactPageEditor: React.FC<ContactEditorProps> = ({
  configForm,
  onChangeConfig,
  onSaveConfig,
  savingConfig,
}) => {
  return (
    <form
      onSubmit={onSaveConfig}
      className="bg-white border border-stone-200 rounded-xl p-5 sm:p-6 space-y-5 shadow-xs text-xs"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-stone-200 pb-3">
        <div className="flex items-center gap-2">
          <MapPin className="w-4 h-4 text-[#255234]" />
          <div>
            <h3 className="text-base font-bold text-stone-900">
              Contact Page, Helplines &amp; Directions Settings
            </h3>
            <p className="text-stone-500">
              Changes reflect immediately across the Contact Us page, Header bar, Footer, and Kisan Helpline links.
            </p>
          </div>
        </div>
        <button
          type="submit"
          disabled={savingConfig}
          className="px-4 py-2 rounded-lg bg-[#255234] hover:bg-[#1b3c25] text-white font-bold flex items-center gap-1.5"
        >
          <Save className="w-4 h-4 text-[#e6b355]" />
          <span>{savingConfig ? 'Saving...' : 'Save Contact Details'}</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="md:col-span-2">
          <label className="block font-bold text-stone-700 mb-1">Full Campus Address *</label>
          <input
            type="text"
            required
            minLength={5}
            maxLength={300}
            value={configForm.address}
            onChange={(e) => onChangeConfig({ ...configForm, address: e.target.value })}
            className="w-full px-3 py-2 border border-stone-300 rounded-lg"
          />
        </div>

        <div>
          <label className="block font-bold text-stone-700 mb-1">Office Landline *</label>
          <input
            type="text"
            required
            minLength={5}
            maxLength={40}
            value={configForm.phone}
            onChange={(e) => onChangeConfig({ ...configForm, phone: e.target.value })}
            className="w-full px-3 py-2 border border-stone-300 rounded-lg"
          />
        </div>

        <div>
          <label className="block font-bold text-stone-700 mb-1">Mobile / Helpline *</label>
          <input
            type="text"
            required
            minLength={5}
            maxLength={40}
            value={configForm.mobile}
            onChange={(e) => onChangeConfig({ ...configForm, mobile: e.target.value })}
            className="w-full px-3 py-2 border border-stone-300 rounded-lg"
          />
        </div>

        <div>
          <label className="block font-bold text-stone-700 mb-1">Kisan Call Centre / Toll-Free</label>
          <input
            type="text"
            maxLength={80}
            value={configForm.tollFree}
            onChange={(e) => onChangeConfig({ ...configForm, tollFree: e.target.value })}
            className="w-full px-3 py-2 border border-stone-300 rounded-lg"
          />
        </div>

        <div>
          <label className="block font-bold text-stone-700 mb-1">Official Primary Email *</label>
          <input
            type="email"
            required
            minLength={5}
            maxLength={120}
            value={configForm.email}
            onChange={(e) => onChangeConfig({ ...configForm, email: e.target.value })}
            className="w-full px-3 py-2 border border-stone-300 rounded-lg"
          />
        </div>

        <div>
          <label className="block font-bold text-stone-700 mb-1">Alternate Office Email</label>
          <input
            type="text"
            maxLength={120}
            value={configForm.altEmail}
            onChange={(e) => onChangeConfig({ ...configForm, altEmail: e.target.value })}
            className="w-full px-3 py-2 border border-stone-300 rounded-lg"
          />
        </div>

        <div>
          <label className="block font-bold text-stone-700 mb-1">Office Working Hours *</label>
          <input
            type="text"
            required
            minLength={5}
            maxLength={160}
            value={configForm.hours}
            onChange={(e) => onChangeConfig({ ...configForm, hours: e.target.value })}
            className="w-full px-3 py-2 border border-stone-300 rounded-lg"
          />
        </div>

        <div>
          <label className="block font-bold text-stone-700 mb-1">Soil Sample Drop-Off Hours</label>
          <input
            type="text"
            maxLength={160}
            value={configForm.soilSampleHours}
            onChange={(e) => onChangeConfig({ ...configForm, soilSampleHours: e.target.value })}
            className="w-full px-3 py-2 border border-stone-300 rounded-lg"
          />
        </div>

        <div>
          <label className="block font-bold text-stone-700 mb-1">Campus Location Landmark Note</label>
          <input
            type="text"
            maxLength={300}
            value={configForm.campusLocationNote}
            onChange={(e) => onChangeConfig({ ...configForm, campusLocationNote: e.target.value })}
            className="w-full px-3 py-2 border border-stone-300 rounded-lg"
          />
        </div>

        <div>
          <label className="block font-bold text-stone-700 mb-1">Route / Highway Directions Note</label>
          <input
            type="text"
            maxLength={300}
            value={configForm.routeNote}
            onChange={(e) => onChangeConfig({ ...configForm, routeNote: e.target.value })}
            className="w-full px-3 py-2 border border-stone-300 rounded-lg"
          />
        </div>

        <div className="md:col-span-2">
          <label className="block font-bold text-stone-700 mb-1">Google Maps Link</label>
          <input
            type="url"
            maxLength={300}
            placeholder="https://maps.google.com/?q=..."
            value={configForm.mapsUrl}
            onChange={(e) => onChangeConfig({ ...configForm, mapsUrl: e.target.value })}
            className="w-full px-3 py-2 border border-stone-300 rounded-lg"
          />
        </div>
      </div>
    </form>
  );
};
