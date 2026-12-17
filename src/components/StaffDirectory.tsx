import React, { useState } from 'react';
import {
  Users,
  Mail,
  Phone,
  GraduationCap,
  Search,
  Building2,
} from 'lucide-react';
import { useKvkCms } from '../context/KvkCmsContext';

export const StaffDirectory: React.FC = () => {
  const { staffMembers, siteConfig } = useKvkCms();
  const [filterDiscipline, setFilterDiscipline] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const disciplines = [
    'All',
    'Horticulture',
    'Plant Protection',
    'Soil Science',
    'Agronomy',
    'Animal Science',
    'Farm & Lab',
  ];

  const filteredStaff = staffMembers.filter((s) => {
    const matchesDiscipline =
      filterDiscipline === 'All' ||
      s.discipline.toLowerCase().includes(filterDiscipline.toLowerCase()) ||
      s.designation.toLowerCase().includes(filterDiscipline.toLowerCase()) ||
      (filterDiscipline === 'Farm & Lab' &&
        (s.discipline.toLowerCase().includes('farm') ||
          s.discipline.toLowerCase().includes('lab') ||
          s.designation.toLowerCase().includes('lab')));
    const matchesSearch =
      s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.specialization.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.discipline.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesDiscipline && matchesSearch;
  });

  return (
    <div className="w-full glass-card overflow-hidden">
      <div className="h-1 w-full bg-gradient-to-r from-emerald-500 to-sky-500" />

      {/* Header */}
      <div className="p-5 sm:p-7 border-b border-slate-200/80 flex flex-wrap items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="font-semibold uppercase tracking-wider text-emerald-600">
              Scientific &amp; Technical Cadre
            </span>
            <span className="text-slate-300" aria-hidden="true">·</span>
            <span className="text-slate-500">
              {siteConfig.shortName}, Pulwama
            </span>
          </div>
          <h3 className="text-2xl sm:text-3xl font-bold section-title flex items-center gap-2">
            <Users className="w-6 h-6 text-emerald-600 shrink-0" />
            <span>Faculty &amp; Staff Directory</span>
          </h3>
          <p className="text-xs sm:text-sm text-slate-600">
            Dedicated Subject Matter Specialists and technical officers providing research-backed farm guidance.
          </p>
        </div>

        <div className="flex items-center gap-2 text-xs bg-white/85 px-3.5 py-2 rounded-xl border border-slate-200/80 text-slate-700">
          <Building2 className="w-4 h-4 text-sky-600 shrink-0" />
          <span>Directorate of Extension, SKUAST-K Shalimar</span>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="px-5 sm:px-7 py-4 bg-slate-50/70 border-b border-slate-200/80">
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
          <div className="relative max-w-sm w-full">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Search faculty name, discipline, or field..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-3 py-2 text-xs sm:text-sm bg-white rounded-xl border border-slate-300 focus:outline-hidden focus:ring-2 focus:ring-emerald-600"
            />
          </div>

          <div className="flex flex-wrap gap-1.5">
            {disciplines.map((d) => (
              <button
                key={d}
                type="button"
                onClick={() => setFilterDiscipline(d)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                  filterDiscipline === d
                    ? 'bg-gradient-to-r from-emerald-600 to-sky-600 text-white shadow-xs'
                    : 'bg-white hover:bg-slate-100 text-slate-700 border border-slate-200'
                }`}
              >
                {d}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Staff Grid */}
      <div className="p-5 sm:p-7 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {filteredStaff.map((member) => (
          <div
            key={member.id}
            className="rounded-2xl border border-slate-200/80 bg-white/85 p-4 flex flex-col justify-between space-y-3 hover:border-emerald-300 transition-all hover:shadow-md"
          >
            <div className="space-y-3">
              {/* Photo & Role Tag */}
              <div className="flex items-center gap-3">
                <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-emerald-500/40 shrink-0 shadow-xs bg-emerald-50 flex items-center justify-center">
                  {member.photoUrl ? (
                    <img
                      src={member.photoUrl}
                      alt={member.name}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <span className="text-sm font-bold text-emerald-700">
                      {member.name
                        .replace(/^(Dr\.|Er\.|Mr\.|Ms\.)\s*/i, '')
                        .split(' ')
                        .slice(0, 2)
                        .map((n) => n[0])
                        .join('')}
                    </span>
                  )}
                </div>
                <div className="space-y-0.5 min-w-0">
                  <h4 className="text-sm font-bold text-slate-900 leading-tight">
                    {member.name}
                  </h4>
                  <p className="text-[11px] font-semibold text-emerald-700 leading-tight">
                    {member.designation}
                  </p>
                  <p className="text-[10px] text-slate-500 font-medium">
                    {member.discipline}
                  </p>
                </div>
              </div>

              {/* Qualification & Specialization */}
              <div className="space-y-2 text-xs text-slate-700 pt-1">
                <div className="flex items-center gap-1.5 text-[11px] text-slate-600">
                  <GraduationCap className="w-3.5 h-3.5 text-sky-600 shrink-0" />
                  <span className="truncate">{member.qualification}</span>
                </div>

                <div className="bg-slate-50/90 p-2.5 rounded-xl border border-slate-200/80 text-[11px] leading-relaxed text-slate-600">
                  <strong className="block text-[10px] uppercase font-bold text-emerald-800 mb-0.5">
                    Specialization &amp; Expertise:
                  </strong>
                  {member.specialization}
                </div>
              </div>
            </div>

            {/* Contact links */}
            <div className="pt-2 border-t border-slate-200/80 space-y-1 text-xs">
              <a
                href={`mailto:${member.email}`}
                className="flex items-center gap-1.5 text-emerald-700 hover:text-sky-700 truncate font-medium text-[11px]"
              >
                <Mail className="w-3 h-3 shrink-0" />
                <span className="truncate">{member.email}</span>
              </a>

              {member.phone && (
                <a
                  href={`tel:${member.phone}`}
                  className="flex items-center gap-1.5 text-slate-600 hover:text-emerald-700 text-[11px] tabular-nums"
                >
                  <Phone className="w-3 h-3 text-sky-600 shrink-0" />
                  <span>{member.phone}</span>
                </a>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Footer Info */}
      <div className="p-3.5 bg-slate-100/80 text-slate-600 text-xs text-center border-t border-slate-200/80">
        To arrange on-farm diagnostic visits or institutional consultations, please contact the Office of Programme Coordinator at{' '}
        <strong className="text-emerald-800">{siteConfig.email}</strong> or call{' '}
        <strong className="text-emerald-800 tabular-nums">{siteConfig.phone}</strong>.
      </div>
    </div>
  );
};
