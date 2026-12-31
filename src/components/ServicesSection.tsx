import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, HeartPulse, Pill, Stethoscope, Brain } from 'lucide-react';
import { HEALTHCARE_SERVICES, type ServiceItem } from '../data/clinicData';

interface ServicesSectionProps {
  onSelectService: (service: ServiceItem) => void;
}

const CAROUSEL_SERVICES = HEALTHCARE_SERVICES.slice(0, 4);

function renderFallbackGraphic(service: ServiceItem) {
  const Icon =
    service.id.includes('bp') ? HeartPulse : service.id.includes('migraine') ? Brain : service.category === 'checks' ? Stethoscope : Pill;
  return (
    <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#071D2C] via-[#1E6685] to-[#6EAAA5] text-white p-4">
      <Icon className="h-9 w-9 opacity-90" />
      <span className="mt-2 text-[11px] tracking-[0.14em] uppercase opacity-80">
        {service.accentLabel}
      </span>
    </div>
  );
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({ onSelectService }) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const scrollerRef = useRef<HTMLDivElement | null>(null);

  const handleSlide = (direction: 'prev' | 'next') => {
    const next =
      direction === 'next'
        ? (activeIndex + 1) % CAROUSEL_SERVICES.length
        : (activeIndex - 1 + CAROUSEL_SERVICES.length) % CAROUSEL_SERVICES.length;
    setActiveIndex(next);

    if (scrollerRef.current) {
      const cardWidth = 260;
      scrollerRef.current.scrollTo({
        left: next * cardWidth,
        behavior: 'smooth',
      });
    }
  };

  const scrollToAllServices = () => {
    const el = document.getElementById('healthcare');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="services"
      className="editorial-panel relative overflow-hidden bg-gradient-to-br from-[#F7F5EF] via-[#F2EFE8] to-[#DCE6EC] text-[#071D2C] border border-white/60 shadow-[0_24px_60px_rgba(3,12,20,0.28)]"
    >
      {/* Flowing Organic Wave Background Accent mimicking YU.MED Section 02 */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 520"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-90"
      >
        <path
          d="M 410,0 C 310,160 510,330 290,520 L 1440,520 L 1440,0 Z"
          fill="url(#bhavikaWaveGrad)"
        />
        <defs>
          <linearGradient id="bhavikaWaveGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#D7E2E8" stopOpacity="0.88" />
            <stop offset="55%" stopColor="#C4D7E1" stopOpacity="0.72" />
            <stop offset="100%" stopColor="#DCE7EB" stopOpacity="0.95" />
          </linearGradient>
        </defs>
      </svg>

      <div className="relative z-10 px-6 sm:px-10 lg:px-14 py-12 lg:py-16">
        {/* Top Row: Kicker + Functional Left/Right Slider Arrows */}
        <div className="flex items-center justify-between gap-4 mb-8 lg:mb-10">
          <div className="flex items-center gap-4 text-[12px] tracking-[0.2em] text-[#071D2C]/75">
            <span className="tabular-nums font-semibold">02</span>
            <span className="h-[1px] w-12 bg-[#071D2C]/35" aria-hidden="true" />
            <span className="uppercase font-medium">Tailored Healthcare</span>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => handleSlide('prev')}
              aria-label="Previous service card"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[#071D2C]/20 bg-white/65 text-[#071D2C] hover:bg-[#071D2C] hover:text-white transition-colors"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => handleSlide('next')}
              aria-label="Next service card"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[#071D2C]/20 bg-white/65 text-[#071D2C] hover:bg-[#071D2C] hover:text-white transition-colors"
            >
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Split Layout matching YU.MED */}
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-10 xl:gap-8 items-center">
          {/* Left Editorial Heading Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="xl:col-span-4 max-w-md"
          >
            <h2 className="font-serif text-[clamp(2.65rem,4.6vw,4.1rem)] leading-[0.98] font-normal text-[#071D2C]">
              <span className="block">Healthcare Solutions</span>
              <span className="block italic text-[#12364F]">For Every Need.</span>
            </h2>

            <p className="mt-5 text-[15px] leading-relaxed text-[#071D2C]/80">
              स्वास्थ्य की देखभाल से लेकर जरूरी दवाइयों तक, आपके परिवार के लिए एक ही स्थान पर सुविधाएँ।
            </p>

            <button
              type="button"
              onClick={scrollToAllServices}
              className="mt-7 inline-flex items-center gap-4 rounded-full bg-[#EAE4D9] border border-[#071D2C]/10 pl-6 pr-2 py-2.5 text-[12px] font-semibold tracking-[0.08em] uppercase text-[#071D2C] hover:bg-[#071D2C] hover:text-[#F7F5EF] transition-colors group"
            >
              <span>View All Services</span>
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#071D2C] text-white group-hover:bg-[#F7F5EF] group-hover:text-[#071D2C] transition-colors">
                <ArrowRight className="h-4 w-4" />
              </span>
            </button>
          </motion.div>

          {/* Right 4 Horizontal Rounded Service Cards */}
          <div className="xl:col-span-8">
            <div
              ref={scrollerRef}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-4"
            >
              {CAROUSEL_SERVICES.map((service, idx) => {
                const isHighlighted = idx === activeIndex;
                return (
                  <motion.article
                    key={service.id}
                    initial={{ opacity: 0, y: 22 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.5, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
                    whileHover={{ y: -6 }}
                    onClick={() => {
                      setActiveIndex(idx);
                      onSelectService(service);
                    }}
                    className={`group cursor-pointer flex flex-col justify-between rounded-[22px] bg-white/88 backdrop-blur-sm p-2.5 border transition-all duration-300 shadow-[0_14px_34px_rgba(7,29,44,0.08)] ${
                      isHighlighted
                        ? 'border-[#1E6685]/60 ring-1 ring-[#1E6685]/25'
                        : 'border-white hover:border-[#6EAAA5]/60'
                    }`}
                  >
                    <div>
                      <div className="aspect-[4/3] w-full overflow-hidden rounded-[16px] bg-[#DCE6EC]">
                        {service.image ? (
                          <img
                            src={service.image}
                            alt={service.imageAlt}
                            referrerPolicy="no-referrer"
                            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                          />
                        ) : (
                          renderFallbackGraphic(service)
                        )}
                      </div>

                      <div className="px-2 pt-4 pb-2">
                        <h3 className="font-sans text-[13px] font-bold tracking-[0.06em] uppercase text-[#071D2C]">
                          {service.shortTitle}
                        </h3>
                        <p className="mt-1.5 text-[12.5px] leading-snug text-[#071D2C]/72">
                          {service.description}
                        </p>
                      </div>
                    </div>

                    <div className="px-2 pt-2 pb-1.5 flex items-center justify-between">
                      <span className="text-[11px] font-medium text-[#1E6685]">
                        {service.hindiTitle}
                      </span>
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#071D2C] text-white transition-transform duration-200 group-hover:translate-x-0.5 group-hover:bg-[#1E6685]">
                        <ArrowRight className="h-4 w-4" />
                      </span>
                    </div>
                  </motion.article>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
