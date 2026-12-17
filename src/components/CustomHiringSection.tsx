import React, { useState } from 'react';
import { Wrench, Calendar, CheckCircle2, X } from 'lucide-react';
import { PULWAMA_TEHSILS } from '../data/kvkData';
import { useKvkCms, MachineryItem } from '../context/KvkCmsContext';

export const CustomHiringSection: React.FC = () => {
  const { machinery } = useKvkCms();
  const [bookingItem, setBookingItem] = useState<MachineryItem | null>(null);
  const [bookedSuccess, setBookedSuccess] = useState(false);
  const [form, setForm] = useState({
    farmerName: '',
    phone: '',
    tehsil: PULWAMA_TEHSILS[0],
    date: '',
  });

  const handleBook = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.farmerName || !form.phone) return;
    setBookedSuccess(true);
  };

  return (
    <div className="w-full glass-card overflow-hidden">
      <div className="h-1 w-full bg-gradient-to-r from-emerald-500 to-sky-500" />
      <div className="p-5 sm:p-7 border-b border-slate-200/80">
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-emerald-600">
          <Wrench className="w-4 h-4" />
          <span>Farm Mechanization Support</span>
        </div>
        <h3 className="text-2xl sm:text-3xl font-bold section-title mt-1">
          Custom Hiring Centre (CHC) — Farm Machinery Bank
        </h3>
        <p className="text-xs sm:text-sm text-slate-600 mt-1.5 max-w-3xl">
          Subsidized agricultural machinery and orchard equipment available on rental to farmers of District Pulwama from KVK Malangpora.
        </p>
      </div>

      <div className="p-5 sm:p-7 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {machinery.map((item) => (
          <div
            key={item.id}
            className="border border-slate-200/80 rounded-2xl p-4 sm:p-5 bg-white/85 hover:border-emerald-300 hover:shadow-md transition-all flex flex-col justify-between space-y-3"
          >
            <div className="space-y-1.5">
              <div className="flex items-center justify-between gap-2 text-xs">
                <span className="font-medium text-slate-500">{item.model}</span>
                <span
                  className={`font-semibold ${
                    item.availability === 'Available' ? 'text-emerald-700' : 'text-amber-700'
                  }`}
                >
                  {item.availability}
                </span>
              </div>
              <h4 className="text-sm sm:text-base font-bold text-slate-900">{item.name}</h4>
              <p className="text-xs text-slate-600 leading-relaxed">{item.purpose}</p>
            </div>

            <div className="pt-3 border-t border-slate-200/80 flex items-center justify-between">
              <span className="text-xs font-bold text-emerald-700 tabular-nums">
                {item.rate}
              </span>
              <button
                type="button"
                disabled={item.availability === 'Booked'}
                onClick={() => {
                  setBookingItem(item);
                  setBookedSuccess(false);
                }}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                  item.availability === 'Available'
                    ? 'bg-gradient-to-r from-emerald-600 to-sky-600 hover:from-emerald-500 hover:to-sky-500 text-white shadow-xs'
                    : 'bg-slate-200 text-slate-500 cursor-not-allowed'
                }`}
              >
                {item.availability === 'Available' ? 'Book Machine' : 'Currently Out'}
              </button>
            </div>
          </div>
        ))}
      </div>

      {bookingItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
          <div className="bg-white max-w-md w-full rounded-2xl shadow-2xl border border-slate-200 overflow-hidden">
            <div className="bg-gradient-to-r from-emerald-600 to-sky-600 text-white px-5 py-4 flex items-center justify-between">
              <h4 className="text-sm sm:text-base font-bold">Reserve Machinery: {bookingItem.name}</h4>
              <button
                type="button"
                onClick={() => setBookingItem(null)}
                className="p-1 text-white/90 hover:text-white"
                aria-label="Close"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {bookedSuccess ? (
              <div className="p-6 text-center space-y-3">
                <CheckCircle2 className="w-10 h-10 text-emerald-600 mx-auto" />
                <h5 className="text-base font-bold text-slate-900">Booking Request Logged</h5>
                <p className="text-xs text-slate-600">
                  Your CHC reservation for <strong>{bookingItem.name}</strong> ({bookingItem.rate}) has been forwarded to the Farm Manager at KVK Malangpora.
                </p>
                <button
                  type="button"
                  onClick={() => setBookingItem(null)}
                  className="px-5 py-2 rounded-lg bg-gradient-to-r from-emerald-600 to-sky-600 text-white text-xs font-semibold"
                >
                  Done
                </button>
              </div>
            ) : (
              <form onSubmit={handleBook} className="p-5 space-y-3 text-xs">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Farmer Name *</label>
                  <input
                    type="text"
                    required
                    value={form.farmerName}
                    onChange={(e) => setForm({ ...form, farmerName: e.target.value })}
                    placeholder="Enter full name"
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-hidden focus:ring-2 focus:ring-emerald-600"
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block font-semibold text-slate-700 mb-1">Mobile *</label>
                    <input
                      type="tel"
                      required
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      placeholder="9797XXXXXX"
                      className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-hidden focus:ring-2 focus:ring-emerald-600"
                    />
                  </div>
                  <div>
                    <label className="block font-semibold text-slate-700 mb-1">Tehsil</label>
                    <select
                      value={form.tehsil}
                      onChange={(e) => setForm({ ...form, tehsil: e.target.value })}
                      className="w-full px-3 py-2 border border-slate-300 rounded-lg bg-white"
                    >
                      {PULWAMA_TEHSILS.map((t) => (
                        <option key={t} value={t}>{t}</option>
                      ))}
                    </select>
                  </div>
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Preferred Date</label>
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-slate-400" />
                    <input
                      type="date"
                      value={form.date}
                      onChange={(e) => setForm({ ...form, date: e.target.value })}
                      className="flex-1 px-3 py-2 border border-slate-300 rounded-lg"
                    />
                  </div>
                </div>
                <div className="pt-2 flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setBookingItem(null)}
                    className="px-4 py-2 text-slate-600 font-semibold"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 rounded-lg bg-gradient-to-r from-emerald-600 to-sky-600 text-white font-semibold"
                  >
                    Submit Request
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
