import React, { useState } from 'react';
import {
  ShoppingBag,
  Sprout,
  CheckCircle,
  AlertCircle,
  Search,
  Filter,
  Package,
  Calendar,
  Phone,
  FileCheck2,
  X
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
    <div className="w-full bg-white rounded-xl shadow-md border border-stone-200 overflow-hidden">
      {/* Header */}
      <div className="bg-emerald-800 text-white p-4 sm:p-5 flex flex-wrap items-center justify-between gap-3">
        <div className="space-y-0.5">
          <div className="flex items-center gap-2">
            <span className="px-2 py-0.5 rounded text-[10px] font-extrabold bg-amber-400 text-stone-900 uppercase">
              Instructional Farm Malangpora
            </span>
            <span className="text-xs text-emerald-200 font-medium">
              Live Stock Status
            </span>
          </div>
          <h3 className="text-lg sm:text-xl font-bold flex items-center gap-2">
            <Sprout className="w-5 h-5 text-amber-400" />
            <span>Quality Seed, Planting Material &amp; Bio-Inputs Availability</span>
          </h3>
          <p className="text-xs text-emerald-100">
            Certified by SKUAST-Kashmir Seed Testing Laboratory. Rates strictly as per University approved schedule.
          </p>
        </div>

        <div className="flex items-center gap-2 text-xs bg-emerald-950/60 px-3 py-1.5 rounded-lg border border-emerald-700/60">
          <Phone className="w-3.5 h-3.5 text-amber-400" />
          <span>Farm Manager Desk: <strong className="text-white">+91-9797123450</strong></span>
        </div>
      </div>

      {/* Controls: Search and Categories */}
      <div className="p-4 sm:p-5 border-b border-stone-200 bg-stone-50 space-y-3">
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
          {/* Search box */}
          <div className="relative max-w-sm w-full">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-stone-400" />
            <input
              type="text"
              placeholder="Search crop (e.g. Saffron, Rice, Apple, Mustard)..."
              value={searchFilter}
              onChange={(e) => setSearchFilter(e.target.value)}
              className="w-full pl-9 pr-3 py-2 text-xs sm:text-sm bg-white rounded-lg border border-stone-300 focus:outline-hidden focus:ring-2 focus:ring-emerald-600"
            />
          </div>

          <div className="text-xs text-stone-600 font-medium text-right">
            Showing <strong>{filteredItems.length}</strong> farm products
          </div>
        </div>

        {/* Filter categories */}
        <div className="flex flex-wrap gap-1.5 pt-1">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1 rounded-full text-xs font-semibold transition ${
                selectedCategory === cat
                  ? 'bg-emerald-800 text-white shadow-xs'
                  : 'bg-white hover:bg-stone-200 text-stone-700 border border-stone-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Table view */}
      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs sm:text-sm">
          <thead className="bg-stone-100 text-stone-700 font-bold uppercase text-[11px] tracking-wider border-b border-stone-200">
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
          <tbody className="divide-y divide-stone-200 text-stone-800">
            {filteredItems.map((item) => (
              <tr key={item.id} className="hover:bg-emerald-50/40 transition">
                <td className="py-3 px-4 font-bold text-stone-900">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-emerald-600"></span>
                    <span>{item.crop}</span>
                  </div>
                  <span className="text-[11px] text-stone-500 font-normal block pl-4">
                    Season: {item.season}
                  </span>
                </td>
                <td className="py-3 px-4 font-medium text-emerald-950">
                  {item.variety}
                </td>
                <td className="py-3 px-4">
                  <span className="px-2 py-0.5 text-[10px] font-bold rounded-md bg-stone-200 text-stone-800">
                    {item.category}
                  </span>
                </td>
                <td className="py-3 px-4 font-extrabold text-stone-900">
                  {item.unitPrice}
                </td>
                <td className="py-3 px-4 font-semibold text-emerald-800">
                  {item.availableQty}
                </td>
                <td className="py-3 px-4 text-center">
                  <span
                    className={`inline-block px-2.5 py-0.5 text-[11px] font-bold rounded-full ${
                      item.status === 'Available'
                        ? 'bg-emerald-100 text-emerald-800 border border-emerald-300'
                        : item.status === 'Booking Open'
                        ? 'bg-blue-100 text-blue-800 border border-blue-300'
                        : 'bg-amber-100 text-amber-800 border border-amber-300'
                    }`}
                  >
                    {item.status}
                  </span>
                </td>
                <td className="py-3 px-4 text-right">
                  <button
                    onClick={() => {
                      setBookingItem(item);
                      setBookingSuccess(false);
                    }}
                    className="px-3 py-1.5 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold transition shadow-xs"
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
      <div className="p-3 bg-stone-100 text-[11px] text-stone-600 border-t border-stone-200 flex flex-wrap items-center justify-between gap-2">
        <span>
          * Certified seeds &amp; clonal rootstocks are distributed on a first-come, first-served basis. Valid Kissan Credit Card (KCC) or Aadhaar required during pickup.
        </span>
        <span className="font-semibold text-emerald-800">
          Farm Address: KVK Malangpora, Awantipora Road, Pulwama
        </span>
      </div>

      {/* Booking Modal */}
      {bookingItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-950/70 backdrop-blur-xs">
          <div className="bg-white rounded-xl shadow-2xl max-w-lg w-full overflow-hidden border border-stone-300 animate-in fade-in zoom-in-95 duration-150">
            {/* Modal Header */}
            <div className="bg-emerald-800 text-white p-4 flex items-center justify-between">
              <div>
                <h4 className="text-base font-bold">Seed &amp; Planting Material Requisition</h4>
                <p className="text-xs text-emerald-200">{bookingItem.crop} — {bookingItem.variety}</p>
              </div>
              <button
                onClick={closeBookingModal}
                className="p-1.5 rounded-lg hover:bg-emerald-700 text-emerald-200 hover:text-white"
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
                <h4 className="text-lg font-bold text-stone-900">
                  Requisition Registered Successfully!
                </h4>
                <div className="bg-stone-50 p-4 rounded-lg text-left text-xs space-y-2 border border-stone-200">
                  <p><strong>Acknowledgement No:</strong> KVK-PUL-REQ-{Math.floor(100000 + Math.random() * 900000)}</p>
                  <p><strong>Farmer:</strong> {bookingFormData.farmerName} ({bookingFormData.phone})</p>
                  <p><strong>Item:</strong> {bookingItem.variety} ({bookingItem.crop})</p>
                  <p><strong>Quantity:</strong> {bookingFormData.quantityRequired} {bookingItem.unit}</p>
                  <p><strong>Estimated Amount:</strong> {bookingItem.unitPrice}</p>
                  <p><strong>Pickup Location:</strong> Instructional Seed Farm, KVK Malangpora Pulwama</p>
                </div>
                <p className="text-xs text-stone-600">
                  Our Farm Officer will verify stock allotment and SMS you within 24 hours. Please bring your Aadhaar / Kisan card.
                </p>
                <button
                  onClick={closeBookingModal}
                  className="w-full py-2.5 rounded-lg bg-emerald-700 text-white text-xs font-bold hover:bg-emerald-800 transition"
                >
                  Close &amp; Return to Portal
                </button>
              </div>
            ) : (
              <form onSubmit={handleBookingSubmit} className="p-5 space-y-3.5">
                <div className="p-3 rounded-lg bg-emerald-50 text-xs text-emerald-900 border border-emerald-200 flex justify-between items-center">
                  <span>Unit Price: <strong>{bookingItem.unitPrice}</strong></span>
                  <span>Available on Farm: <strong>{bookingItem.availableQty}</strong></span>
                </div>

                <div>
                  <label className="block text-xs font-bold text-stone-700 mb-1">
                    Farmer's Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Enter your name"
                    value={bookingFormData.farmerName}
                    onChange={(e) => setBookingFormData({ ...bookingFormData, farmerName: e.target.value })}
                    className="w-full px-3 py-2 text-xs sm:text-sm border border-stone-300 rounded-lg focus:ring-2 focus:ring-emerald-600 focus:outline-hidden"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-stone-700 mb-1">
                      Mobile Number (for SMS) *
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="e.g. 9797XXXXXX"
                      value={bookingFormData.phone}
                      onChange={(e) => setBookingFormData({ ...bookingFormData, phone: e.target.value })}
                      className="w-full px-3 py-2 text-xs sm:text-sm border border-stone-300 rounded-lg focus:ring-2 focus:ring-emerald-600 focus:outline-hidden"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-stone-700 mb-1">
                      Quantity Required ({bookingItem.unit}) *
                    </label>
                    <input
                      type="number"
                      min="1"
                      required
                      value={bookingFormData.quantityRequired}
                      onChange={(e) => setBookingFormData({ ...bookingFormData, quantityRequired: e.target.value })}
                      className="w-full px-3 py-2 text-xs sm:text-sm border border-stone-300 rounded-lg focus:ring-2 focus:ring-emerald-600 focus:outline-hidden"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-stone-700 mb-1">
                      Tehsil (District Pulwama) *
                    </label>
                    <select
                      value={bookingFormData.tehsil}
                      onChange={(e) => setBookingFormData({ ...bookingFormData, tehsil: e.target.value })}
                      className="w-full px-3 py-2 text-xs sm:text-sm border border-stone-300 rounded-lg focus:ring-2 focus:ring-emerald-600 focus:outline-hidden bg-white"
                    >
                      {PULWAMA_TEHSILS.map((t) => (
                        <option key={t} value={t}>{t}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-stone-700 mb-1">
                      Village / Locality *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Pampore, Malangpora, Ladoo"
                      value={bookingFormData.village}
                      onChange={(e) => setBookingFormData({ ...bookingFormData, village: e.target.value })}
                      className="w-full px-3 py-2 text-xs sm:text-sm border border-stone-300 rounded-lg focus:ring-2 focus:ring-emerald-600 focus:outline-hidden"
                    />
                  </div>
                </div>

                <div className="pt-2 flex items-center justify-end gap-2">
                  <button
                    type="button"
                    onClick={closeBookingModal}
                    className="px-4 py-2 text-xs font-semibold text-stone-600 hover:text-stone-800"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 text-xs font-bold bg-emerald-700 hover:bg-emerald-800 text-white rounded-lg transition shadow-sm"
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
