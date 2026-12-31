/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { MotionConfig, AnimatePresence, motion } from 'framer-motion';
import { X, MapPin, Phone, MessageCircle, ArrowRight } from 'lucide-react';
import { HeroSection } from './components/HeroSection';
import { ServicesSection } from './components/ServicesSection';
import { ClinicAboutSection } from './components/ClinicAboutSection';
import { ConsultationScheduleSection } from './components/ConsultationScheduleSection';
import { AppointmentSection } from './components/AppointmentSection';
import { DetailedServicesSection } from './components/DetailedServicesSection';
import { ContactSection } from './components/ContactSection';
import { FaqAndFooter } from './components/FaqAndFooter';
import { ServiceDetailModal } from './components/ServiceDetailModal';
import {
  ASSETS,
  CLINIC_INFO,
  buildWhatsAppUrl,
  type ServiceItem,
} from './data/clinicData';

export default function App() {
  const [activeSlideIndex, setActiveSlideIndex] = useState(0);
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);
  const [clinicPreviewOpen, setClinicPreviewOpen] = useState(false);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#071D2C] p-2.5 sm:p-4 lg:p-5">
        <main className="mx-auto max-w-[1440px] flex flex-col gap-3.5 sm:gap-4 lg:gap-5">
          {/* Section 01 — Premium Hero */}
          <HeroSection
            activeSlideIndex={activeSlideIndex}
            onSelectSlide={setActiveSlideIndex}
            onOpenClinicPreview={() => setClinicPreviewOpen(true)}
          />

          {/* Section 02 — Healthcare Services Carousel */}
          <ServicesSection onSelectService={setSelectedService} />

          {/* Section 03 & 04 — About the Clinic + Integrated Horizontal Glass Bar */}
          <ClinicAboutSection />

          {/* Weekly Consultation Timing Schedule Card */}
          <ConsultationScheduleSection />

          {/* Section 05 — Interactive 3D Showcase + Appointment Request Form */}
          <AppointmentSection />

          {/* Section 06 — Complete Detailed Services & Medicine Enquiries */}
          <DetailedServicesSection onSelectService={setSelectedService} />

          {/* Section 07 — Contact & Google Maps Location */}
          <ContactSection />

          {/* Section 08 & 09 — FAQ Accordion + Disclaimer & Footer */}
          <FaqAndFooter />
        </main>

        {/* Service Details Modal */}
        <ServiceDetailModal
          service={selectedService}
          onClose={() => setSelectedService(null)}
          onGoToBooking={() => scrollToSection('appointment')}
        />

        {/* Clinic Preview Modal opened from Hero mini preview card */}
        <AnimatePresence>
          {clinicPreviewOpen && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setClinicPreviewOpen(false)}
              className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#071D2C]/80 backdrop-blur-sm"
            >
              <motion.div
                role="dialog"
                aria-modal="true"
                aria-labelledby="clinic-preview-title"
                initial={{ opacity: 0, scale: 0.96, y: 12 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96, y: 8 }}
                transition={{ duration: 0.25 }}
                onClick={(e) => e.stopPropagation()}
                className="w-full max-w-2xl overflow-hidden rounded-[28px] bg-[#071D2C] text-white border border-white/20 shadow-[0_30px_90px_rgba(0,0,0,0.45)]"
              >
                <div className="relative h-64 sm:h-72 overflow-hidden">
                  <img
                    src={ASSETS.clinicInterior}
                    alt="Bhavika Healthcare & Medical Store clinic interior"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#071D2C] via-[#071D2C]/25 to-transparent" />
                  <button
                    type="button"
                    onClick={() => setClinicPreviewOpen(false)}
                    aria-label="Close clinic preview"
                    className="absolute top-4 right-4 flex h-10 w-10 items-center justify-center rounded-full bg-[#071D2C]/70 text-white hover:bg-[#071D2C] transition-colors"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                <div className="p-6 sm:p-8">
                  <p className="text-[11px] uppercase tracking-[0.2em] text-[#6EAAA5]">
                    {CLINIC_INFO.category} · {CLINIC_INFO.owner}
                  </p>
                  <h3 id="clinic-preview-title" className="mt-1.5 font-serif text-3xl text-white">
                    {CLINIC_INFO.name}
                  </h3>
                  <p className="mt-3 text-[14.5px] leading-relaxed text-[#EAE4D9]/82">
                    Providing accessible BP checking, blood sugar checking, general medicines, and
                    medicine availability enquiries for Banwarla and nearby Idwa communities.
                  </p>

                  <div className="mt-4 flex items-start gap-2.5 text-[13.5px] text-[#EAE4D9]/80">
                    <MapPin className="h-4 w-4 shrink-0 mt-0.5 text-[#6EAAA5]" />
                    <span>{CLINIC_INFO.fullAddress}</span>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() => {
                        setClinicPreviewOpen(false);
                        scrollToSection('appointment');
                      }}
                      className="inline-flex items-center gap-2.5 rounded-full bg-[#F7F5EF] px-5 py-2.5 text-[12px] font-semibold uppercase tracking-[0.08em] text-[#071D2C] hover:bg-white transition-colors"
                    >
                      <span>Book Appointment</span>
                      <ArrowRight className="h-4 w-4" />
                    </button>
                    <a
                      href={buildWhatsAppUrl('Namaste, I would like to visit Bhavika Healthcare & Medical Store.')}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-white/25 px-5 py-2.5 text-[12px] font-semibold uppercase tracking-[0.08em] text-white hover:bg-white/10 transition-colors"
                    >
                      <MessageCircle className="h-4 w-4" />
                      <span>WhatsApp</span>
                    </a>
                    <a
                      href={`tel:+91${CLINIC_INFO.phonePrimary}`}
                      className="inline-flex items-center gap-1.5 px-2 text-[13px] font-medium text-[#6EAAA5] hover:text-white tabular-nums"
                    >
                      <Phone className="h-3.5 w-3.5" />
                      <span>{CLINIC_INFO.phonePrimary}</span>
                    </a>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}
