import React, { useState, useEffect, useCallback } from 'react';
import {
  Inbox,
  RefreshCw,
  Mail,
  Phone,
  MapPin,
  Clock,
  Save,
  Trash2,
  AlertTriangle,
} from 'lucide-react';
import {
  collection,
  doc,
  getDocs,
  updateDoc,
  deleteDoc,
  query,
  orderBy,
  limit,
  serverTimestamp,
  Timestamp,
} from 'firebase/firestore';
import { db, handleFirestoreError, OperationType, isQuotaExceededError } from '../../firebase';
import { EditorFeedbackProps } from './adminPhotoUtils';

type InquiryStatus = 'New' | 'In Progress' | 'Resolved';

interface InquiryRecord {
  id: string;
  name: string;
  phone: string;
  email: string;
  tehsil: string;
  subject: string;
  message: string;
  status: InquiryStatus;
  adminNote: string;
  createdAtLabel: string;
}

const STATUS_BADGE_CLASSES: Record<InquiryStatus, string> = {
  New: 'bg-amber-100 text-amber-900 border-amber-300',
  'In Progress': 'bg-sky-100 text-sky-900 border-sky-300',
  Resolved: 'bg-emerald-100 text-emerald-900 border-emerald-300',
};

export const AdminInquiriesManager: React.FC<EditorFeedbackProps> = ({ onSuccess, onError }) => {
  const [inquiries, setInquiries] = useState<InquiryRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [filterStatus, setFilterStatus] = useState<'All' | InquiryStatus>('All');
  const [drafts, setDrafts] = useState<Record<string, { status: InquiryStatus; adminNote: string }>>({});
  const [busyId, setBusyId] = useState<string | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  const loadInquiries = useCallback(async () => {
    setLoading(true);
    setLoadError(null);
    try {
      const snap = await getDocs(
        query(collection(db, 'inquiries'), orderBy('createdAt', 'desc'), limit(50))
      );
      const list: InquiryRecord[] = snap.docs.map((d) => {
        const data = d.data();
        const status: InquiryStatus =
          data.status === 'In Progress' || data.status === 'Resolved' ? data.status : 'New';
        const createdAtLabel =
          data.createdAt instanceof Timestamp
            ? data.createdAt.toDate().toLocaleString('en-IN', {
                day: '2-digit',
                month: 'short',
                year: 'numeric',
                hour: '2-digit',
                minute: '2-digit',
              })
            : 'Just now';
        return {
          id: d.id,
          name: typeof data.name === 'string' ? data.name : '',
          phone: typeof data.phone === 'string' ? data.phone : '',
          email: typeof data.email === 'string' ? data.email : '',
          tehsil: typeof data.tehsil === 'string' ? data.tehsil : '',
          subject: typeof data.subject === 'string' ? data.subject : '',
          message: typeof data.message === 'string' ? data.message : '',
          status,
          adminNote: typeof data.adminNote === 'string' ? data.adminNote : '',
          createdAtLabel,
        };
      });
      setInquiries(list);
      const nextDrafts: Record<string, { status: InquiryStatus; adminNote: string }> = {};
      list.forEach((item) => {
        nextDrafts[item.id] = { status: item.status, adminNote: item.adminNote };
      });
      setDrafts(nextDrafts);
    } catch (err) {
      if (isQuotaExceededError(err)) {
        setLoadError(
          'Daily free-tier Firestore read quota is currently exceeded. Try refreshing again after reset (12:00 AM Pacific Time / ~1:30 PM IST) or after upgrading the database.'
        );
      } else {
        try {
          handleFirestoreError(err, OperationType.LIST, 'inquiries');
        } catch (wrapped) {
          setLoadError(
            wrapped instanceof Error ? 'Could not load inquiries. Please verify admin permissions.' : 'Could not load inquiries.'
          );
        }
      }
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadInquiries();
  }, [loadInquiries]);

  const handleSaveUpdate = async (item: InquiryRecord) => {
    const draft = drafts[item.id];
    if (!draft) return;
    setBusyId(item.id);
    try {
      const cleanNote = draft.adminNote.trim().slice(0, 1000);
      await updateDoc(doc(db, 'inquiries', item.id), {
        status: draft.status,
        adminNote: cleanNote,
        updatedAt: serverTimestamp(),
      });
      setInquiries((prev) =>
        prev.map((row) =>
          row.id === item.id ? { ...row, status: draft.status, adminNote: cleanNote } : row
        )
      );
      setDrafts((prev) => ({
        ...prev,
        [item.id]: { status: draft.status, adminNote: cleanNote },
      }));
      onSuccess(`Inquiry from ${item.name} marked as ${draft.status}.`);
    } catch (err) {
      try {
        handleFirestoreError(err, OperationType.UPDATE, `inquiries/${item.id}`);
      } catch (wrapped) {
        onError(wrapped, 'Could not update inquiry status.');
      }
    } finally {
      setBusyId(null);
    }
  };

  const handleDelete = async (id: string) => {
    setBusyId(`del-${id}`);
    try {
      await deleteDoc(doc(db, 'inquiries', id));
      setInquiries((prev) => prev.filter((row) => row.id !== id));
      setConfirmDeleteId(null);
      onSuccess('Inquiry removed from the correspondence register.');
    } catch (err) {
      try {
        handleFirestoreError(err, OperationType.DELETE, `inquiries/${id}`);
      } catch (wrapped) {
        onError(wrapped, 'Could not delete inquiry.');
      }
    } finally {
      setBusyId(null);
    }
  };

  const counts = {
    All: inquiries.length,
    New: inquiries.filter((i) => i.status === 'New').length,
    'In Progress': inquiries.filter((i) => i.status === 'In Progress').length,
    Resolved: inquiries.filter((i) => i.status === 'Resolved').length,
  };

  const visibleInquiries = inquiries.filter((i) =>
    filterStatus === 'All' ? true : i.status === filterStatus
  );

  return (
    <div className="bg-white border border-stone-200 rounded-xl p-5 sm:p-6 space-y-5 shadow-xs text-xs">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-stone-200 pb-4">
        <div>
          <h3 className="text-base font-bold text-stone-900 flex items-center gap-2">
            <Inbox className="w-4 h-4 text-[#255234]" />
            <span>Official Inquiries &amp; Feedback Register</span>
          </h3>
          <p className="text-xs text-stone-500 mt-0.5">
            Messages submitted via the Contact page are stored privately here (visible only to verified admins). Showing latest 50 records.
          </p>
        </div>

        <button
          type="button"
          onClick={() => void loadInquiries()}
          disabled={loading}
          className="px-3.5 py-2 rounded-lg border border-stone-300 bg-stone-50 hover:bg-stone-100 text-stone-800 font-bold flex items-center gap-1.5 transition-colors"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
          <span>{loading ? 'Loading...' : 'Refresh Inbox'}</span>
        </button>
      </div>

      {/* Filter Bar */}
      <div className="flex flex-wrap gap-1.5">
        {(['All', 'New', 'In Progress', 'Resolved'] as const).map((status) => (
          <button
            key={status}
            type="button"
            onClick={() => setFilterStatus(status)}
            className={`px-3 py-1.5 rounded-lg font-bold transition-colors ${
              filterStatus === status
                ? 'bg-[#255234] text-[#e6b355]'
                : 'bg-stone-100 text-stone-700 hover:bg-stone-200'
            }`}
          >
            {status} ({counts[status]})
          </button>
        ))}
      </div>

      {loadError && (
        <div className="p-3.5 rounded-lg bg-red-50 border border-red-200 text-red-900 flex items-start gap-2">
          <AlertTriangle className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
          <span>{loadError}</span>
        </div>
      )}

      {loading ? (
        <div className="py-10 text-center text-stone-500">Loading submitted inquiries...</div>
      ) : visibleInquiries.length === 0 ? (
        <div className="py-12 text-center border border-dashed border-stone-300 rounded-xl text-stone-500 space-y-1">
          <Inbox className="w-7 h-7 mx-auto text-stone-400" />
          <p className="font-semibold text-stone-700">No inquiries found in this view.</p>
          <p className="text-[11px]">
            When visitors submit the &ldquo;Send an Official Inquiry or Feedback&rdquo; form on the Contact page, their messages will appear here.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {visibleInquiries.map((item) => {
            const draft = drafts[item.id] ?? { status: item.status, adminNote: item.adminNote };
            const isDirty = draft.status !== item.status || draft.adminNote !== item.adminNote;
            return (
              <div
                key={item.id}
                className="border border-stone-200 rounded-xl p-4 space-y-3 bg-stone-50/40"
              >
                <div className="flex flex-wrap items-start justify-between gap-2 border-b border-stone-200/80 pb-2.5">
                  <div className="space-y-0.5 min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`px-2 py-0.5 rounded border text-[10px] font-bold uppercase ${
                          STATUS_BADGE_CLASSES[item.status]
                        }`}
                      >
                        {item.status}
                      </span>
                      <h4 className="text-sm font-bold text-stone-900 break-words">{item.subject}</h4>
                    </div>
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-stone-600">
                      <strong className="text-stone-900">{item.name}</strong>
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="w-3 h-3 text-[#255234]" />
                        {item.tehsil}
                      </span>
                      <a
                        href={`tel:${item.phone}`}
                        className="inline-flex items-center gap-1 text-[#255234] font-semibold hover:underline"
                      >
                        <Phone className="w-3 h-3" />
                        {item.phone}
                      </a>
                      {item.email && (
                        <a
                          href={`mailto:${item.email}?subject=${encodeURIComponent(`Re: ${item.subject}`)}`}
                          className="inline-flex items-center gap-1 text-[#255234] font-semibold hover:underline"
                        >
                          <Mail className="w-3 h-3" />
                          {item.email}
                        </a>
                      )}
                      <span className="inline-flex items-center gap-1 text-stone-500">
                        <Clock className="w-3 h-3" />
                        {item.createdAtLabel}
                      </span>
                    </div>
                  </div>
                  <span className="text-[10px] font-mono text-stone-400 shrink-0">Ref: {item.id}</span>
                </div>

                <p className="text-xs sm:text-[13px] text-stone-800 whitespace-pre-wrap leading-relaxed bg-white border border-stone-200 rounded-lg p-3">
                  {item.message}
                </p>

                <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-end">
                  <div className="md:col-span-3">
                    <label className="block text-[11px] font-bold text-stone-700 mb-1">Status</label>
                    <select
                      value={draft.status}
                      onChange={(e) =>
                        setDrafts((prev) => ({
                          ...prev,
                          [item.id]: { ...draft, status: e.target.value as InquiryStatus },
                        }))
                      }
                      className="w-full px-2.5 py-2 border border-stone-300 rounded-lg bg-white font-semibold"
                    >
                      <option value="New">New</option>
                      <option value="In Progress">In Progress</option>
                      <option value="Resolved">Resolved</option>
                    </select>
                  </div>

                  <div className="md:col-span-6">
                    <label className="block text-[11px] font-bold text-stone-700 mb-1">
                      Internal Office Note / Action Taken
                    </label>
                    <input
                      type="text"
                      maxLength={1000}
                      placeholder="e.g. Forwarded to SMS Horticulture / Replied via phone"
                      value={draft.adminNote}
                      onChange={(e) =>
                        setDrafts((prev) => ({
                          ...prev,
                          [item.id]: { ...draft, adminNote: e.target.value },
                        }))
                      }
                      className="w-full px-3 py-2 border border-stone-300 rounded-lg bg-white"
                    />
                  </div>

                  <div className="md:col-span-3 flex flex-wrap items-center justify-end gap-2">
                    <button
                      type="button"
                      disabled={busyId === item.id || !isDirty}
                      onClick={() => void handleSaveUpdate(item)}
                      className="px-3 py-2 rounded-lg bg-[#255234] hover:bg-[#1b3c25] disabled:opacity-50 text-white font-bold inline-flex items-center gap-1.5"
                    >
                      <Save className="w-3.5 h-3.5 text-[#e6b355]" />
                      <span>{busyId === item.id ? 'Saving...' : 'Save'}</span>
                    </button>

                    {item.email && (
                      <a
                        href={`mailto:${item.email}?subject=${encodeURIComponent(`Re: ${item.subject}`)}`}
                        className="px-2.5 py-2 rounded-lg border border-stone-300 bg-white hover:bg-stone-100 text-stone-800 font-semibold inline-flex items-center gap-1"
                        title="Reply via Email"
                      >
                        <Mail className="w-3.5 h-3.5" />
                      </a>
                    )}

                    {confirmDeleteId === item.id ? (
                      <div className="flex items-center gap-1">
                        <button
                          type="button"
                          disabled={busyId === `del-${item.id}`}
                          onClick={() => void handleDelete(item.id)}
                          className="px-2.5 py-2 rounded-lg bg-red-600 text-white font-bold"
                        >
                          Confirm
                        </button>
                        <button
                          type="button"
                          onClick={() => setConfirmDeleteId(null)}
                          className="px-2 py-2 text-stone-600"
                        >
                          Cancel
                        </button>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setConfirmDeleteId(item.id)}
                        className="px-2.5 py-2 rounded-lg border border-red-200 bg-white hover:bg-red-50 text-red-700 font-semibold inline-flex items-center"
                        title="Delete inquiry"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
