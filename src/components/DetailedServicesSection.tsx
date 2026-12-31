import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  MessageCircle,
  HeartPulse,
  Droplets,
  Brain,
  Activity,
  Pill,
} from 'lucide-react';
import {
  HEALTHCARE_SERVICES,
  buildWhatsAppUrl,
  type ServiceItem,
} from '../data/clinicData';

interface DetailedServicesSectionProps {
  onSelectService: (service: ServiceItem) => void;
}

type FilterKey = 'all' | 'checks' | 'medicines';

function getEditorialVisual(id: string) {
  switch (id) {
    case 'bp-medicines':
      return { Icon: HeartPulse, bg: 'from-[#071D2C] via-[#133C55] to-[#1E6685]', label: 'BP Support' };
    case 'diabetes-medicines':
      return { Icon: Droplets, bg: 'from-[#0E2C40] via-[#1E6685] to-[#4C8F96]', label: 'Diabetes Care' };
    case 'migraine-medicines':
      return { Icon: Brain, bg: 'from-[#163447] via-[#1E566E] to-[#6EAAA5]', label: 'Migraine Relief' };
    case 'paralysis-medicines':
      return { Icon: Activity, bg: 'from-[#071D2C] via-[#21475E] to-[#4A7C88]', label: 'Direct Enquiry' };
    default:
      return { Icon: Pill, bg: 'from-[#0E2C40] via-[#1E6685] to-[#6EAAA5]', label: 'Medical Store' };
  }
}

export const DetailedServicesSection: React.FC<DetailedServicesSectionProps> = ({
  onSelectService,
}) => {
  const [filter, setFilter] = useState<FilterKey>('all');

  const visibleServices = HEALTHCARE_SERVICES.filter((item) => {
    if (filter === 'all') return true;
    return item.category === filter;
  });

  return (
    <section
      id="healthcare"
      className="editorial-panel relative overflow-hidden bg-[#F7F5EF] text-[#071D2C] border border-white/70 px-6 sm:px-10 lg:px-14 py-12 lg:py-16 shadow-[0_24px_60px_rgba(3,12,20,0.22)]"
    >
      {/* Header Row */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#071D2C]/12">
        <div className="max-w-2xl">
          <div className="flex items-center gap-4 text-[12px] tracking-[0.2em] text-[#071D2C]/70 mb-4">
            <span className="tabular-nums font-semibold">06</span>
            <span className="h-[1px] w-12 bg-[#071D2C]/35" aria-hidden="true" />
            <span className="uppercase font-medium">Complete Directory</span>
          </div>
          <h2 className="font-serif text-[clamp(2.5rem,4.4vw,3.9rem)] leading-[1.0] font-normal text-[#071D2C]">
            Healthcare Services &amp; <span className="italic text-[#1E6685]">Medicine Enquiries.</span>
          </h2>
          <p className="mt-3 text-[15px] text-[#071D2C]/78">
            BP, Sugar, Migraine, Paralysis एवं सामान्य स्वास्थ्य जरूरतों की दवाइयों की उपलब्धता की जानकारी के लिए सीधा WhatsApp संपर्क करें।
          </p>
        </div>

        {/* Interactive Filter Segmented Control */}
        <div className="inline-flex items-center gap-1 rounded-full bg-[#EAE4D9] p-1 self-start lg:self-end shrink-0">
          {[
            { key: 'all' as FilterKey, label: 'All Services' },
            { key: 'checks' as FilterKey, label: 'Health Checks' },
            { key: 'medicines' as FilterKey, label: 'Medicines' },
          ].map((tab) => {
            const active = filter === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                onClick={() => setFilter(tab.key)}
                className={`rounded-full px-4 py-2 text-[12px] font-semibold transition-colors whitespace-nowrap ${
                  active
                    ? 'bg-[#071D2C] text-[#F7F5EF]'
                    : 'text-[#071D2C]/75 hover:text-[#071D2C]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Responsive Cards Grid */}
      <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
        {visibleServices.map((service, idx) => {
          const visual = getEditorialVisual(service.id);
          const VisualIcon = visual.Icon;
          return (
            <motion.article
              key={service.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: (idx % 4) * 0.05 }}
              className="group flex flex-col justify-between rounded-[24px] bg-white border border-[#071D2C]/10 p-3 hover:border-[#1E6685]/45 transition-all duration-300 shadow-[0_12px_30px_rgba(7,29,44,0.05)]"
            >
              <div>
                <button
                  type="button"
                  onClick={() => onSelectService(service)}
                  className="block w-full text-left overflow-hidden rounded-[17px] aspect-[16/10] focus-visible:outline-[#1E6685]"
                >
                  {service.image ? (
                    <img
                      src={service.image}
                      alt={service.imageAlt}
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  ) : (
                    <div
                      className={`relative h-full w-full bg-gradient-to-br ${visual.bg} flex flex-col items-center justify-center p-5 text-white`}
                    >
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_75%_25%,rgba(255,255,255,0.65),transparent_55%)]"
                      />
                      <span className="relative flex h-12 w-12 items-center justify-center rounded-full border border-white/30 bg-white/10">
                        <VisualIcon className="h-6 w-6" />
                      </span>
                      <span className="relative mt-2.5 text-[11px] tracking-[0.18em] uppercase text-[#EAE4D9]">
                        {visual.label}
                      </span>
                    </div>
                  )}
                </button>

                <div className="px-2 pt-4 pb-2">
                  <div className="flex items-center justify-between gap-2 text-[11px] text-[#1E6685] font-medium">
                    <span>{service.accentLabel}</span>
                    <span className="tabular-nums text-[#071D2C]/45">{service.code}</span>
                  </div>
                  <h3 className="mt-1.5 font-serif text-[23px] leading-[1.12] text-[#071D2C]">
                    {service.title}
                  </h3>
                  <p className="mt-1 text-[12px] font-medium text-[#071D2C]/60">
                    {service.hindiTitle}
                  </p>
                  <p className="mt-2 text-[13px] leading-relaxed text-[#071D2C]/76">
                    {service.description}
                  </p>
                </div>
              </div>

              <div className="px-2 pt-3 mt-2 border-t border-[#071D2C]/8 flex items-center justify-between gap-2">
                <a
                  href={buildWhatsAppUrl(service.whatsappMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[12px] font-semibold text-[#1E6685] hover:text-[#071D2C] transition-colors whitespace-nowrap"
                >
                  <MessageCircle className="h-3.5 w-3.5" />
                  <span>Enquire on WhatsApp</span>
                </a>
                <button
                  type="button"
                  onClick={() => onSelectService(service)}
                  aria-label={`View details for ${service.title}`}
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#EAE4D9] text-[#071D2C] hover:bg-[#071D2C] hover:text-white transition-colors"
                >
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </motion.article>
          );
        })}
      </div>
    </section>
  );
};
