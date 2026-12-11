import React from 'react';
import { FileText, Download, Calendar, CheckCircle2 } from 'lucide-react';
import { KVK_INFO } from '../data/kvkData';

export const ReportsSection: React.FC = () => {
  const reports = [
    {
      id: 'rep-sac-28',
      title: 'Proceedings of 28th Scientific Advisory Committee (SAC) Meeting',
      date: '12 July 2025',
      category: 'SAC Proceedings',
      summary:
        'Comprehensive review of On-Farm Trials (OFT), Frontline Demonstrations (FLD), CFLD Oilseeds & Pulses, and approval of District Agricultural Action Plan 2025–26.',
      highlights: [
        '48,500+ farmers trained across District Pulwama blocks',
        'High-Density Apple Mother Block & GI Saffron rejuvenation review',
        'Convergence roadmap with Agriculture Production Deptt., Horticulture & Social Forestry',
      ],
    },
    {
      id: 'rep-apr-2025',
      title: 'Annual Progress Report (APR) — KVK Pulwama',
      date: '2025 – 2026',
      category: 'Annual Report',
      summary:
        'Detailed annual compilation of technology assessment, refinement, seed & planting material production, soil health testing, and DAMU agromet advisory outreach.',
      highlights: [
        '3,820+ Frontline Demonstrations across Saffron, Apple, Paddy SR-4 & Mustard',
        '21,400+ Soil Health Cards issued for Karewa and Valley soils',
        '1,650+ Quintals quality foundation seed produced at Malangpora Instructional Farm',
      ],
    },
    {
      id: 'rep-action-plan',
      title: 'District Action Plan & Vocational Training Calendar (2026)',
      date: 'April 2026 – March 2027',
      category: 'Action Plan',
      summary:
        'Approved technical workplan covering ARYA rural youth entrepreneurship, Women SHG mushroom enterprises, and Cluster Frontline Demonstrations.',
      highlights: [
        'CFLD target expansion in Pampore, Kakapora, Tral & Rajpora',
        'Specialized training modules on Apple Canopy Pruning & Apiculture',
        'Kisan Sarthi & mKisan ICT advisory synchronization',
      ],
    },
  ];

  const handleDownloadReport = (rep: (typeof reports)[number]) => {
    const content = `KRISHI VIGYAN KENDRA PULWAMA (MALANGPORA)
${KVK_INFO.affiliation}
${KVK_INFO.sponsor}
------------------------------------------------------------------------
DOCUMENT: ${rep.title}
DATE / PERIOD: ${rep.date}
CATEGORY: ${rep.category}
------------------------------------------------------------------------
SUMMARY:
${rep.summary}

KEY HIGHLIGHTS:
${rep.highlights.map((h, i) => `${i + 1}. ${h}`).join('\n')}

CONTACT:
${KVK_INFO.address}
Phone: ${KVK_INFO.phone} / ${KVK_INFO.mobile}
Email: ${KVK_INFO.email}
`;
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `KVK_Pulwama_${rep.id}.txt`;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="w-full bg-white rounded-lg border border-stone-200 overflow-hidden shadow-xs">
      <div className="bg-[#4e8f17] text-white p-5 sm:p-6">
        <h3 className="text-lg sm:text-xl font-bold flex items-center gap-2">
          <FileText className="w-5 h-5" />
          <span>SAC Proceedings, Annual Progress Reports &amp; Action Plans</span>
        </h3>
        <p className="text-xs sm:text-sm text-white/90 mt-1">
          Official institutional reports submitted to SKUAST-Kashmir Directorate of Extension and ICAR-ATARI Zone-I, Ludhiana.
        </p>
      </div>

      <div className="p-5 sm:p-6 space-y-5">
        {reports.map((rep) => (
          <div
            key={rep.id}
            className="border border-stone-200 rounded-md p-4 sm:p-5 bg-stone-50/50 space-y-3"
          >
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-xs text-stone-500">
                  <span className="font-semibold text-[#4e8f17]">{rep.category}</span>
                  <span aria-hidden="true">·</span>
                  <span className="inline-flex items-center gap-1 tabular-nums">
                    <Calendar className="w-3.5 h-3.5" />
                    {rep.date}
                  </span>
                </div>
                <h4 className="text-base font-bold text-stone-900">{rep.title}</h4>
              </div>

              <button
                type="button"
                onClick={() => handleDownloadReport(rep)}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-sm bg-[#1d6ef5] hover:bg-[#1557c8] text-white text-xs font-semibold transition-colors whitespace-nowrap shrink-0"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Download Summary</span>
              </button>
            </div>

            <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">{rep.summary}</p>

            <ul className="space-y-1.5 pt-1">
              {rep.highlights.map((item) => (
                <li key={item} className="flex items-start gap-2 text-xs text-stone-700">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#4e8f17] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
};
