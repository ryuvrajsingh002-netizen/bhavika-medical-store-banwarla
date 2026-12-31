import React from 'react';
import { motion } from 'framer-motion';
import {
  Activity,
  Pill,
  MapPin,
  ArrowRight,
  Stethoscope,
  HeartPulse,
  Droplets,
  Calendar,
} from 'lucide-react';
import {
  ASSETS,
  CATEGORY_HIGHLIGHTS,
  CLINIC_FEATURES,
  CLINIC_INFO,
} from '../data/clinicData';

const FEATURE_ICON = {
  activity: Activity,
  pill: Pill,
  mapPin: MapPin,
};

const BAR_ICON = {
  stethoscope: Stethoscope,
  pill: Pill,
  heartPulse: HeartPulse,
  droplets: Droplets,
};

export const ClinicAboutSection: React.FC = () => {
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="clinic"
      className="editorial-panel relative overflow-hidden bg-[#071D2C] text-white border border-white/15 shadow-[0_30px_80px_rgba(3,12,20,0.42)]"
    >
      {/* Right Sweeping Architectural Clinic Photo */}
      <div className="absolute inset-0 z-0">
        <img
          src={ASSETS.clinicInterior}
          alt="Bhavika Healthcare & Medical Store modern interior reception aesthetic"
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover object-[72%_center]"
        />
        {/* Deep Navy Left Curved Gradient Overlay mimicking YU.MED Section 03 */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#071D2C] via-[#071D2C]/88 lg:via-[#071D2C]/58 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#071D2C]/92 via-transparent to-[#071D2C]/35" />
      </div>

      {/* Organic Sweeping Left Glass Ribbon */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 760"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-0 z-[1] h-full w-full hidden lg:block"
      >
        <path
          d="M 0,0 L 580,0 C 500,210 645,440 530,760 L 0,760 Z"
          fill="#071D2C"
          fillOpacity="0.86"
        />
        <path
          d="M 580,0 C 500,210 645,440 530,760"
          fill="none"
          stroke="rgba(255,255,255,0.2)"
          strokeWidth="1.2"
        />
      </svg>

      {/* Main Content Split */}
      <div className="relative z-10 px-6 sm:px-10 lg:px-14 pt-12 lg:pt-16 pb-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center min-h-[470px]">
          {/* Left Column — Deep Navy Editorial Content */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 max-w-lg"
          >
            <div className="flex items-center gap-4 text-[12px] tracking-[0.2em] text-[#EAE4D9]/80 mb-6">
              <span className="tabular-nums font-medium">03</span>
              <span className="h-[1px] w-12 bg-white/35" aria-hidden="true" />
              <span className="uppercase">The Clinic</span>
            </div>

            <h2 className="font-serif text-[clamp(2.75rem,4.8vw,4.3rem)] leading-[0.98] font-normal text-white">
              <span className="block">An Experience</span>
              <span className="block italic text-[#F7F5EF]">Of Better Healthcare.</span>
            </h2>

            <p className="mt-5 text-[15px] leading-relaxed text-[#EAE4D9]/88">
              Bhavika Healthcare &amp; Medical Store is dedicated to providing accessible healthcare
              support and medicine-related services to the local community.
            </p>

            {/* Three Numbered Feature Rows with Circular Icons */}
            <div className="mt-8 space-y-5">
              {CLINIC_FEATURES.map((feature) => {
                const Icon = FEATURE_ICON[feature.icon];
                return (
                  <div key={feature.index} className="flex items-start gap-4">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/35 bg-white/10 text-[#F7F5EF]">
                      <Icon className="h-5 w-5" />
                    </span>
                    <div>
                      <h3 className="font-sans text-[15px] font-semibold text-white">
                        {feature.index}. {feature.title}
                      </h3>
                      <p className="mt-0.5 text-[13px] leading-relaxed text-[#EAE4D9]/78">
                        {feature.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => scrollTo('contact')}
                className="inline-flex items-center gap-4 rounded-full bg-[#F7F5EF] pl-6 pr-2 py-2.5 text-[12px] font-semibold tracking-[0.08em] uppercase text-[#071D2C] hover:bg-white transition-colors whitespace-nowrap"
              >
                <span>Discover Our Clinic</span>
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#071D2C] text-white">
                  <ArrowRight className="h-4 w-4" />
                </span>
              </button>
              <span className="text-[12px] text-[#EAE4D9]/75">
                {CLINIC_INFO.owner} · {CLINIC_INFO.category}
              </span>
            </div>
          </motion.div>

          {/* Right Column — Architectural Wall Signage & Floating Cards */}
          <div className="lg:col-span-7 relative flex flex-col justify-between min-h-[280px] lg:min-h-[450px]">
            {/* Top-right floating quote card matching YU.MED */}
            <div className="flex items-start justify-end">
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="rounded-[24px] border border-white/60 bg-[#F7F5EF]/88 backdrop-blur-md px-7 py-5 text-[#071D2C] shadow-[0_20px_50px_rgba(7,29,44,0.18)]"
              >
                <p className="font-serif italic text-3xl leading-[1.08]">
                  &ldquo;Care, Health
                  <br />
                  &amp; Comfort.&rdquo;
                </p>
              </motion.div>
            </div>

            {/* Subtle Architectural Signage Overlaid on the Curved Navy Wall */}
            <div className="hidden lg:block pointer-events-none select-none self-center mr-10 mt-6">
              <p className="font-serif text-[26px] tracking-[0.26em] text-[#EAE4D9]/90 text-center">
                BHAVIKA
              </p>
              <p className="mt-1 text-[10px] tracking-[0.34em] text-[#EAE4D9]/75 text-center uppercase">
                Healthcare &amp; Medical Store
              </p>
            </div>

            {/* Bottom-right floating circular healthcare consultation image card */}
            <div className="flex items-end justify-end mt-8 lg:mt-0">
              <div className="relative">
                <div className="h-44 w-44 sm:h-52 sm:w-52 overflow-hidden rounded-full border-[5px] border-[#F7F5EF]/85 shadow-[0_24px_60px_rgba(7,29,44,0.4)]">
                  <img
                    src={ASSETS.healthcareSupport}
                    alt="Clean stethoscope and clinical support instruments at Bhavika Healthcare"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover"
                  />
                </div>

                <button
                  type="button"
                  onClick={() => scrollTo('contact')}
                  className="group absolute -bottom-2 -right-2 sm:-right-4 h-28 w-28 rounded-full border border-white/65 bg-[#F7F5EF]/90 backdrop-blur-md text-[#071D2C] flex flex-col items-center justify-center px-3 text-center shadow-lg hover:bg-white transition-colors"
                >
                  <span className="text-[11px] font-medium leading-tight">
                    Banwarla, Rajasthan
                  </span>
                  <span className="mt-1.5 flex h-7 w-7 items-center justify-center rounded-full border border-[#071D2C]/25 group-hover:bg-[#071D2C] group-hover:text-white transition-colors">
                    <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* SECTION 04 — INTEGRATED HORIZONTAL GLASS BAR (No invented numbers!) */}
        <div className="mt-12 pt-6 border-t border-white/15">
          <div className="grid grid-cols-1 xl:grid-cols-12 gap-4 items-stretch">
            <div className="xl:col-span-8 grid grid-cols-2 md:grid-cols-4 gap-3 rounded-[24px] border border-white/20 bg-[#071D2C]/62 backdrop-blur-md p-4">
              {CATEGORY_HIGHLIGHTS.map((item, idx) => {
                const Icon = BAR_ICON[item.icon];
                return (
                  <div
                    key={item.title}
                    className={`flex items-center gap-3 px-2 py-2 ${
                      idx > 0 ? 'md:border-l md:border-white/15 md:pl-4' : ''
                    }`}
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/20 bg-white/10 text-[#6EAAA5]">
                      <Icon className="h-4 w-4" />
                    </span>
                    <div className="min-w-0">
                      <p className="font-serif text-[18px] leading-tight text-white">
                        {item.title}
                      </p>
                      <p className="text-[11px] text-[#EAE4D9]/72 mt-0.5 truncate">
                        {item.subtitle}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Right action card matching YU.MED bottom-right booking capsule */}
            <button
              type="button"
              onClick={() => scrollTo('appointment')}
              className="xl:col-span-4 group flex items-center justify-between gap-4 rounded-[24px] bg-[#EAE4D9] px-6 py-4 text-left text-[#071D2C] hover:bg-white transition-colors"
            >
              <div className="flex items-center gap-4 min-w-0">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#071D2C]/25 bg-white/60 text-[#071D2C]">
                  <Calendar className="h-5 w-5" />
                </span>
                <div className="min-w-0">
                  <p className="font-sans text-[15px] font-semibold">Book your appointment</p>
                  <p className="text-[12px] text-[#071D2C]/75 truncate">
                    Send details on WhatsApp for confirmation.
                  </p>
                </div>
              </div>
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#071D2C] text-white transition-transform duration-200 group-hover:translate-x-0.5">
                <ArrowRight className="h-4 w-4" />
              </span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
