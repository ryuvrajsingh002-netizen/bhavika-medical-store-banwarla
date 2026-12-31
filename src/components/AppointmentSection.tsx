import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  MessageCircle,
  Phone,
  CheckCircle2,
  AlertCircle,
  Box,
  Pill,
  Orbit,
} from 'lucide-react';
import { HealthcareScene3D, type SceneMode } from './HealthcareScene3D';
import { CLINIC_INFO, TIME_SLOTS, buildWhatsAppUrl } from '../data/clinicData';

interface FormState {
  fullName: string;
  mobile: string;
  date: string;
  timeSlot: string;
  reason: string;
}

const SCENE_PRESETS: { id: SceneMode; label: string; icon: typeof Box }[] = [
  { id: 'cross', label: 'Medical Cross', icon: Box },
  { id: 'capsules', label: 'Capsules', icon: Pill },
  { id: 'orbit', label: 'Care Orbit', icon: Orbit },
];

export const AppointmentSection: React.FC = () => {
  const [sceneMode, setSceneMode] = useState<SceneMode>('cross');
  const [form, setForm] = useState<FormState>({
    fullName: '',
    mobile: '',
    date: '',
    timeSlot: '',
    reason: '',
  });
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [preparedUrl, setPreparedUrl] = useState<string | null>(null);

  const todayStr = new Date().toISOString().split('T')[0];

  const validate = (): boolean => {
    const nextErrors: Partial<Record<keyof FormState, string>> = {};
    if (form.fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name.';
    }
    const cleanPhone = form.mobile.replace(/\D/g, '');
    if (!/^[6-9]\d{9}$/.test(cleanPhone) && cleanPhone.length !== 10) {
      nextErrors.mobile = 'Please enter a valid 10-digit mobile number.';
    }
    if (!form.date) {
      nextErrors.date = 'Please select an appointment date.';
    }
    if (!form.timeSlot) {
      nextErrors.timeSlot = 'Please select a preferred time slot.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const cleanPhone = form.mobile.replace(/\D/g, '');
    const lines = [
      'Namaste, I would like to request an appointment at Bhavika Healthcare & Medical Store, Banwarla.',
      '',
      `Name: ${form.fullName.trim()}`,
      `Mobile Number: ${cleanPhone}`,
      `Preferred Date: ${form.date}`,
      `Preferred Time: ${form.timeSlot}`,
    ];
    if (form.reason.trim()) {
      lines.push(`Reason for Visit: ${form.reason.trim()}`);
    }
    lines.push('', 'Please reply to confirm availability.');

    const url = buildWhatsAppUrl(lines.join('\n'));
    setPreparedUrl(url);

    // Trigger anchor click so it works smoothly across desktop/mobile browsers & iframes
    const link = document.createElement('a');
    link.href = url;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const updateField = <K extends keyof FormState>(field: K, value: FormState[K]) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (preparedUrl) setPreparedUrl(null);
  };

  return (
    <section
      id="appointment"
      className="editorial-panel relative overflow-hidden bg-[#071D2C] text-white border border-white/15 px-6 sm:px-10 lg:px-14 py-12 lg:py-16 shadow-[0_30px_80px_rgba(3,12,20,0.4)]"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
        {/* Left Column — Editorial Heading + Interactive 3D Healthcare Model */}
        <div className="lg:col-span-6 flex flex-col justify-between gap-6">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="flex items-center gap-4 text-[12px] tracking-[0.2em] text-[#EAE4D9]/80 mb-5">
              <span className="tabular-nums font-medium">05</span>
              <span className="h-[1px] w-12 bg-white/35" aria-hidden="true" />
              <span className="uppercase">Appointment Request</span>
            </div>

            <h2 className="font-serif text-[clamp(2.6rem,4.6vw,4.15rem)] leading-[0.98] font-normal text-white">
              <span className="block">Your Health Matters.</span>
              <span className="block italic text-[#F7F5EF]">Let&apos;s Connect.</span>
            </h2>

            <p className="mt-4 max-w-lg text-[15px] leading-relaxed text-[#EAE4D9]/82">
              Submit your visit request below to send your details directly on WhatsApp. Please
              note that your appointment is confirmed only after the clinic replies.
            </p>
          </motion.div>

          {/* Interactive Three.js 3D Medical Showcase with Compact Bottom Dock */}
          <div className="relative h-[300px] sm:h-[340px] w-full rounded-[26px] border border-white/15 bg-[radial-gradient(circle_at_50%_40%,#143952_0%,#0B2537_55%,#071D2C_100%)] overflow-hidden">
            <HealthcareScene3D mode={sceneMode} interactive />

            {/* Subtle top-left guidance text (no blur over WebGL) */}
            <p className="pointer-events-none absolute top-4 left-5 text-[11px] tracking-[0.14em] uppercase text-[#EAE4D9]/65">
              Drag to inspect 3D emblem
            </p>

            {/* Bottom Consolidated Control Dock (solid rgba surface — no backdrop-filter over WebGL) */}
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-1 rounded-full border border-white/20 bg-[#071D2C]/88 p-1">
              {SCENE_PRESETS.map((preset) => {
                const Icon = preset.icon;
                const active = sceneMode === preset.id;
                return (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => setSceneMode(preset.id)}
                    className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-[11px] font-semibold tracking-[0.04em] transition-colors whitespace-nowrap ${
                      active
                        ? 'bg-[#F7F5EF] text-[#071D2C]'
                        : 'text-[#EAE4D9]/80 hover:text-white'
                    }`}
                  >
                    <Icon className="h-3.5 w-3.5" />
                    <span>{preset.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-[13px] text-[#EAE4D9]/80">
            <span>Owner: {CLINIC_INFO.owner}</span>
            <span aria-hidden="true" className="text-white/30">
              ·
            </span>
            <a
              href={`tel:+91${CLINIC_INFO.phonePrimary}`}
              className="inline-flex items-center gap-1.5 text-[#6EAAA5] hover:text-white transition-colors"
            >
              <Phone className="h-3.5 w-3.5" />
              <span className="tabular-nums">{CLINIC_INFO.phonePrimary}</span>
            </a>
          </div>
        </div>

        {/* Right Column — Cream Rounded Appointment Booking Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-6 rounded-[28px] bg-[#F7F5EF] text-[#071D2C] p-6 sm:p-9 lg:p-10 shadow-[0_24px_60px_rgba(0,0,0,0.22)] flex flex-col justify-between"
        >
          <div>
            <div className="flex items-center justify-between gap-4 pb-5 border-b border-[#071D2C]/12">
              <div>
                <h3 className="font-serif text-3xl text-[#071D2C]">Book an Appointment</h3>
                <p className="mt-1 text-[13px] text-[#071D2C]/70">
                  अपॉइंटमेंट अनुरोध फॉर्म · WhatsApp पर भेजें
                </p>
              </div>
              <MessageCircle className="h-6 w-6 shrink-0 text-[#1E6685]" />
            </div>

            <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="appt-name"
                    className="block text-[12px] font-semibold tracking-[0.04em] text-[#071D2C] mb-1.5"
                  >
                    Full Name *
                  </label>
                  <input
                    id="appt-name"
                    type="text"
                    value={form.fullName}
                    onChange={(e) => updateField('fullName', e.target.value)}
                    placeholder="Enter your full name"
                    className="w-full rounded-xl border border-[#071D2C]/18 bg-white px-4 py-3 text-[14px] text-[#071D2C] placeholder:text-[#071D2C]/40 focus:border-[#1E6685] focus:outline-none"
                  />
                  {errors.fullName && (
                    <p className="mt-1 flex items-center gap-1 text-[12px] text-red-700">
                      <AlertCircle className="h-3.5 w-3.5" />
                      <span>{errors.fullName}</span>
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="appt-mobile"
                    className="block text-[12px] font-semibold tracking-[0.04em] text-[#071D2C] mb-1.5"
                  >
                    Mobile Number *
                  </label>
                  <input
                    id="appt-mobile"
                    type="tel"
                    inputMode="numeric"
                    maxLength={10}
                    value={form.mobile}
                    onChange={(e) => updateField('mobile', e.target.value.replace(/\D/g, ''))}
                    placeholder="10-digit mobile number"
                    className="w-full rounded-xl border border-[#071D2C]/18 bg-white px-4 py-3 text-[14px] text-[#071D2C] placeholder:text-[#071D2C]/40 tabular-nums focus:border-[#1E6685] focus:outline-none"
                  />
                  {errors.mobile && (
                    <p className="mt-1 flex items-center gap-1 text-[12px] text-red-700">
                      <AlertCircle className="h-3.5 w-3.5" />
                      <span>{errors.mobile}</span>
                    </p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="appt-date"
                    className="block text-[12px] font-semibold tracking-[0.04em] text-[#071D2C] mb-1.5"
                  >
                    Appointment Date *
                  </label>
                  <input
                    id="appt-date"
                    type="date"
                    min={todayStr}
                    value={form.date}
                    onChange={(e) => updateField('date', e.target.value)}
                    className="w-full rounded-xl border border-[#071D2C]/18 bg-white px-4 py-3 text-[14px] text-[#071D2C] focus:border-[#1E6685] focus:outline-none"
                  />
                  {errors.date && (
                    <p className="mt-1 flex items-center gap-1 text-[12px] text-red-700">
                      <AlertCircle className="h-3.5 w-3.5" />
                      <span>{errors.date}</span>
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="appt-time"
                    className="block text-[12px] font-semibold tracking-[0.04em] text-[#071D2C] mb-1.5"
                  >
                    Preferred Time *
                  </label>
                  <select
                    id="appt-time"
                    value={form.timeSlot}
                    onChange={(e) => updateField('timeSlot', e.target.value)}
                    className="w-full rounded-xl border border-[#071D2C]/18 bg-white px-4 py-3 text-[14px] text-[#071D2C] focus:border-[#1E6685] focus:outline-none"
                  >
                    <option value="">Select time slot</option>
                    {TIME_SLOTS.map((slot) => (
                      <option key={slot} value={slot}>
                        {slot}
                      </option>
                    ))}
                  </select>
                  {errors.timeSlot && (
                    <p className="mt-1 flex items-center gap-1 text-[12px] text-red-700">
                      <AlertCircle className="h-3.5 w-3.5" />
                      <span>{errors.timeSlot}</span>
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="appt-reason"
                  className="block text-[12px] font-semibold tracking-[0.04em] text-[#071D2C] mb-1.5"
                >
                  Reason for Visit
                </label>
                <textarea
                  id="appt-reason"
                  rows={3}
                  value={form.reason}
                  onChange={(e) => updateField('reason', e.target.value)}
                  placeholder="e.g., BP checking, blood sugar checking, medicine enquiry (optional)"
                  className="w-full rounded-xl border border-[#071D2C]/18 bg-white px-4 py-3 text-[14px] text-[#071D2C] placeholder:text-[#071D2C]/40 focus:border-[#1E6685] focus:outline-none resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full inline-flex items-center justify-between rounded-full bg-[#071D2C] pl-6 pr-2.5 py-2.5 text-[12px] font-semibold tracking-[0.1em] uppercase text-[#F7F5EF] hover:bg-[#1E6685] transition-colors"
              >
                <span>Book Your Appointment</span>
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#F7F5EF] text-[#071D2C]">
                  <ArrowRight className="h-4 w-4" />
                </span>
              </button>
            </form>
          </div>

          {/* Pending Clinic Confirmation Notice */}
          {preparedUrl ? (
            <div className="mt-5 rounded-2xl border border-[#1E6685]/25 bg-[#1E6685]/8 p-4 text-[13px] text-[#071D2C]">
              <div className="flex items-start gap-2.5">
                <CheckCircle2 className="h-5 w-5 shrink-0 text-[#1E6685] mt-0.5" />
                <div>
                  <p className="font-semibold">
                    WhatsApp request prepared — pending clinic confirmation
                  </p>
                  <p className="mt-1 text-[#071D2C]/80 leading-relaxed">
                    Please send the pre-filled message in WhatsApp. Your appointment is{' '}
                    <strong>not confirmed</strong> until Bhavika Healthcare replies.
                  </p>
                  <a
                    href={preparedUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2.5 inline-flex items-center gap-2 font-semibold text-[#1E6685] hover:underline"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>Open WhatsApp message again</span>
                  </a>
                </div>
              </div>
            </div>
          ) : (
            <p className="mt-5 text-[12px] leading-relaxed text-[#071D2C]/68">
              Submitting opens WhatsApp with your request details. An appointment is confirmed only
              after our clinic replies. For immediate enquiries, call{' '}
              <a
                href={`tel:+91${CLINIC_INFO.phonePrimary}`}
                className="font-semibold text-[#1E6685] hover:underline tabular-nums"
              >
                {CLINIC_INFO.phonePrimary}
              </a>
              .
            </p>
          )}
        </motion.div>
      </div>
    </section>
  );
};
