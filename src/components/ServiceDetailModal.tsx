import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, MessageCircle, Phone, Check, ArrowRight } from 'lucide-react';
import { CLINIC_INFO, buildWhatsAppUrl, type ServiceItem } from '../data/clinicData';

interface ServiceDetailModalProps {
  service: ServiceItem | null;
  onClose: () => void;
  onGoToBooking: () => void;
}

export const ServiceDetailModal: React.FC<ServiceDetailModalProps> = ({
  service,
  onClose,
  onGoToBooking,
}) => {
  return (
    <AnimatePresence>
      {service && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#071D2C]/75 backdrop-blur-sm"
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="service-modal-title"
            initial={{ opacity: 0, scale: 0.96, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl overflow-hidden rounded-[28px] bg-[#F7F5EF] text-[#071D2C] shadow-[0_30px_90px_rgba(0,0,0,0.4)] border border-white"
          >
            {service.image && (
              <div className="relative h-56 w-full overflow-hidden bg-[#071D2C]">
                <img
                  src={service.image}
                  alt={service.imageAlt}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#071D2C]/55 to-transparent" />
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close service details"
                  className="absolute top-4 right-4 flex h-10 w-10 items-center justify-center rounded-full bg-[#071D2C]/65 text-white hover:bg-[#071D2C] transition-colors"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            )}

            <div className="p-6 sm:p-8">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#1E6685]">
                    {service.accentLabel} · {service.hindiTitle}
                  </p>
                  <h3
                    id="service-modal-title"
                    className="mt-1.5 font-serif text-3xl text-[#071D2C] leading-tight"
                  >
                    {service.title}
                  </h3>
                </div>
                {!service.image && (
                  <button
                    type="button"
                    onClick={onClose}
                    aria-label="Close service details"
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#071D2C]/20 text-[#071D2C] hover:bg-[#071D2C] hover:text-white transition-colors"
                  >
                    <X className="h-4 w-4" />
                  </button>
                )}
              </div>

              <p className="mt-4 text-[14.5px] leading-relaxed text-[#071D2C]/80">
                {service.description}
              </p>

              <ul className="mt-5 space-y-2">
                {service.points.map((pt) => (
                  <li key={pt} className="flex items-center gap-2.5 text-[13.5px] text-[#071D2C]/85">
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#1E6685]/12 text-[#1E6685]">
                      <Check className="h-3.5 w-3.5" />
                    </span>
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <a
                  href={buildWhatsAppUrl(service.whatsappMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#071D2C] px-5 py-3 text-[12px] font-semibold uppercase tracking-[0.08em] text-[#F7F5EF] hover:bg-[#1E6685] transition-colors"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>WhatsApp Enquiry</span>
                </a>

                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onGoToBooking();
                  }}
                  className="inline-flex items-center gap-2 rounded-full bg-[#EAE4D9] px-5 py-3 text-[12px] font-semibold uppercase tracking-[0.08em] text-[#071D2C] hover:bg-white transition-colors"
                >
                  <span>Request Visit</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>

                <a
                  href={`tel:+91${CLINIC_INFO.phonePrimary}`}
                  className="inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-[#1E6685] hover:underline px-2 tabular-nums"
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
  );
};
