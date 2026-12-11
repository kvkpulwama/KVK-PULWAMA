import React, { useState } from 'react';
import { Wrench, Calendar, CheckCircle2, X } from 'lucide-react';
import { PULWAMA_TEHSILS } from '../data/kvkData';

interface MachineryItem {
  id: string;
  name: string;
  model: string;
  rate: string;
  availability: 'Available' | 'Booked';
  purpose: string;
}

const CHC_MACHINERY: MachineryItem[] = [
  {
    id: 'chc-01',
    name: 'Power Tiller & Rotary Cultivator',
    model: '13 HP Diesel Walk-Behind',
    rate: '₹ 350 / hour',
    availability: 'Available',
    purpose: 'Inter-row tillage in saffron raised beds and apple orchard basins',
  },
  {
    id: 'chc-02',
    name: 'Tractor-Mounted Orchard Air-Blast Sprayer',
    model: '400L Mist Blower',
    rate: '₹ 450 / hour',
    availability: 'Available',
    purpose: 'Uniform HMO dormant spray & scab control in High-Density Apple blocks',
  },
  {
    id: 'chc-03',
    name: 'Motorised Brush Cutter & Pruner',
    model: '2-Stroke Backpack Unit',
    rate: '₹ 180 / day',
    availability: 'Available',
    purpose: 'Orchard floor weed clearing and high-branch pruning',
  },
  {
    id: 'chc-04',
    name: 'Zero-Till Seed-cum-Fertilizer Drill',
    model: '9-Row Tractor Attachment',
    rate: '₹ 400 / hour',
    availability: 'Available',
    purpose: 'Direct sowing of Shalimar Sarson-2 after paddy harvest',
  },
  {
    id: 'chc-05',
    name: 'Portable Soil Auger & Sampling Kit',
    model: 'Stainless Tubular Corer',
    rate: 'Free for Farmers',
    availability: 'Available',
    purpose: 'Scientific 15 cm & 30 cm soil sampling for Soil Health Cards',
  },
  {
    id: 'chc-06',
    name: 'Solar Saffron & Fruit Tunnel Dryer',
    model: '50 kg Batch Capacity',
    rate: '₹ 150 / batch',
    availability: 'Booked',
    purpose: 'Hygienic dehydration preserving crocin potency in saffron stigmas',
  },
];

export const CustomHiringSection: React.FC = () => {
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
    <div className="w-full bg-white rounded-xl shadow-sm border border-stone-200 overflow-hidden">
      <div className="bg-[#255234] text-white p-5 sm:p-6">
        <h3 className="text-lg sm:text-xl font-bold flex items-center gap-2">
          <Wrench className="w-5 h-5 text-[#e6b355]" />
          <span>Custom Hiring Centre (CHC) — Farm Machinery Bank</span>
        </h3>
        <p className="text-xs sm:text-sm text-emerald-100 mt-1">
          Subsidized agricultural machinery and orchard equipment available on rental to farmers of District Pulwama from KVK Malangpora.
        </p>
      </div>

      <div className="p-5 sm:p-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {CHC_MACHINERY.map((item) => (
          <div
            key={item.id}
            className="border border-stone-200 rounded-lg p-4 bg-stone-50/70 flex flex-col justify-between space-y-3"
          >
            <div className="space-y-1.5">
              <div className="flex items-center justify-between gap-2 text-xs">
                <span className="font-semibold text-stone-500">{item.model}</span>
                <span
                  className={`font-bold ${
                    item.availability === 'Available' ? 'text-[#255234]' : 'text-amber-700'
                  }`}
                >
                  {item.availability}
                </span>
              </div>
              <h4 className="text-sm sm:text-base font-bold text-stone-900">{item.name}</h4>
              <p className="text-xs text-stone-600 leading-relaxed">{item.purpose}</p>
            </div>

            <div className="pt-2 border-t border-stone-200 flex items-center justify-between">
              <span className="text-xs font-extrabold text-[#255234] tabular-nums">
                {item.rate}
              </span>
              <button
                type="button"
                disabled={item.availability === 'Booked'}
                onClick={() => {
                  setBookingItem(item);
                  setBookedSuccess(false);
                }}
                className={`px-3.5 py-1.5 rounded text-xs font-bold transition-colors ${
                  item.availability === 'Available'
                    ? 'bg-[#255234] hover:bg-[#1b3c25] text-white'
                    : 'bg-stone-200 text-stone-500 cursor-not-allowed'
                }`}
              >
                {item.availability === 'Available' ? 'Book Machine' : 'Currently Out'}
              </button>
            </div>
          </div>
        ))}
      </div>

      {bookingItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75">
          <div className="bg-white max-w-md w-full rounded-lg shadow-xl border border-stone-200 overflow-hidden">
            <div className="bg-[#255234] text-white px-5 py-4 flex items-center justify-between">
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
                <CheckCircle2 className="w-10 h-10 text-[#255234] mx-auto" />
                <h5 className="text-base font-bold text-stone-900">Booking Request Logged</h5>
                <p className="text-xs text-stone-600">
                  Your CHC reservation for <strong>{bookingItem.name}</strong> ({bookingItem.rate}) has been forwarded to the Farm Manager at KVK Malangpora.
                </p>
                <button
                  type="button"
                  onClick={() => setBookingItem(null)}
                  className="px-5 py-2 rounded bg-[#255234] text-white text-xs font-bold"
                >
                  Done
                </button>
              </div>
            ) : (
              <form onSubmit={handleBook} className="p-5 space-y-3 text-xs">
                <div>
                  <label className="block font-bold text-stone-700 mb-1">Farmer Name *</label>
                  <input
                    type="text"
                    required
                    value={form.farmerName}
                    onChange={(e) => setForm({ ...form, farmerName: e.target.value })}
                    placeholder="Enter full name"
                    className="w-full px-3 py-2 border border-stone-300 rounded focus:outline-hidden focus:ring-2 focus:ring-[#255234]"
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block font-bold text-stone-700 mb-1">Mobile *</label>
                    <input
                      type="tel"
                      required
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      placeholder="9797XXXXXX"
                      className="w-full px-3 py-2 border border-stone-300 rounded focus:outline-hidden focus:ring-2 focus:ring-[#255234]"
                    />
                  </div>
                  <div>
                    <label className="block font-bold text-stone-700 mb-1">Tehsil</label>
                    <select
                      value={form.tehsil}
                      onChange={(e) => setForm({ ...form, tehsil: e.target.value })}
                      className="w-full px-3 py-2 border border-stone-300 rounded bg-white"
                    >
                      {PULWAMA_TEHSILS.map((t) => (
                        <option key={t} value={t}>{t}</option>
                      ))}
                    </select>
                  </div>
                </div>
                <div>
                  <label className="block font-bold text-stone-700 mb-1">Preferred Date</label>
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-stone-400" />
                    <input
                      type="date"
                      value={form.date}
                      onChange={(e) => setForm({ ...form, date: e.target.value })}
                      className="flex-1 px-3 py-2 border border-stone-300 rounded"
                    />
                  </div>
                </div>
                <div className="pt-2 flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setBookingItem(null)}
                    className="px-4 py-2 text-stone-600 font-semibold"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 rounded bg-[#255234] hover:bg-[#1b3c25] text-white font-bold"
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
