import React, { useState } from 'react';
import {
  Calendar,
  Users,
  Clock,
  MapPin,
  CheckCircle2,
  FileBadge,
  Sparkles,
  X,
  Phone
} from 'lucide-react';
import { TRAINING_PROGRAMS, PULWAMA_TEHSILS } from '../data/kvkData';
import { TrainingProgram } from '../types/kvk';

export const TrainingsSection: React.FC = () => {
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

  const filtered = TRAINING_PROGRAMS.filter((t) => {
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
    <div className="w-full bg-white rounded-xl shadow-md border border-stone-200 overflow-hidden">
      {/* Header */}
      <div className="bg-emerald-900 text-white p-4 sm:p-5 flex flex-wrap items-center justify-between gap-3">
        <div className="space-y-0.5">
          <div className="flex items-center gap-2">
            <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-amber-400 text-stone-900 uppercase">
              Capacity Building &amp; Skill Development
            </span>
            <span className="text-xs text-emerald-200">
              ARYA &amp; Extension Division
            </span>
          </div>
          <h3 className="text-lg sm:text-xl font-bold flex items-center gap-2">
            <Calendar className="w-5 h-5 text-amber-400" />
            <span>KVK Pulwama Vocational Training Calendar 2026</span>
          </h3>
          <p className="text-xs text-emerald-100">
            Empowering rural youth, progressive farmers, and women self-help groups with hands-on agricultural skill development.
          </p>
        </div>

        {/* Filter Pills */}
        <div className="flex flex-wrap gap-1 bg-emerald-950/70 p-1 rounded-lg border border-emerald-700">
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => setSelectedCategory(c)}
              className={`px-2.5 py-1 text-xs font-semibold rounded-md transition ${
                selectedCategory === c
                  ? 'bg-amber-400 text-stone-900 font-bold'
                  : 'text-emerald-100 hover:text-white'
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      {/* Grid of Trainings */}
      <div className="p-4 sm:p-6 grid grid-cols-1 md:grid-cols-2 gap-4">
        {filtered.map((item) => (
          <div
            key={item.id}
            className="rounded-xl border border-stone-200 hover:border-emerald-600 bg-stone-50/50 p-4 sm:p-5 transition flex flex-col justify-between space-y-3 hover:shadow-sm"
          >
            <div className="space-y-2">
              <div className="flex items-center justify-between gap-2">
                <span className="px-2 py-0.5 text-[10px] font-bold rounded-md bg-emerald-100 text-emerald-900 border border-emerald-300 uppercase">
                  {item.category}
                </span>
                <span
                  className={`text-[11px] font-bold tabular-nums ${
                    item.status === 'Open'
                      ? 'text-[#1d6ef5]'
                      : item.status === 'Filling Fast'
                      ? 'text-amber-700'
                      : 'text-stone-500'
                  }`}
                >
                  {item.status} · {item.availableSeats} seats left
                </span>
              </div>

              <h4 className="text-sm sm:text-base font-extrabold text-stone-900 leading-snug">
                {item.title}
              </h4>

              <div className="space-y-1.5 text-xs text-stone-600 pt-1">
                <div className="flex items-center gap-2">
                  <Calendar className="w-3.5 h-3.5 text-emerald-700 shrink-0" />
                  <span>
                    <strong>{item.startDate}</strong> to <strong>{item.endDate}</strong> ({item.duration})
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <MapPin className="w-3.5 h-3.5 text-emerald-700 shrink-0" />
                  <span className="truncate">{item.venue}</span>
                </div>

                <div className="flex items-center gap-2">
                  <Users className="w-3.5 h-3.5 text-emerald-700 shrink-0" />
                  <span>Course Director: {item.coordinator}</span>
                </div>

                <div className="bg-white p-2 rounded border border-stone-200 text-[11px] text-stone-700 mt-2">
                  <strong className="text-stone-900">Eligibility:</strong> {item.eligibility}
                </div>
              </div>
            </div>

            {/* Action Bar */}
            <div className="pt-2 flex items-center justify-between border-t border-stone-200">
              <span className="text-[11px] text-emerald-800 font-semibold flex items-center gap-1">
                <FileBadge className="w-3.5 h-3.5" />
                Certificate Awarded by SKUAST-K
              </span>

              <button
                onClick={() => {
                  setRegisteringTraining(item);
                  setRegistrationSuccess(false);
                }}
                className="px-3.5 py-1.5 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold transition shadow-xs"
              >
                Register Seat
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Modal Registration */}
      {registeringTraining && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-950/70 backdrop-blur-xs">
          <div className="bg-white rounded-xl shadow-2xl max-w-lg w-full overflow-hidden border border-stone-300 animate-in fade-in zoom-in-95 duration-150">
            <div className="bg-emerald-900 text-white p-4 flex items-center justify-between">
              <div>
                <h4 className="text-base font-bold">Vocational Training Admission</h4>
                <p className="text-xs text-emerald-200 truncate max-w-sm">{registeringTraining.title}</p>
              </div>
              <button
                onClick={closeRegistration}
                className="p-1 rounded text-emerald-200 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {registrationSuccess ? (
              <div className="p-6 text-center space-y-4">
                <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h4 className="text-lg font-bold text-stone-900">
                  Seat Registration Confirmed!
                </h4>
                <div className="bg-stone-50 p-4 rounded-lg text-left text-xs space-y-1.5 border border-stone-200">
                  <p><strong>Registration ID:</strong> KVK-TR-2026-{Math.floor(1000 + Math.random() * 9000)}</p>
                  <p><strong>Trainee:</strong> {regForm.fullName} ({regForm.phone})</p>
                  <p><strong>Course:</strong> {registeringTraining.title}</p>
                  <p><strong>Schedule:</strong> {registeringTraining.startDate} at {registeringTraining.venue}</p>
                  <p><strong>Course Coordinator:</strong> {registeringTraining.coordinator}</p>
                </div>
                <p className="text-xs text-stone-600">
                  Please report to KVK Malangpora on the opening day at 9:30 AM with your photo ID and notebook. Training kit and working lunch are provided free of cost.
                </p>
                <button
                  onClick={closeRegistration}
                  className="w-full py-2.5 rounded-lg bg-emerald-700 text-white text-xs font-bold hover:bg-emerald-800 transition"
                >
                  Done &amp; Close
                </button>
              </div>
            ) : (
              <form onSubmit={handleRegisterSubmit} className="p-5 space-y-3">
                <div className="p-2.5 rounded-lg bg-emerald-50 text-xs text-emerald-900 border border-emerald-200">
                  Duration: <strong>{registeringTraining.duration}</strong> • Category: <strong>{registeringTraining.category}</strong>
                </div>

                <div>
                  <label className="block text-xs font-bold text-stone-700 mb-1">Full Name *</label>
                  <input
                    type="text"
                    required
                    placeholder="Enter candidate name"
                    value={regForm.fullName}
                    onChange={(e) => setRegForm({ ...regForm, fullName: e.target.value })}
                    className="w-full px-3 py-2 text-xs sm:text-sm border border-stone-300 rounded-lg focus:ring-2 focus:ring-emerald-600 focus:outline-hidden"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-stone-700 mb-1">Mobile Number *</label>
                    <input
                      type="tel"
                      required
                      placeholder="e.g. 9797XXXXXX"
                      value={regForm.phone}
                      onChange={(e) => setRegForm({ ...regForm, phone: e.target.value })}
                      className="w-full px-3 py-2 text-xs sm:text-sm border border-stone-300 rounded-lg focus:ring-2 focus:ring-emerald-600 focus:outline-hidden"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-stone-700 mb-1">Gender / Age</label>
                    <div className="flex gap-2">
                      <select
                        value={regForm.gender}
                        onChange={(e) => setRegForm({ ...regForm, gender: e.target.value })}
                        className="w-1/2 px-2 py-2 text-xs border border-stone-300 rounded-lg focus:outline-hidden bg-white"
                      >
                        <option value="Male">Male</option>
                        <option value="Female">Female</option>
                      </select>
                      <input
                        type="number"
                        placeholder="Age"
                        value={regForm.age}
                        onChange={(e) => setRegForm({ ...regForm, age: e.target.value })}
                        className="w-1/2 px-2 py-2 text-xs border border-stone-300 rounded-lg focus:outline-hidden"
                      />
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-stone-700 mb-1">Tehsil *</label>
                    <select
                      value={regForm.tehsil}
                      onChange={(e) => setRegForm({ ...regForm, tehsil: e.target.value })}
                      className="w-full px-3 py-2 text-xs border border-stone-300 rounded-lg focus:ring-2 focus:ring-emerald-600 focus:outline-hidden bg-white"
                    >
                      {PULWAMA_TEHSILS.map((t) => (
                        <option key={t} value={t}>{t}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-stone-700 mb-1">Village *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Malangpora, Tral, Pampore"
                      value={regForm.village}
                      onChange={(e) => setRegForm({ ...regForm, village: e.target.value })}
                      className="w-full px-3 py-2 text-xs border border-stone-300 rounded-lg focus:ring-2 focus:ring-emerald-600 focus:outline-hidden"
                    />
                  </div>
                </div>

                <div className="pt-2 flex items-center justify-end gap-2">
                  <button
                    type="button"
                    onClick={closeRegistration}
                    className="px-4 py-2 text-xs font-semibold text-stone-600"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 text-xs font-bold bg-emerald-700 hover:bg-emerald-800 text-white rounded-lg transition"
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
