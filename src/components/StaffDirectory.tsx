import React, { useState } from 'react';
import {
  Users,
  Mail,
  Phone,
  GraduationCap,
  Award,
  Search,
  CheckCircle,
  Building2
} from 'lucide-react';
import { STAFF_MEMBERS, KVK_INFO } from '../data/kvkData';

export const StaffDirectory: React.FC = () => {
  const [filterDiscipline, setFilterDiscipline] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const disciplines = ['All', 'Horticulture', 'Plant Protection', 'Soil Science', 'Agronomy', 'Animal Science', 'Farm & Lab'];

  const filteredStaff = STAFF_MEMBERS.filter((s) => {
    const matchesDiscipline =
      filterDiscipline === 'All' ||
      s.discipline.toLowerCase().includes(filterDiscipline.toLowerCase()) ||
      s.designation.toLowerCase().includes(filterDiscipline.toLowerCase());
    const matchesSearch =
      s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.specialization.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.discipline.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesDiscipline && matchesSearch;
  });

  return (
    <div className="w-full bg-white rounded-xl shadow-md border border-stone-200 overflow-hidden">
      {/* Header */}
      <div className="bg-emerald-900 text-white p-4 sm:p-5 flex flex-wrap items-center justify-between gap-3">
        <div className="space-y-0.5">
          <div className="flex items-center gap-2">
            <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-amber-400 text-stone-900 uppercase">
              Scientific &amp; Technical Cadre
            </span>
            <span className="text-xs text-emerald-200">
              KVK Malangpora, Pulwama
            </span>
          </div>
          <h3 className="text-lg sm:text-xl font-bold flex items-center gap-2">
            <Users className="w-5 h-5 text-amber-400" />
            <span>Faculty &amp; Staff Directory</span>
          </h3>
          <p className="text-xs text-emerald-100">
            Dedicated Subject Matter Specialists and technical officers providing research-backed farm guidance.
          </p>
        </div>

        <div className="flex items-center gap-2 text-xs bg-emerald-950/70 px-3 py-1.5 rounded-lg border border-emerald-700">
          <Building2 className="w-3.5 h-3.5 text-amber-400" />
          <span>Directorate of Extension, SKUAST-K Shalimar</span>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="p-4 sm:p-5 bg-stone-50 border-b border-stone-200 space-y-3">
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
          <div className="relative max-w-sm w-full">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-stone-400" />
            <input
              type="text"
              placeholder="Search faculty name, discipline, or field..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-3 py-2 text-xs sm:text-sm bg-white rounded-lg border border-stone-300 focus:outline-hidden focus:ring-2 focus:ring-emerald-600"
            />
          </div>

          <div className="flex flex-wrap gap-1">
            {disciplines.map((d) => (
              <button
                key={d}
                onClick={() => setFilterDiscipline(d)}
                className={`px-3 py-1 rounded-full text-xs font-semibold transition ${
                  filterDiscipline === d
                    ? 'bg-emerald-800 text-white shadow-xs'
                    : 'bg-white hover:bg-stone-200 text-stone-700 border border-stone-200'
                }`}
              >
                {d}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Staff Grid */}
      <div className="p-4 sm:p-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {filteredStaff.map((member) => (
          <div
            key={member.id}
            className="rounded-xl border border-stone-200 bg-white p-4 flex flex-col justify-between space-y-3 hover:border-emerald-600 transition hover:shadow-md"
          >
            <div className="space-y-3">
              {/* Photo & Role Tag */}
              <div className="flex items-center gap-3">
                <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-[#4e8f17] shrink-0 shadow-xs bg-emerald-50 flex items-center justify-center">
                  {member.photoUrl ? (
                    <img
                      src={member.photoUrl}
                      alt={member.name}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <span className="text-sm font-extrabold text-[#3d7310]">
                      {member.name
                        .replace(/^(Dr\.|Er\.|Mr\.|Ms\.)\s*/i, '')
                        .split(' ')
                        .slice(0, 2)
                        .map((n) => n[0])
                        .join('')}
                    </span>
                  )}
                </div>
                <div className="space-y-0.5">
                  <h4 className="text-sm font-extrabold text-stone-900 leading-tight">
                    {member.name}
                  </h4>
                  <p className="text-[11px] font-bold text-emerald-800 leading-tight">
                    {member.designation}
                  </p>
                  <p className="text-[10px] text-stone-500 font-medium">
                    {member.discipline}
                  </p>
                </div>
              </div>

              {/* Qualification & Specialization */}
              <div className="space-y-1.5 text-xs text-stone-700 pt-1">
                <div className="flex items-center gap-1.5 text-[11px] text-stone-600">
                  <GraduationCap className="w-3.5 h-3.5 text-emerald-700 shrink-0" />
                  <span className="truncate">{member.qualification}</span>
                </div>

                <div className="bg-stone-50 p-2.5 rounded-lg border border-stone-200 text-[11px] leading-relaxed text-stone-600">
                  <strong className="text-stone-900 block text-[10px] uppercase font-bold text-emerald-900">
                    Specialization &amp; Expertise:
                  </strong>
                  {member.specialization}
                </div>
              </div>
            </div>

            {/* Contact links */}
            <div className="pt-2 border-t border-stone-200 space-y-1 text-xs">
              <a
                href={`mailto:${member.email}`}
                className="flex items-center gap-1.5 text-emerald-800 hover:text-emerald-950 truncate font-medium text-[11px]"
              >
                <Mail className="w-3 h-3 text-emerald-700 shrink-0" />
                <span className="truncate">{member.email}</span>
              </a>

              {member.phone && (
                <a
                  href={`tel:${member.phone}`}
                  className="flex items-center gap-1.5 text-stone-700 hover:text-emerald-800 text-[11px]"
                >
                  <Phone className="w-3 h-3 text-emerald-700 shrink-0" />
                  <span>{member.phone}</span>
                </a>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Footer Info */}
      <div className="p-3 bg-stone-100 text-stone-600 text-xs text-center border-t border-stone-200">
        To arrange on-farm diagnostic visits or institutional consultations, please contact the Office of Programme Coordinator at <strong className="text-emerald-900">{KVK_INFO.email}</strong> or call <strong className="text-emerald-900">{KVK_INFO.phone}</strong>.
      </div>
    </div>
  );
};
