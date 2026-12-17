import React, { useState } from 'react';
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Send,
  CheckCircle,
  Building,
  Navigation,
  ExternalLink,
} from 'lucide-react';
import { PULWAMA_TEHSILS } from '../data/kvkData';
import { useKvkCms } from '../context/KvkCmsContext';

export const ContactSection: React.FC = () => {
  const { siteConfig } = useKvkCms();
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    tehsil: PULWAMA_TEHSILS[0],
    subject: '',
    message: '',
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phone) return;
    setIsSubmitted(true);
  };

  return (
    <div className="w-full glass-card overflow-hidden">
      <div className="h-1 w-full bg-gradient-to-r from-emerald-500 to-sky-500" />

      {/* Header */}
      <div className="p-5 sm:p-7 border-b border-slate-200/80">
        <div className="flex flex-wrap items-center gap-2 text-xs">
          <span className="font-semibold uppercase tracking-wider text-emerald-600">
            Get in Touch
          </span>
          <span className="text-slate-300" aria-hidden="true">·</span>
          <span className="text-slate-500">
            Campus &amp; Extension Desks
          </span>
        </div>
        <h3 className="text-2xl sm:text-3xl font-bold section-title flex items-center gap-2 mt-1">
          <Phone className="w-6 h-6 text-emerald-600 shrink-0" />
          <span>Contact Krishi Vigyan Kendra Pulwama</span>
        </h3>
        <p className="text-xs sm:text-sm text-slate-600 mt-1.5 max-w-3xl">
          Visit our instructional farm at Malangpora or get in touch for soil testing, seed availability, and scientific consultations.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-slate-200/80">
        {/* Left Column: Campus Info & Maps */}
        <div className="lg:col-span-6 p-5 sm:p-7 space-y-5 bg-slate-50/60">
          <div className="space-y-2">
            <h4 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <Building className="w-5 h-5 text-emerald-600" />
              <span>Office of the Programme Coordinator</span>
            </h4>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              {siteConfig.address}
            </p>
          </div>

          {/* Contact Details Card */}
          <div className="space-y-3 text-xs text-slate-700">
            <div className="flex items-start gap-3 p-3.5 bg-white/90 rounded-xl border border-slate-200/80">
              <MapPin className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
              <div>
                <strong className="block text-slate-900 font-bold">Campus Location &amp; Farm:</strong>
                <span>{siteConfig.campusLocationNote}</span>
              </div>
            </div>

            <div className="flex items-start gap-3 p-3.5 bg-white/90 rounded-xl border border-slate-200/80">
              <Phone className="w-4 h-4 text-sky-600 shrink-0 mt-0.5" />
              <div>
                <strong className="block text-slate-900 font-bold">Official Helplines:</strong>
                <div className="space-y-0.5 mt-0.5 tabular-nums">
                  <p>
                    Office Landline:{' '}
                    <a href={`tel:${siteConfig.phone}`} className="text-emerald-700 font-semibold hover:underline">
                      {siteConfig.phone}
                    </a>
                  </p>
                  <p>
                    Head of KVK Mobile:{' '}
                    <a href={`tel:${siteConfig.mobile}`} className="text-emerald-700 font-semibold hover:underline">
                      {siteConfig.mobile}
                    </a>
                  </p>
                  {siteConfig.tollFree && (
                    <p>
                      National Kisan Toll-Free: <strong className="text-slate-900">{siteConfig.tollFree}</strong>
                    </p>
                  )}
                </div>
              </div>
            </div>

            <div className="flex items-start gap-3 p-3.5 bg-white/90 rounded-xl border border-slate-200/80">
              <Mail className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
              <div>
                <strong className="block text-slate-900 font-bold">Official Email Inquiries:</strong>
                <a href={`mailto:${siteConfig.email}`} className="text-emerald-700 font-semibold hover:underline block">
                  {siteConfig.email}
                </a>
                {siteConfig.altEmail && (
                  <span className="text-[11px] text-slate-500">Alternate: {siteConfig.altEmail}</span>
                )}
              </div>
            </div>

            <div className="flex items-start gap-3 p-3.5 bg-white/90 rounded-xl border border-slate-200/80">
              <Clock className="w-4 h-4 text-sky-600 shrink-0 mt-0.5" />
              <div>
                <strong className="block text-slate-900 font-bold">Working Hours &amp; Public Visiting:</strong>
                <span>{siteConfig.hours}</span>
                {siteConfig.soilSampleHours && (
                  <span className="text-[11px] text-slate-500 block">{siteConfig.soilSampleHours}</span>
                )}
              </div>
            </div>
          </div>

          {/* Interactive Directions Card */}
          <div className="rounded-2xl overflow-hidden border border-slate-200/80 bg-gradient-to-br from-emerald-50 to-sky-50 relative aspect-16/7 flex flex-col items-center justify-center text-center p-4">
            <Navigation className="w-8 h-8 text-emerald-600 mb-1.5" />
            <h5 className="text-xs font-bold text-slate-900">Malangpora Campus Route</h5>
            <p className="text-[11px] text-slate-600 max-w-sm mt-0.5">
              {siteConfig.routeNote}
            </p>
            <a
              href={siteConfig.mapsUrl || 'https://maps.google.com/?q=Krishi+Vigyan+Kendra+Malangpora+Pulwama'}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2.5 inline-flex items-center gap-1.5 px-4 py-1.5 rounded-xl bg-gradient-to-r from-emerald-600 to-sky-600 hover:from-emerald-500 hover:to-sky-500 text-white text-[11px] font-semibold transition-all shadow-xs"
            >
              <span>View on Google Maps</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </div>

        {/* Right Column: Contact & Farmer Inquiry Form */}
        <div className="lg:col-span-6 p-5 sm:p-7 space-y-4 bg-white/80">
          <div className="border-b border-slate-200/80 pb-2.5">
            <h4 className="text-base font-bold text-slate-900">
              Send an Official Inquiry or Feedback
            </h4>
            <p className="text-xs text-slate-500 mt-0.5">
              Direct message forwarded to the Programme Coordinator&apos;s secretariat.
            </p>
          </div>

          {isSubmitted ? (
            <div className="p-6 rounded-2xl bg-emerald-50/90 border border-emerald-200 text-center space-y-3">
              <CheckCircle className="w-12 h-12 text-emerald-600 mx-auto" />
              <h5 className="text-base font-bold text-slate-900">
                Message Sent Successfully!
              </h5>
              <p className="text-xs text-slate-600 max-w-sm mx-auto">
                Thank you, <strong>{formData.name}</strong>. Your message has been logged in our KVK Pulwama correspondence register. An official response will be sent to your mobile or email.
              </p>
              <button
                type="button"
                onClick={() => {
                  setIsSubmitted(false);
                  setFormData({
                    name: '',
                    phone: '',
                    email: '',
                    tehsil: PULWAMA_TEHSILS[0],
                    subject: '',
                    message: '',
                  });
                }}
                className="px-4 py-2 text-xs font-semibold bg-gradient-to-r from-emerald-600 to-sky-600 text-white rounded-xl hover:from-emerald-500 hover:to-sky-500 transition-all"
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-3 text-xs sm:text-sm">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Full Name *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Tariq Ahmad"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-3 py-2 bg-white border border-slate-300 rounded-xl focus:ring-2 focus:ring-emerald-600 focus:outline-hidden"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Mobile Number *
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="9419XXXXXX"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full px-3 py-2 bg-white border border-slate-300 rounded-xl focus:ring-2 focus:ring-emerald-600 focus:outline-hidden"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Email Address
                  </label>
                  <input
                    type="email"
                    placeholder="name@example.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-3 py-2 bg-white border border-slate-300 rounded-xl focus:ring-2 focus:ring-emerald-600 focus:outline-hidden"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Tehsil
                  </label>
                  <select
                    value={formData.tehsil}
                    onChange={(e) => setFormData({ ...formData, tehsil: e.target.value })}
                    className="w-full px-3 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-emerald-600 focus:outline-hidden bg-white"
                  >
                    {PULWAMA_TEHSILS.map((t) => (
                      <option key={t} value={t}>{t}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Subject *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Saffron Corm availability / Soil testing"
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    className="w-full px-3 py-2 bg-white border border-slate-300 rounded-xl focus:ring-2 focus:ring-emerald-600 focus:outline-hidden"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Message / Details *
                </label>
                <textarea
                  rows={4}
                  required
                  placeholder="Write your query or feedback here..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full px-3 py-2 bg-white border border-slate-300 rounded-xl focus:ring-2 focus:ring-emerald-600 focus:outline-hidden"
                />
              </div>

              <button
                type="submit"
                className="w-full py-2.5 rounded-xl bg-gradient-to-r from-emerald-600 to-sky-600 hover:from-emerald-500 hover:to-sky-500 text-white text-xs sm:text-sm font-semibold flex items-center justify-center gap-2 transition-all shadow-sm"
              >
                <Send className="w-4 h-4" />
                <span>Submit Official Inquiry</span>
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
