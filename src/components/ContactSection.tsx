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
  ExternalLink
} from 'lucide-react';
import { KVK_INFO, PULWAMA_TEHSILS } from '../data/kvkData';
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
    <div className="w-full bg-white rounded-xl shadow-md border border-stone-200 overflow-hidden">
      {/* Header */}
      <div className="bg-emerald-900 text-white p-4 sm:p-5 flex flex-wrap items-center justify-between gap-3">
        <div className="space-y-0.5">
          <div className="flex items-center gap-2">
            <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-amber-400 text-stone-900 uppercase">
              Get in Touch
            </span>
            <span className="text-xs text-emerald-200">
              Campus &amp; Extension Desks
            </span>
          </div>
          <h3 className="text-lg sm:text-xl font-bold flex items-center gap-2">
            <Phone className="w-5 h-5 text-amber-400" />
            <span>Contact Krishi Vigyan Kendra Pulwama</span>
          </h3>
          <p className="text-xs text-emerald-100">
            Visit our instructional farm at Malangpora or get in touch for soil testing, seed availability, and scientific consultations.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-stone-200">
        
        {/* Left Column: Campus Info & Maps */}
        <div className="lg:col-span-6 p-4 sm:p-6 space-y-5 bg-stone-50">
          <div className="space-y-3">
            <h4 className="text-base font-extrabold text-stone-900 flex items-center gap-2">
              <Building className="w-5 h-5 text-emerald-700" />
              <span>Office of the Programme Coordinator</span>
            </h4>
            <p className="text-xs text-stone-600 leading-relaxed">
              {siteConfig.address}
            </p>
          </div>

          {/* Contact Details Card */}
          <div className="space-y-3 text-xs text-stone-700">
            <div className="flex items-start gap-3 p-3 bg-white rounded-lg border border-stone-200">
              <MapPin className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
              <div>
                <strong className="block text-stone-900 font-bold">Campus Location &amp; Farm:</strong>
                <span>Malangpora / ETC Road, ~10 km from Pulwama District HQ, 4 km from Awantipora National Highway (NH-44).</span>
              </div>
            </div>

            <div className="flex items-start gap-3 p-3 bg-white rounded-lg border border-stone-200">
              <Phone className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
              <div>
                <strong className="block text-stone-900 font-bold">Official Helplines:</strong>
                <div className="space-y-0.5 mt-0.5">
                  <p>Office Landline: <a href={`tel:${siteConfig.phone}`} className="text-emerald-800 font-bold hover:underline">{siteConfig.phone}</a></p>
                  <p>Head of KVK Mobile: <a href={`tel:${siteConfig.mobile}`} className="text-emerald-800 font-bold hover:underline">{siteConfig.mobile}</a></p>
                  <p>National Kisan Toll-Free: <strong className="text-stone-900">1800-180-1551</strong></p>
                </div>
              </div>
            </div>

            <div className="flex items-start gap-3 p-3 bg-white rounded-lg border border-stone-200">
              <Mail className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
              <div>
                <strong className="block text-stone-900 font-bold">Official Email Inquiries:</strong>
                <a href={`mailto:${siteConfig.email}`} className="text-emerald-800 font-bold hover:underline block">
                  {siteConfig.email}
                </a>
                <span className="text-[11px] text-stone-500">Alternate: {KVK_INFO.altEmail}</span>
              </div>
            </div>

            <div className="flex items-start gap-3 p-3 bg-white rounded-lg border border-stone-200">
              <Clock className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
              <div>
                <strong className="block text-stone-900 font-bold">Working Hours &amp; Public Visiting:</strong>
                <span>{siteConfig.hours}</span>
                <span className="text-[11px] text-stone-500 block">Soil Sample drop-off: 10:00 AM – 3:30 PM (Mon–Fri)</span>
              </div>
            </div>
          </div>

          {/* Interactive Directions Map Mockup */}
          <div className="rounded-xl overflow-hidden border border-stone-200 bg-stone-200 relative aspect-16/7 flex flex-col items-center justify-center text-center p-4">
            <Navigation className="w-8 h-8 text-emerald-800 mb-1" />
            <h5 className="text-xs font-bold text-stone-900">Malangpora Campus Route</h5>
            <p className="text-[11px] text-stone-600 max-w-sm">
              Accessible via Awantipora–Pulwama Road. Regular passenger buses &amp; cabs available from Pulwama Bus Stand and Awantipora junction.
            </p>
            <a
              href="https://maps.google.com/?q=Krishi+Vigyan+Kendra+Malangpora+Pulwama"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-800 text-white text-[11px] font-bold hover:bg-emerald-700 transition"
            >
              <span>View on Google Maps</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </div>

        {/* Right Column: Contact & Farmer Inquiry Form */}
        <div className="lg:col-span-6 p-4 sm:p-6 space-y-4">
          <div className="border-b border-stone-200 pb-2">
            <h4 className="text-base font-extrabold text-stone-900">
              Send an Official Inquiry or Feedback
            </h4>
            <p className="text-xs text-stone-500">
              Direct message forwarded to the Programme Coordinator's secretariat.
            </p>
          </div>

          {isSubmitted ? (
            <div className="p-6 rounded-xl bg-emerald-50 border border-emerald-300 text-center space-y-3">
              <CheckCircle className="w-12 h-12 text-emerald-700 mx-auto" />
              <h5 className="text-base font-bold text-stone-900">
                Message Sent Successfully!
              </h5>
              <p className="text-xs text-stone-600 max-w-sm mx-auto">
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
                className="px-4 py-2 text-xs font-bold bg-emerald-700 text-white rounded-lg hover:bg-emerald-800 transition"
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-3 text-xs sm:text-sm">
              <div>
                <label className="block text-xs font-bold text-stone-700 mb-1">
                  Full Name *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Tariq Ahmad"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-3 py-2 border border-stone-300 rounded-lg focus:ring-2 focus:ring-emerald-600 focus:outline-hidden"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-stone-700 mb-1">
                    Mobile Number *
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="9419XXXXXX"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full px-3 py-2 border border-stone-300 rounded-lg focus:ring-2 focus:ring-emerald-600 focus:outline-hidden"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-stone-700 mb-1">
                    Email Address
                  </label>
                  <input
                    type="email"
                    placeholder="name@example.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-3 py-2 border border-stone-300 rounded-lg focus:ring-2 focus:ring-emerald-600 focus:outline-hidden"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-stone-700 mb-1">
                    Tehsil
                  </label>
                  <select
                    value={formData.tehsil}
                    onChange={(e) => setFormData({ ...formData, tehsil: e.target.value })}
                    className="w-full px-3 py-2 border border-stone-300 rounded-lg focus:ring-2 focus:ring-emerald-600 focus:outline-hidden bg-white"
                  >
                    {PULWAMA_TEHSILS.map((t) => (
                      <option key={t} value={t}>{t}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-stone-700 mb-1">
                    Subject *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Saffron Corm availability / Soil testing"
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    className="w-full px-3 py-2 border border-stone-300 rounded-lg focus:ring-2 focus:ring-emerald-600 focus:outline-hidden"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-stone-700 mb-1">
                  Message / Details *
                </label>
                <textarea
                  rows={4}
                  required
                  placeholder="Write your query or feedback here..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full px-3 py-2 border border-stone-300 rounded-lg focus:ring-2 focus:ring-emerald-600 focus:outline-hidden"
                />
              </div>

              <button
                type="submit"
                className="w-full py-2.5 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white text-xs sm:text-sm font-bold flex items-center justify-center gap-2 transition shadow-sm"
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
