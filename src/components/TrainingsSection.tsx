import React, { useState } from 'react';
import {
  Calendar,
  Users,
  MapPin,
  CheckCircle2,
  FileBadge,
  X,
} from 'lucide-react';
import { PULWAMA_TEHSILS } from '../data/kvkData';
import { TrainingProgram } from '../types/kvk';
import { useKvkCms } from '../context/KvkCmsContext';

export const TrainingsSection: React.FC = () => {
  const { trainings } = useKvkCms();
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [registeringTraining, setRegisteringTraining] = useState<TrainingProgram | null>(null);
  const [registrationSuccess, setRegistrationSuccess] = useState(false);
  const [regForm, setRegForm] = useState({
    fullName: '',
    phone: '',
    gender: 'Male',
    age: '28',
    education: '10th / 12th',
    tehsil: PULWAMA_TEHSILS[0],
    village: '',
    aadharLast4: '',
  });

  const categories = ['All', 'Farmers', 'Rural Youth', 'Women SHG', 'Extension Personnel'];

  const filtered = trainings.filter((t) => {
    if (selectedCategory === 'All') return true;
    return t.category === selectedCategory;
  });

  const handleRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!regForm.fullName || !regForm.phone) return;
    setRegistrationSuccess(true);
  };

  const closeRegistration = () => {
    setRegisteringTraining(null);
    setRegistrationSuccess(false);
    setRegForm({
      fullName: '',
      phone: '',
      gender: 'Male',
      age: '28',
      education: '10th / 12th',
      tehsil: PULWAMA_TEHSILS[0],
      village: '',
      aadharLast4: '',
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
              Capacity Building &amp; Skill Development
            </span>
            <span className="text-slate-300" aria-hidden="true">·</span>
            <span className="text-slate-500">
              ARYA &amp; Extension Division
            </span>
          </div>
          <h3 className="text-2xl sm:text-3xl font-bold section-title flex items-center gap-2">
            <Calendar className="w-6 h-6 text-emerald-600 shrink-0" />
            <span>KVK Pulwama Vocational Training Calendar</span>
          </h3>
          <p className="text-xs sm:text-sm text-slate-600">
            Empowering rural youth, progressive farmers, and women self-help groups with hands-on agricultural skill development.
          </p>
        </div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap gap-1.5 bg-slate-100/90 p-1.5 rounded-xl border border-slate-200/80">
          {categories.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setSelectedCategory(c)}
              className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-all ${
                selectedCategory === c
                  ? 'bg-gradient-to-r from-emerald-600 to-sky-600 text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-white/80'
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      {/* Grid of Trainings */}
      <div className="p-5 sm:p-7 grid grid-cols-1 md:grid-cols-2 gap-4">
        {filtered.map((item) => (
          <div
            key={item.id}
            className="rounded-2xl border border-slate-200/80 hover:border-emerald-300 bg-white/85 p-5 transition-all flex flex-col justify-between space-y-3 hover:shadow-md"
          >
            <div className="space-y-2.5">
              <div className="flex items-center justify-between gap-2 text-xs">
                <span className="font-semibold uppercase tracking-wide text-emerald-700">
                  {item.category}
                </span>
                <span
                  className={`font-semibold tabular-nums ${
                    item.status === 'Open'
                      ? 'text-sky-700'
                      : item.status === 'Filling Fast'
                      ? 'text-amber-700'
                      : 'text-slate-500'
                  }`}
                >
                  {item.status} · {item.availableSeats} seats left
                </span>
              </div>

              <h4 className="text-sm sm:text-base font-bold text-slate-900 leading-snug">
                {item.title}
              </h4>

              <div className="space-y-1.5 text-xs text-slate-600 pt-1">
                <div className="flex items-center gap-2">
                  <Calendar className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                  <span>
                    <strong className="text-slate-800">{item.startDate}</strong> to <strong className="text-slate-800">{item.endDate}</strong> ({item.duration})
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <MapPin className="w-3.5 h-3.5 text-sky-600 shrink-0" />
                  <span className="truncate">{item.venue}</span>
                </div>

                <div className="flex items-center gap-2">
                  <Users className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                  <span>Course Director: {item.coordinator}</span>
                </div>

                <div className="bg-slate-50/90 p-2.5 rounded-xl border border-slate-200/80 text-[11px] text-slate-700 mt-2">
                  <strong className="text-slate-900">Eligibility:</strong> {item.eligibility}
                </div>
              </div>
            </div>

            {/* Action Bar */}
            <div className="pt-3 flex items-center justify-between border-t border-slate-200/80">
              <span className="text-[11px] text-emerald-700 font-semibold flex items-center gap-1">
                <FileBadge className="w-3.5 h-3.5" />
                Certificate Awarded by SKUAST-K
              </span>

              <button
                type="button"
                onClick={() => {
                  setRegisteringTraining(item);
                  setRegistrationSuccess(false);
                }}
                className="px-4 py-1.5 rounded-lg bg-gradient-to-r from-emerald-600 to-sky-600 hover:from-emerald-500 hover:to-sky-500 text-white text-xs font-semibold transition-all shadow-xs"
              >
                Register Seat
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Modal Registration */}
      {registeringTraining && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
          <div className="bg-white rounded-2xl shadow-2xl max-w-lg w-full overflow-hidden border border-slate-200 animate-fade-up-soft">
            <div className="bg-gradient-to-r from-emerald-600 to-sky-600 text-white p-4 flex items-center justify-between">
              <div>
                <h4 className="text-base font-bold">Vocational Training Admission</h4>
                <p className="text-xs text-white/85 truncate max-w-sm">{registeringTraining.title}</p>
              </div>
              <button
                type="button"
                onClick={closeRegistration}
                className="p-1 rounded-lg text-white/80 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {registrationSuccess ? (
              <div className="p-6 text-center space-y-4">
                <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h4 className="text-lg font-bold text-slate-900">
                  Seat Registration Confirmed!
                </h4>
                <div className="bg-slate-50 p-4 rounded-xl text-left text-xs space-y-1.5 border border-slate-200">
                  <p><strong>Registration ID:</strong> KVK-TR-2026-{Math.floor(1000 + Math.random() * 9000)}</p>
                  <p><strong>Trainee:</strong> {regForm.fullName} ({regForm.phone})</p>
                  <p><strong>Course:</strong> {registeringTraining.title}</p>
                  <p><strong>Schedule:</strong> {registeringTraining.startDate} at {registeringTraining.venue}</p>
                  <p><strong>Course Coordinator:</strong> {registeringTraining.coordinator}</p>
                </div>
                <p className="text-xs text-slate-600">
                  Please report to KVK Malangpora on the opening day at 9:30 AM with your photo ID and notebook. Training kit and working lunch are provided free of cost.
                </p>
                <button
                  type="button"
                  onClick={closeRegistration}
                  className="w-full py-2.5 rounded-xl bg-gradient-to-r from-emerald-600 to-sky-600 text-white text-xs font-semibold hover:from-emerald-500 hover:to-sky-500 transition-all"
                >
                  Done &amp; Close
                </button>
              </div>
            ) : (
              <form onSubmit={handleRegisterSubmit} className="p-5 space-y-3">
                <div className="p-2.5 rounded-xl bg-emerald-50 text-xs text-emerald-900 border border-emerald-200">
                  Duration: <strong>{registeringTraining.duration}</strong> • Category: <strong>{registeringTraining.category}</strong>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Full Name *</label>
                  <input
                    type="text"
                    required
                    placeholder="Enter candidate name"
                    value={regForm.fullName}
                    onChange={(e) => setRegForm({ ...regForm, fullName: e.target.value })}
                    className="w-full px-3 py-2 text-xs sm:text-sm border border-slate-300 rounded-xl focus:ring-2 focus:ring-emerald-600 focus:outline-hidden"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Mobile Number *</label>
                    <input
                      type="tel"
                      required
                      placeholder="e.g. 9797XXXXXX"
                      value={regForm.phone}
                      onChange={(e) => setRegForm({ ...regForm, phone: e.target.value })}
                      className="w-full px-3 py-2 text-xs sm:text-sm border border-slate-300 rounded-xl focus:ring-2 focus:ring-emerald-600 focus:outline-hidden"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Gender / Age</label>
                    <div className="flex gap-2">
                      <select
                        value={regForm.gender}
                        onChange={(e) => setRegForm({ ...regForm, gender: e.target.value })}
                        className="w-1/2 px-2 py-2 text-xs border border-slate-300 rounded-xl focus:outline-hidden bg-white"
                      >
                        <option value="Male">Male</option>
                        <option value="Female">Female</option>
                      </select>
                      <input
                        type="number"
                        placeholder="Age"
                        value={regForm.age}
                        onChange={(e) => setRegForm({ ...regForm, age: e.target.value })}
                        className="w-1/2 px-2 py-2 text-xs border border-slate-300 rounded-xl focus:outline-hidden"
                      />
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Tehsil *</label>
                    <select
                      value={regForm.tehsil}
                      onChange={(e) => setRegForm({ ...regForm, tehsil: e.target.value })}
                      className="w-full px-3 py-2 text-xs border border-slate-300 rounded-xl focus:ring-2 focus:ring-emerald-600 focus:outline-hidden bg-white"
                    >
                      {PULWAMA_TEHSILS.map((t) => (
                        <option key={t} value={t}>{t}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Village *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Malangpora, Tral, Pampore"
                      value={regForm.village}
                      onChange={(e) => setRegForm({ ...regForm, village: e.target.value })}
                      className="w-full px-3 py-2 text-xs border border-slate-300 rounded-xl focus:ring-2 focus:ring-emerald-600 focus:outline-hidden"
                    />
                  </div>
                </div>

                <div className="pt-2 flex items-center justify-end gap-2">
                  <button
                    type="button"
                    onClick={closeRegistration}
                    className="px-4 py-2 text-xs font-semibold text-slate-600"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 text-xs font-semibold bg-gradient-to-r from-emerald-600 to-sky-600 hover:from-emerald-500 hover:to-sky-500 text-white rounded-xl transition-all"
                  >
                    Confirm Registration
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
