import React from 'react';
import { FileText, Download, Calendar, CheckCircle2 } from 'lucide-react';
import { KVK_INFO } from '../data/kvkData';
import { useKvkCms, PublicationItem } from '../context/KvkCmsContext';

export const ReportsSection: React.FC = () => {
  const { publications, siteConfig } = useKvkCms();

  const handleDownloadReport = (rep: PublicationItem) => {
    const content = `KRISHI VIGYAN KENDRA PULWAMA (${siteConfig.shortName})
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
${siteConfig.address}
Phone: ${siteConfig.phone} / ${siteConfig.mobile}
Email: ${siteConfig.email}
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
    <div className="w-full glass-card overflow-hidden">
      <div className="h-1 w-full bg-gradient-to-r from-emerald-500 to-sky-500" />
      <div className="p-5 sm:p-7 border-b border-slate-200/80">
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-emerald-600">
          <FileText className="w-4 h-4" />
          <span>Reports &amp; Proceedings</span>
        </div>
        <h3 className="text-2xl sm:text-3xl font-bold section-title mt-1">
          SAC Proceedings, Annual Progress Reports &amp; Action Plans
        </h3>
        <p className="text-xs sm:text-sm text-slate-600 mt-1.5 max-w-3xl">
          Official institutional reports submitted to SKUAST-Kashmir Directorate of Extension and ICAR-ATARI Zone-I, Ludhiana.
        </p>
      </div>

      <div className="p-5 sm:p-7 space-y-4">
        {publications.map((rep) => (
          <div
            key={rep.id}
            className="border border-slate-200/80 rounded-2xl p-5 bg-white/85 hover:border-emerald-300 transition-colors space-y-3"
          >
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-xs text-slate-500">
                  <span className="font-semibold text-emerald-700">{rep.category}</span>
                  <span aria-hidden="true">·</span>
                  <span className="inline-flex items-center gap-1 tabular-nums">
                    <Calendar className="w-3.5 h-3.5 text-sky-600" />
                    {rep.date}
                  </span>
                </div>
                <h4 className="text-base font-bold text-slate-900">{rep.title}</h4>
              </div>

              <button
                type="button"
                onClick={() => handleDownloadReport(rep)}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-gradient-to-r from-emerald-600 to-sky-600 hover:from-emerald-500 hover:to-sky-500 text-white text-xs font-semibold transition-all whitespace-nowrap shrink-0 shadow-xs"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Download Summary</span>
              </button>
            </div>

            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{rep.summary}</p>

            {rep.highlights.length > 0 && (
              <ul className="space-y-1.5 pt-1">
                {rep.highlights.map((item, idx) => (
                  <li key={`${rep.id}-hl-${idx}`} className="flex items-start gap-2 text-xs text-slate-700">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};
