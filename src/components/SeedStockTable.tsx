import React, { useState } from 'react';
import {
  Sprout,
  Search,
  Phone,
  FileCheck2,
  X,
} from 'lucide-react';
import { PULWAMA_TEHSILS } from '../data/kvkData';
import { SeedStockItem } from '../types/kvk';
import { useKvkCms } from '../context/KvkCmsContext';

export const SeedStockTable: React.FC = () => {
  const { seedStock } = useKvkCms();
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchFilter, setSearchFilter] = useState<string>('');
  const [bookingItem, setBookingItem] = useState<SeedStockItem | null>(null);
  const [bookingSuccess, setBookingSuccess] = useState<boolean>(false);
  const [bookingFormData, setBookingFormData] = useState({
    farmerName: '',
    phone: '',
    tehsil: PULWAMA_TEHSILS[0],
    village: '',
    quantityRequired: '1',
  });

  const categories = ['All', 'Breeder Seed', 'Foundation Seed', 'Certified Seed', 'Planting Material', 'Bio-Control / Compost'];

  const filteredItems = seedStock.filter((item) => {
    const matchesCat = selectedCategory === 'All' || item.category === selectedCategory;
    const matchesSearch =
      item.crop.toLowerCase().includes(searchFilter.toLowerCase()) ||
      item.variety.toLowerCase().includes(searchFilter.toLowerCase());
    return matchesCat && matchesSearch;
  });

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!bookingFormData.farmerName || !bookingFormData.phone) return;
    setBookingSuccess(true);
  };

  const closeBookingModal = () => {
    setBookingItem(null);
    setBookingSuccess(false);
    setBookingFormData({
      farmerName: '',
      phone: '',
      tehsil: PULWAMA_TEHSILS[0],
      village: '',
      quantityRequired: '1',
    });
  };

  return (
    <div className="w-full glass-card overflow-hidden">
      <div className="h-1 w-full bg-gradient-to-r from-emerald-500 to-sky-500" />

      {/* Header */}
      <div className="p-5 sm:p-7 border-b border-slate-200/80 flex flex-wrap items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="font-semibold uppercase tracking-wider text-emerald-600">
              Instructional Farm Malangpora
            </span>
            <span className="text-slate-300" aria-hidden="true">·</span>
            <span className="text-slate-500 font-medium">
              Live Stock Status
            </span>
          </div>
          <h3 className="text-2xl sm:text-3xl font-bold section-title flex items-center gap-2">
            <Sprout className="w-6 h-6 text-emerald-600 shrink-0" />
            <span>Quality Seed, Planting Material &amp; Bio-Inputs Availability</span>
          </h3>
          <p className="text-xs sm:text-sm text-slate-600">
            Certified by SKUAST-Kashmir Seed Testing Laboratory. Rates strictly as per University approved schedule.
          </p>
        </div>

        <div className="flex items-center gap-2 text-xs bg-white/85 px-3.5 py-2 rounded-xl border border-slate-200/80 text-slate-700">
          <Phone className="w-4 h-4 text-emerald-600 shrink-0" />
          <span>Farm Manager Desk: <strong className="text-slate-900 tabular-nums">+91-9797123450</strong></span>
        </div>
      </div>

      {/* Controls: Search and Categories */}
      <div className="px-5 sm:px-7 py-4 border-b border-slate-200/80 bg-slate-50/70 space-y-3">
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
          {/* Search box */}
          <div className="relative max-w-sm w-full">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Search crop (e.g. Saffron, Rice, Apple, Mustard)..."
              value={searchFilter}
              onChange={(e) => setSearchFilter(e.target.value)}
              className="w-full pl-9 pr-3 py-2 text-xs sm:text-sm bg-white rounded-xl border border-slate-300 focus:outline-hidden focus:ring-2 focus:ring-emerald-600"
            />
          </div>

          <div className="text-xs text-slate-600 font-medium text-right tabular-nums">
            Showing <strong className="text-slate-900">{filteredItems.length}</strong> farm products
          </div>
        </div>

        {/* Filter categories */}
        <div className="flex flex-wrap gap-1.5 pt-1">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                selectedCategory === cat
                  ? 'bg-gradient-to-r from-emerald-600 to-sky-600 text-white shadow-xs'
                  : 'bg-white hover:bg-slate-100 text-slate-700 border border-slate-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Table view */}
      <div className="overflow-x-auto bg-white/80">
        <table className="w-full text-left text-xs sm:text-sm">
          <thead className="bg-slate-100/90 text-slate-700 font-semibold uppercase text-[11px] tracking-wider border-b border-slate-200">
            <tr>
              <th className="py-3 px-4">Crop &amp; Enterprise</th>
              <th className="py-3 px-4">Variety / Specification</th>
              <th className="py-3 px-4">Seed Class</th>
              <th className="py-3 px-4">Approved Rate</th>
              <th className="py-3 px-4">Stock on Farm</th>
              <th className="py-3 px-4 text-center">Status</th>
              <th className="py-3 px-4 text-right">Farmer Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200/80 text-slate-700">
            {filteredItems.map((item) => (
              <tr key={item.id} className="hover:bg-emerald-50/40 transition-colors">
                <td className="py-3 px-4 font-bold text-slate-900">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-emerald-600"></span>
                    <span>{item.crop}</span>
                  </div>
                  <span className="text-[11px] text-slate-500 font-normal block pl-4">
                    Season: {item.season}
                  </span>
                </td>
                <td className="py-3 px-4 font-medium text-emerald-900">
                  {item.variety}
                </td>
                <td className="py-3 px-4 text-xs text-slate-600 font-medium">
                  {item.category}
                </td>
                <td className="py-3 px-4 font-bold text-slate-900 tabular-nums">
                  {item.unitPrice}
                </td>
                <td className="py-3 px-4 font-semibold text-emerald-700 tabular-nums">
                  {item.availableQty}
                </td>
                <td className="py-3 px-4 text-center">
                  <span
                    className={`text-xs font-semibold ${
                      item.status === 'Available'
                        ? 'text-emerald-700'
                        : item.status === 'Booking Open'
                        ? 'text-sky-700'
                        : 'text-amber-700'
                    }`}
                  >
                    {item.status}
                  </span>
                </td>
                <td className="py-3 px-4 text-right">
                  <button
                    type="button"
                    onClick={() => {
                      setBookingItem(item);
                      setBookingSuccess(false);
                    }}
                    className="px-3.5 py-1.5 rounded-lg bg-gradient-to-r from-emerald-600 to-sky-600 hover:from-emerald-500 hover:to-sky-500 text-white text-xs font-semibold transition-all shadow-xs"
                  >
                    Book / Requisition
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Note footer */}
      <div className="p-3.5 bg-slate-100/80 text-[11px] text-slate-600 border-t border-slate-200/80 flex flex-wrap items-center justify-between gap-2">
        <span>
          * Certified seeds &amp; clonal rootstocks are distributed on a first-come, first-served basis. Valid Kissan Credit Card (KCC) or Aadhaar required during pickup.
        </span>
        <span className="font-semibold text-emerald-700">
          Farm Address: KVK Malangpora, Awantipora Road, Pulwama
        </span>
      </div>

      {/* Booking Modal */}
      {bookingItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
          <div className="bg-white rounded-2xl shadow-2xl max-w-lg w-full overflow-hidden border border-slate-200 animate-fade-up-soft">
            {/* Modal Header */}
            <div className="bg-gradient-to-r from-emerald-600 to-sky-600 text-white p-4 flex items-center justify-between">
              <div>
                <h4 className="text-base font-bold">Seed &amp; Planting Material Requisition</h4>
                <p className="text-xs text-white/85">{bookingItem.crop} — {bookingItem.variety}</p>
              </div>
              <button
                type="button"
                onClick={closeBookingModal}
                className="p-1.5 rounded-lg hover:bg-white/15 text-white/85 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Body */}
            {bookingSuccess ? (
              <div className="p-6 text-center space-y-4">
                <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto">
                  <FileCheck2 className="w-8 h-8" />
                </div>
                <h4 className="text-lg font-bold text-slate-900">
                  Requisition Registered Successfully!
                </h4>
                <div className="bg-slate-50 p-4 rounded-xl text-left text-xs space-y-2 border border-slate-200">
                  <p><strong>Acknowledgement No:</strong> KVK-PUL-REQ-{Math.floor(100000 + Math.random() * 900000)}</p>
                  <p><strong>Farmer:</strong> {bookingFormData.farmerName} ({bookingFormData.phone})</p>
                  <p><strong>Item:</strong> {bookingItem.variety} ({bookingItem.crop})</p>
                  <p><strong>Quantity:</strong> {bookingFormData.quantityRequired} {bookingItem.unit}</p>
                  <p><strong>Estimated Amount:</strong> {bookingItem.unitPrice}</p>
                  <p><strong>Pickup Location:</strong> Instructional Seed Farm, KVK Malangpora Pulwama</p>
                </div>
                <p className="text-xs text-slate-600">
                  Our Farm Officer will verify stock allotment and SMS you within 24 hours. Please bring your Aadhaar / Kisan card.
                </p>
                <button
                  type="button"
                  onClick={closeBookingModal}
                  className="w-full py-2.5 rounded-xl bg-gradient-to-r from-emerald-600 to-sky-600 text-white text-xs font-semibold hover:from-emerald-500 hover:to-sky-500 transition-all"
                >
                  Close &amp; Return to Portal
                </button>
              </div>
            ) : (
              <form onSubmit={handleBookingSubmit} className="p-5 space-y-3.5">
                <div className="p-3 rounded-xl bg-emerald-50 text-xs text-emerald-900 border border-emerald-200 flex justify-between items-center">
                  <span>Unit Price: <strong>{bookingItem.unitPrice}</strong></span>
                  <span>Available on Farm: <strong>{bookingItem.availableQty}</strong></span>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Farmer&apos;s Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Enter your name"
                    value={bookingFormData.farmerName}
                    onChange={(e) => setBookingFormData({ ...bookingFormData, farmerName: e.target.value })}
                    className="w-full px-3 py-2 text-xs sm:text-sm border border-slate-300 rounded-xl focus:ring-2 focus:ring-emerald-600 focus:outline-hidden"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Mobile Number (for SMS) *
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="e.g. 9797XXXXXX"
                      value={bookingFormData.phone}
                      onChange={(e) => setBookingFormData({ ...bookingFormData, phone: e.target.value })}
                      className="w-full px-3 py-2 text-xs sm:text-sm border border-slate-300 rounded-xl focus:ring-2 focus:ring-emerald-600 focus:outline-hidden"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Quantity Required ({bookingItem.unit}) *
                    </label>
                    <input
                      type="number"
                      min="1"
                      required
                      value={bookingFormData.quantityRequired}
                      onChange={(e) => setBookingFormData({ ...bookingFormData, quantityRequired: e.target.value })}
                      className="w-full px-3 py-2 text-xs sm:text-sm border border-slate-300 rounded-xl focus:ring-2 focus:ring-emerald-600 focus:outline-hidden"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Tehsil (District Pulwama) *
                    </label>
                    <select
                      value={bookingFormData.tehsil}
                      onChange={(e) => setBookingFormData({ ...bookingFormData, tehsil: e.target.value })}
                      className="w-full px-3 py-2 text-xs sm:text-sm border border-slate-300 rounded-xl focus:ring-2 focus:ring-emerald-600 focus:outline-hidden bg-white"
                    >
                      {PULWAMA_TEHSILS.map((t) => (
                        <option key={t} value={t}>{t}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Village / Locality *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Pampore, Malangpora, Ladoo"
                      value={bookingFormData.village}
                      onChange={(e) => setBookingFormData({ ...bookingFormData, village: e.target.value })}
                      className="w-full px-3 py-2 text-xs sm:text-sm border border-slate-300 rounded-xl focus:ring-2 focus:ring-emerald-600 focus:outline-hidden"
                    />
                  </div>
                </div>

                <div className="pt-2 flex items-center justify-end gap-2">
                  <button
                    type="button"
                    onClick={closeBookingModal}
                    className="px-4 py-2 text-xs font-semibold text-slate-600 hover:text-slate-800"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 text-xs font-semibold bg-gradient-to-r from-emerald-600 to-sky-600 hover:from-emerald-500 hover:to-sky-500 text-white rounded-xl transition-all shadow-sm"
                  >
                    Submit Requisition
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
