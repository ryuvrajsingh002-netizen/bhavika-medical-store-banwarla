import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus, MessageCircle, Phone, MapPin, ShieldAlert } from 'lucide-react';
import { CLINIC_INFO, FAQ_ITEMS, buildWhatsAppUrl } from '../data/clinicData';

export const FaqAndFooter: React.FC = () => {
  const [openId, setOpenId] = useState<string>(FAQ_ITEMS[0].id);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <>
      {/* SECTION 08 — INTERACTIVE FAQ ACCORDION */}
      <section
        id="faq"
        className="editorial-panel bg-[#F7F5EF] text-[#071D2C] border border-white/70 px-6 sm:px-10 lg:px-14 py-12 lg:py-16 shadow-[0_24px_60px_rgba(3,12,20,0.2)]"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-4">
            <div className="flex items-center gap-4 text-[12px] tracking-[0.2em] text-[#071D2C]/70 mb-4">
              <span className="tabular-nums font-semibold">08</span>
              <span className="h-[1px] w-12 bg-[#071D2C]/35" aria-hidden="true" />
              <span className="uppercase font-medium">FAQ</span>
            </div>
            <h2 className="font-serif text-[clamp(2.4rem,4vw,3.5rem)] leading-[1.0] font-normal text-[#071D2C]">
              Common <span className="italic text-[#1E6685]">Questions.</span>
            </h2>
            <p className="mt-4 text-[14.5px] leading-relaxed text-[#071D2C]/76">
              Quick answers about our location, BP and sugar checking, medicine enquiries, and
              WhatsApp appointment requests.
            </p>
          </div>

          <div className="lg:col-span-8 divide-y divide-[#071D2C]/12 border-y border-[#071D2C]/12">
            {FAQ_ITEMS.map((item) => {
              const isOpen = openId === item.id;
              return (
                <div key={item.id} className="py-1">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenId(isOpen ? '' : item.id)}
                    className="w-full py-5 flex items-center justify-between gap-4 text-left group"
                  >
                    <span className="font-serif text-2xl sm:text-[26px] leading-snug text-[#071D2C] group-hover:text-[#1E6685] transition-colors">
                      {item.question}
                    </span>
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#071D2C]/20 text-[#071D2C] group-hover:bg-[#071D2C] group-hover:text-white transition-colors">
                      {isOpen ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="pb-5 pr-12 space-y-2 text-[14.5px] leading-relaxed text-[#071D2C]/80">
                          <p>{item.answer}</p>
                          <p className="text-[13.5px] text-[#1E6685]">{item.hindiAnswer}</p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 09 — MEDICAL DISCLAIMER & EDITORIAL FOOTER */}
      <footer className="editorial-panel bg-[#071D2C] text-white border border-white/15 px-6 sm:px-10 lg:px-14 pt-10 pb-8">
        {/* Preserved Medical Disclaimer from original Bhavika website */}
        <div className="rounded-[20px] border border-[#EAE4D9]/20 bg-[#EAE4D9]/8 px-5 py-4 flex items-start gap-3.5 text-[13px] leading-relaxed text-[#EAE4D9]/88 mb-10">
          <ShieldAlert className="h-5 w-5 shrink-0 text-[#6EAAA5] mt-0.5" />
          <div>
            <strong className="text-white">Important Medical Notice:</strong> Always use medicines
            on the advice of a qualified doctor or healthcare specialist. In case of serious illness
            or emergency, contact a qualified physician or hospital immediately.
            <span className="block mt-1 text-[#EAE4D9]/72">
              महत्वपूर्ण सूचना: दवाइयों का उपयोग डॉक्टर/योग्य स्वास्थ्य विशेषज्ञ की सलाह के अनुसार करें। किसी गंभीर बीमारी या आपात स्थिति में तुरंत योग्य चिकित्सक या अस्पताल से संपर्क करें।
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-10 border-b border-white/12">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-4">
            <div>
              <p className="font-serif text-2xl tracking-[0.18em] text-white">BHAVIKA</p>
              <p className="text-[11px] tracking-[0.26em] text-[#EAE4D9]/65 uppercase mt-0.5">
                Healthcare &amp; Medical Store
              </p>
            </div>
            <p className="text-[13.5px] leading-relaxed text-[#EAE4D9]/75 max-w-sm">
              Dedicated to accessible local healthcare support, BP and blood sugar checking, and
              medicine enquiries for Banwarla and nearby communities in Rajasthan.
            </p>
            <p className="text-[12.5px] text-[#6EAAA5]">
              Proprietor: {CLINIC_INFO.owner} ({CLINIC_INFO.ownerHindi})
            </p>
          </div>

          {/* Quick Navigation */}
          <div className="lg:col-span-2">
            <h3 className="text-[12px] font-sans font-semibold uppercase tracking-[0.16em] text-white mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-[13.5px] text-[#EAE4D9]/75">
              {[
                { label: 'Home', id: 'home' },
                { label: 'Services', id: 'services' },
                { label: 'About Clinic', id: 'clinic' },
                { label: 'Timings', id: 'schedule' },
                { label: 'Appointment', id: 'appointment' },
                { label: 'FAQ', id: 'faq' },
              ].map((link) => (
                <li key={link.id}>
                  <button
                    type="button"
                    onClick={() => scrollTo(link.id)}
                    className="hover:text-white transition-colors"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Healthcare Services */}
          <div className="lg:col-span-3">
            <h3 className="text-[12px] font-sans font-semibold uppercase tracking-[0.16em] text-white mb-4">
              Healthcare Services
            </h3>
            <ul className="space-y-2.5 text-[13.5px] text-[#EAE4D9]/75">
              {[
                'Blood Pressure Checking',
                'Blood Sugar Checking',
                'General Medicines',
                'BP & Diabetes Enquiries',
                'Migraine & Paralysis Enquiries',
              ].map((label) => (
                <li key={label}>
                  <button
                    type="button"
                    onClick={() => scrollTo('healthcare')}
                    className="hover:text-white transition-colors text-left"
                  >
                    {label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div className="lg:col-span-3 space-y-3 text-[13.5px] text-[#EAE4D9]/78">
            <h3 className="text-[12px] font-sans font-semibold uppercase tracking-[0.16em] text-white mb-4">
              Contact
            </h3>
            <div className="flex items-start gap-2.5">
              <MapPin className="h-4 w-4 shrink-0 mt-0.5 text-[#6EAAA5]" />
              <p>{CLINIC_INFO.fullAddress}</p>
            </div>
            <div className="flex items-center gap-2.5 tabular-nums">
              <Phone className="h-4 w-4 shrink-0 text-[#6EAAA5]" />
              <div className="flex gap-2">
                <a href={`tel:+91${CLINIC_INFO.phonePrimary}`} className="hover:text-white">
                  {CLINIC_INFO.phonePrimary}
                </a>
                <span aria-hidden="true" className="text-white/30">
                  ·
                </span>
                <a href={`tel:+91${CLINIC_INFO.phoneSecondary}`} className="hover:text-white">
                  {CLINIC_INFO.phoneSecondary}
                </a>
              </div>
            </div>
            <div className="pt-2 flex flex-wrap gap-3">
              <a
                href={buildWhatsAppUrl('Namaste, I want to contact Bhavika Healthcare & Medical Store.')}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full bg-[#F7F5EF] px-4 py-2 text-[11.5px] font-semibold text-[#071D2C] hover:bg-white transition-colors"
              >
                <MessageCircle className="h-3.5 w-3.5" />
                <span>WhatsApp</span>
              </a>
              <a
                href={CLINIC_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-white/25 px-4 py-2 text-[11.5px] font-semibold text-white hover:bg-white/10 transition-colors"
              >
                <MapPin className="h-3.5 w-3.5" />
                <span>Google Maps</span>
              </a>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-[12px] text-[#EAE4D9]/55">
          <p>© 2026 {CLINIC_INFO.name}, Banwarla. All rights reserved.</p>
          <p>Medical Clinic · Ramsari Road, Rajasthan 341503</p>
        </div>
      </footer>
    </>
  );
};
