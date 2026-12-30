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
  AlertTriangle,
} from 'lucide-react';
import { doc, setDoc, serverTimestamp } from 'firebase/firestore';
import { db, isQuotaExceededError } from '../firebase';
import { PULWAMA_TEHSILS } from '../data/kvkData';
import { useKvkCms } from '../context/KvkCmsContext';

const EMAIL_PATTERN = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;

function buildMailtoHref(
  recipient: string,
  data: { name: string; phone: string; email: string; tehsil: string; subject: string; message: string },
  refId?: string
): string {
  const cleanRecipient = recipient.trim() || 'pcpulwama@gmail.com';
  const mailSubject = `[KVK Inquiry${refId ? ` #${refId}` : ''}] ${data.subject.trim()}`;
  const mailBody = [
    `Name: ${data.name.trim()}`,
    `Mobile: ${data.phone.trim()}`,
    data.email.trim() ? `Email: ${data.email.trim()}` : null,
    `Tehsil: ${data.tehsil.trim()}`,
    refId ? `Reference ID: ${refId}` : null,
    '',
    data.message.trim(),
  ]
    .filter((line): line is string => line !== null)
    .join('\n');
  return `mailto:${encodeURIComponent(cleanRecipient)}?subject=${encodeURIComponent(
    mailSubject
  )}&body=${encodeURIComponent(mailBody)}`;
}

function generateInquiryId(): string {
  const rand =
    typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
      ? crypto.randomUUID().replace(/-/g, '').slice(0, 8)
      : Math.random().toString(36).slice(2, 10);
  return `inq-${Date.now()}-${rand}`;
}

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
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(null);

    const name = formData.name.trim().slice(0, 120);
    const phone = formData.phone.trim().slice(0, 40);
    const email = formData.email.trim().slice(0, 120);
    const tehsil = (formData.tehsil || PULWAMA_TEHSILS[0]).trim().slice(0, 80);
    const subject = formData.subject.trim().slice(0, 180);
    const message = formData.message.trim().slice(0, 2000);

    if (name.length < 2) {
      setSubmitError('Please enter your full name (at least 2 characters).');
      return;
    }
    if (phone.length < 5) {
      setSubmitError('Please enter a valid mobile or phone number.');
      return;
    }
    if (email.length > 0 && !EMAIL_PATTERN.test(email)) {
      setSubmitError('Please enter a valid email address or leave the email field blank.');
      return;
    }
    if (subject.length < 2) {
      setSubmitError('Please enter a subject for your inquiry.');
      return;
    }
    if (message.length < 5) {
      setSubmitError('Please write a brief message or feedback (at least 5 characters).');
      return;
    }

    const inquiryId = generateInquiryId();
    setIsSubmitting(true);
    try {
      await setDoc(doc(db, 'inquiries', inquiryId), {
        name,
        phone,
        email,
        tehsil,
        subject,
        message,
        status: 'New',
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
      setSubmittedRef(inquiryId);
    } catch (err) {
      if (isQuotaExceededError(err)) {
        setSubmitError(
          `Our online correspondence register has temporarily reached its daily database limit. Please send your inquiry directly to ${siteConfig.email} using the button below.`
        );
      } else {
        setSubmitError(
          `Could not submit your inquiry right now. Please try again or email ${siteConfig.email} directly.`
        );
      }
    } finally {
      setIsSubmitting(false);
    }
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
              Saved directly to the KVK Pulwama correspondence register for review by the office.
            </p>
          </div>

          {submittedRef ? (
            <div className="p-6 rounded-2xl bg-emerald-50/90 border border-emerald-200 text-center space-y-3">
              <CheckCircle className="w-12 h-12 text-emerald-600 mx-auto" />
              <h5 className="text-base font-bold text-slate-900">
                Inquiry Recorded Successfully!
              </h5>
              <p className="text-xs text-slate-600 max-w-sm mx-auto leading-relaxed">
                Thank you, <strong>{formData.name.trim()}</strong>. Your message has been saved in the KVK Pulwama official correspondence register for review by the Programme Coordinator&apos;s office.
              </p>
              <div className="inline-block px-3 py-1 rounded-lg bg-white border border-emerald-200 text-[11px] font-semibold text-emerald-900">
                Reference ID: <span className="font-mono">{submittedRef}</span>
              </div>
              <div className="flex flex-wrap items-center justify-center gap-2.5 pt-2">
                <a
                  href={buildMailtoHref(siteConfig.email, formData, submittedRef)}
                  className="px-4 py-2 text-xs font-semibold bg-white border border-emerald-300 text-emerald-800 rounded-xl hover:bg-emerald-100/70 transition-all inline-flex items-center gap-1.5"
                >
                  <Mail className="w-3.5 h-3.5" />
                  <span>Also Email Copy</span>
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setSubmittedRef(null);
                    setSubmitError(null);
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
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-3 text-xs sm:text-sm">
              {submitError && (
                <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs text-red-900 space-y-2">
                  <div className="flex items-start gap-2">
                    <AlertTriangle className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
                    <span>{submitError}</span>
                  </div>
                  <a
                    href={buildMailtoHref(siteConfig.email, formData)}
                    className="inline-flex items-center gap-1.5 font-semibold text-red-800 underline hover:text-red-950"
                  >
                    <Mail className="w-3.5 h-3.5" />
                    <span>Send via Email App to {siteConfig.email}</span>
                  </a>
                </div>
              )}

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Full Name *
                </label>
                <input
                  type="text"
                  required
                  minLength={2}
                  maxLength={120}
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
                    minLength={5}
                    maxLength={40}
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
                    maxLength={120}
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
                    minLength={2}
                    maxLength={180}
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
                  minLength={5}
                  maxLength={2000}
                  placeholder="Write your query or feedback here..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full px-3 py-2 bg-white border border-slate-300 rounded-xl focus:ring-2 focus:ring-emerald-600 focus:outline-hidden"
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-2.5 rounded-xl bg-gradient-to-r from-emerald-600 to-sky-600 hover:from-emerald-500 hover:to-sky-500 disabled:opacity-60 text-white text-xs sm:text-sm font-semibold flex items-center justify-center gap-2 transition-all shadow-sm"
              >
                <Send className="w-4 h-4" />
                <span>{isSubmitting ? 'Submitting Inquiry...' : 'Submit Official Inquiry'}</span>
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
