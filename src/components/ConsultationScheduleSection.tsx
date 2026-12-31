import React, { useMemo } from 'react';
import { motion } from 'framer-motion';
import { Clock, Calendar, MessageCircle, Phone, Stethoscope, ArrowRight } from 'lucide-react';
import {
  CLINIC_INFO,
  JAIMAL_TIMING,
  VISITING_PRACTITIONERS_INFO,
  WEEKLY_CONSULTATION_DAYS,
  buildWhatsAppUrl,
} from '../data/clinicData';

export const ConsultationScheduleSection: React.FC = () => {
  const todayJsDay = useMemo(() => new Date().getDay(), []);

  const scrollToAppointment = () => {
    const el = document.getElementById('appointment');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="schedule"
      className="editorial-panel relative overflow-hidden bg-gradient-to-br from-[#F7F5EF] via-[#F2EFE8] to-[#EAE4D9] text-[#071D2C] border border-white/75 px-6 sm:px-10 lg:px-14 py-12 lg:py-16 shadow-[0_24px_60px_rgba(3,12,20,0.22)]"
    >
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
        <div className="max-w-2xl">
          <div className="flex items-center gap-4 text-[12px] tracking-[0.2em] text-[#071D2C]/70 mb-4">
            <span className="tabular-nums font-semibold">04</span>
            <span className="h-[1px] w-12 bg-[#071D2C]/35" aria-hidden="true" />
            <span className="uppercase font-medium">Consultation Schedule</span>
          </div>
          <h2 className="font-serif text-[clamp(2.45rem,4.3vw,3.85rem)] leading-[1.0] font-normal text-[#071D2C]">
            Weekly <span className="italic text-[#1E6685]">Timings &amp; Hours.</span>
          </h2>
          <p className="mt-3 text-[15px] text-[#071D2C]/78">
            {JAIMAL_TIMING.hindiName} — {JAIMAL_TIMING.hindiHours}।
          </p>
        </div>

        <button
          type="button"
          onClick={scrollToAppointment}
          className="inline-flex items-center gap-3 self-start lg:self-end rounded-full bg-[#071D2C] pl-5 pr-2 py-2 text-[12px] font-semibold uppercase tracking-[0.08em] text-[#F7F5EF] hover:bg-[#1E6685] transition-colors whitespace-nowrap"
        >
          <span>Request Consultation</span>
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#F7F5EF] text-[#071D2C]">
            <ArrowRight className="h-4 w-4" />
          </span>
        </button>
      </div>

      {/* Split Cards: Jaimal Singh Rathore + Visiting Practitioners */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Jaimal Singh Rathore — Primary Evening Schedule Card */}
        <motion.article
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-7 flex flex-col justify-between rounded-[28px] bg-[#071D2C] text-white p-6 sm:p-8 border border-white/15 shadow-[0_24px_60px_rgba(7,29,44,0.28)]"
        >
          <div>
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-6 border-b border-white/15">
              <div>
                <p className="text-[11px] uppercase tracking-[0.18em] text-[#6EAAA5] font-medium">
                  {JAIMAL_TIMING.role}
                </p>
                <h3 className="mt-1.5 font-serif text-3xl sm:text-[34px] leading-tight text-white">
                  {JAIMAL_TIMING.name}
                </h3>
                <p className="mt-1 text-[13.5px] text-[#EAE4D9]/78">{JAIMAL_TIMING.hindiName}</p>
              </div>

              <div className="sm:text-right shrink-0">
                <p className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.14em] text-[#EAE4D9]/65">
                  <Clock className="h-3.5 w-3.5 text-[#6EAAA5]" />
                  <span>Daily Evening</span>
                </p>
                <p className="mt-1 font-serif text-2xl sm:text-3xl text-[#F7F5EF] tabular-nums">
                  {JAIMAL_TIMING.hoursDisplay}
                </p>
              </div>
            </div>

            {/* 7-Day Clean Timetable */}
            <ul className="mt-6 divide-y divide-white/10" aria-label="Weekly consultation schedule">
              {WEEKLY_CONSULTATION_DAYS.map((entry) => {
                const isToday = entry.jsDay === todayJsDay;
                return (
                  <li
                    key={entry.day}
                    className={`flex items-center justify-between gap-4 py-3 px-3 rounded-xl transition-colors ${
                      isToday ? 'bg-white/10 border border-[#6EAAA5]/45' : ''
                    }`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span className="font-sans text-[14px] font-semibold text-white">
                        {entry.day}
                      </span>
                      <span className="text-[12px] text-[#EAE4D9]/65">{entry.hindiDay}</span>
                      {isToday && (
                        <span className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#6EAAA5]">
                          · Today
                        </span>
                      )}
                    </div>

                    <div className="text-right shrink-0">
                      <span className="block font-sans text-[13.5px] font-semibold text-[#F7F5EF] tabular-nums">
                        {entry.timing}
                      </span>
                      <span className="block text-[11px] text-[#EAE4D9]/60">
                        {entry.hindiTiming}
                      </span>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="mt-6 pt-5 border-t border-white/12 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <p className="text-[12px] leading-relaxed text-[#EAE4D9]/72 max-w-md">
              {JAIMAL_TIMING.note}
            </p>

            <a
              href={buildWhatsAppUrl(
                'Namaste, I would like to confirm consultation timing with Jaimal Singh Rathore (5:40 PM - 9:00 PM) at Bhavika Healthcare & Medical Store.'
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#F7F5EF] px-5 py-2.5 text-[12px] font-semibold text-[#071D2C] hover:bg-white transition-colors whitespace-nowrap shrink-0"
            >
              <MessageCircle className="h-4 w-4" />
              <span>Confirm on WhatsApp</span>
            </a>
          </div>
        </motion.article>

        {/* Visiting Practitioners Card — Honest Confirmation-Based Schedule */}
        <motion.article
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-5 flex flex-col justify-between rounded-[28px] bg-white text-[#071D2C] p-6 sm:p-8 border border-[#071D2C]/10 shadow-[0_18px_45px_rgba(7,29,44,0.08)]"
        >
          <div>
            <div className="flex items-start justify-between gap-4 pb-6 border-b border-[#071D2C]/12">
              <div>
                <p className="text-[11px] uppercase tracking-[0.18em] text-[#1E6685] font-semibold">
                  {VISITING_PRACTITIONERS_INFO.subtitle}
                </p>
                <h3 className="mt-1.5 font-serif text-3xl sm:text-[34px] leading-tight text-[#071D2C]">
                  {VISITING_PRACTITIONERS_INFO.title}
                </h3>
                <p className="mt-1 text-[13.5px] text-[#071D2C]/65">
                  {VISITING_PRACTITIONERS_INFO.hindiTitle}
                </p>
              </div>

              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#EAE4D9] text-[#071D2C]">
                <Stethoscope className="h-5 w-5" />
              </span>
            </div>

            <div className="mt-6 space-y-4 text-[14.5px] leading-relaxed text-[#071D2C]/80">
              <p>{VISITING_PRACTITIONERS_INFO.description}</p>
              <p className="text-[13.5px] text-[#1E6685]">
                {VISITING_PRACTITIONERS_INFO.hindiDescription}
              </p>
            </div>

            {/* Clean Confirmation Summary Block */}
            <div className="mt-6 rounded-2xl bg-[#F7F5EF] border border-[#071D2C]/10 p-5 space-y-3">
              <div className="flex items-center gap-3 text-[13.5px]">
                <Calendar className="h-4 w-4 shrink-0 text-[#1E6685]" />
                <span className="font-semibold text-[#071D2C]">Monday – Sunday</span>
                <span aria-hidden="true" className="text-[#071D2C]/30">
                  ·
                </span>
                <span className="text-[#071D2C]/72">Prior enquiry</span>
              </div>
              <div className="flex items-center gap-3 text-[13.5px]">
                <Clock className="h-4 w-4 shrink-0 text-[#1E6685]" />
                <span className="text-[#071D2C]/80">
                  Visiting timings confirmed directly by phone or WhatsApp
                </span>
              </div>
            </div>
          </div>

          <div className="mt-8 pt-5 border-t border-[#071D2C]/10 flex flex-wrap items-center gap-3">
            <a
              href={buildWhatsAppUrl(VISITING_PRACTITIONERS_INFO.whatsappMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#071D2C] px-5 py-2.5 text-[12px] font-semibold uppercase tracking-[0.06em] text-[#F7F5EF] hover:bg-[#1E6685] transition-colors whitespace-nowrap"
            >
              <MessageCircle className="h-4 w-4" />
              <span>Check Schedule</span>
            </a>

            <a
              href={`tel:+91${CLINIC_INFO.phonePrimary}`}
              className="inline-flex items-center gap-2 rounded-full border border-[#071D2C]/22 px-5 py-2.5 text-[12px] font-semibold text-[#071D2C] hover:bg-[#EAE4D9] transition-colors whitespace-nowrap tabular-nums"
            >
              <Phone className="h-3.5 w-3.5" />
              <span>{CLINIC_INFO.phonePrimary}</span>
            </a>
          </div>
        </motion.article>
      </div>
    </section>
  );
};
