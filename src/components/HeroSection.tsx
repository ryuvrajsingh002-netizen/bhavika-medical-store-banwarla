import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Menu, X, Play, MessageCircle, Phone, MapPin } from 'lucide-react';
import { ASSETS, CLINIC_INFO, HERO_SLIDES, buildWhatsAppUrl } from '../data/clinicData';

interface HeroSectionProps {
  activeSlideIndex: number;
  onSelectSlide: (idx: number) => void;
  onOpenClinicPreview: () => void;
}

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Services', href: '#services' },
  { label: 'About Clinic', href: '#clinic' },
  { label: 'Healthcare', href: '#healthcare' },
  { label: 'Contact', href: '#contact' },
];

export const HeroSection: React.FC<HeroSectionProps> = ({
  activeSlideIndex,
  onSelectSlide,
  onOpenClinicPreview,
}) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const currentSlide = HERO_SLIDES[activeSlideIndex];

  useEffect(() => {
    const timer = window.setInterval(() => {
      onSelectSlide((activeSlideIndex + 1) % HERO_SLIDES.length);
    }, 7500);
    return () => window.clearInterval(timer);
  }, [activeSlideIndex, onSelectSlide]);

  const scrollToSection = (href: string) => {
    setMenuOpen(false);
    const id = href.replace('#', '');
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      id="home"
      className="editorial-panel relative overflow-hidden border border-white/15 bg-[#071D2C] text-white min-h-[680px] lg:min-h-[760px] flex flex-col justify-between shadow-[0_30px_80px_rgba(3,12,20,0.45)]"
    >
      {/* Background Photography with Cinematic Slide Transition */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentSlide.id}
          initial={{ opacity: 0.25, scale: 1.04 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0.15 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="absolute inset-0 z-0"
        >
          <img
            src={currentSlide.image}
            alt={currentSlide.imageAlt}
            referrerPolicy="no-referrer"
            className={`w-full h-full object-cover ${currentSlide.objectPosition}`}
          />
          {/* Deep Navy Atmospheric Overlay Scrim matching reference */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#071D2C]/96 via-[#071D2C]/72 to-[#071D2C]/22" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#071D2C]/90 via-transparent to-[#071D2C]/45" />
        </motion.div>
      </AnimatePresence>

      {/* Top Delicate Orbital Arcs inspired by YU.MED glass bubbles */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-[36%] h-[420px] w-[420px] rounded-full border border-white/10 bg-[radial-gradient(circle_at_30%_30%,rgba(255,255,255,0.12),rgba(110,170,165,0.03)_55%,transparent_75%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-[-160px] left-[28%] h-[360px] w-[520px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(234,228,217,0.18),rgba(30,102,133,0.06)_52%,transparent_72%)] blur-xl"
      />

      {/* Top Navigation Bar — Exact Reference Structure */}
      <header className="relative z-30 flex items-center justify-between gap-4 px-6 sm:px-10 lg:px-14 pt-6 pb-4">
        {/* Zone 1: Brand Wordmark */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            scrollToSection('#home');
          }}
          className="font-serif text-xl sm:text-2xl tracking-[0.18em] font-medium text-white whitespace-nowrap shrink-0"
        >
          BHAVIKA HEALTHCARE
        </a>

        {/* Zone 2: Clean Single-Line Nav Links */}
        <nav
          aria-label="Primary navigation"
          className="hidden xl:flex items-center gap-7 text-[13px] font-medium tracking-[0.04em] text-white/85"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => {
                e.preventDefault();
                scrollToSection(link.href);
              }}
              className="relative whitespace-nowrap shrink-0 py-1 hover:text-white transition-colors after:absolute after:left-0 after:bottom-0 after:h-[1px] after:w-0 after:bg-[#EAE4D9] hover:after:w-full after:transition-all after:duration-200"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Cream CTA Pill + Hamburger */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#appointment"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection('#appointment');
            }}
            className="hidden sm:inline-flex items-center gap-3 rounded-full bg-[#F7F5EF] pl-5 pr-2 py-2 text-[12px] font-semibold tracking-[0.06em] uppercase text-[#071D2C] hover:bg-white transition-colors whitespace-nowrap shrink-0"
          >
            <span>Book an Appointment</span>
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#071D2C] text-white">
              <ArrowRight className="h-4 w-4" />
            </span>
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            aria-label="Open navigation menu"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-[#071D2C]/45 text-white hover:bg-white/15 transition-colors"
          >
            <Menu className="h-5 w-5" />
          </button>
        </div>
      </header>

      {/* Main Hero Grid Content */}
      <div className="relative z-20 flex-1 grid grid-cols-1 lg:grid-cols-12 items-center gap-8 px-6 sm:px-10 lg:px-14 pt-6 pb-8">
        {/* Left Editorial Column */}
        <div className="lg:col-span-7 max-w-2xl">
          {/* Sub-kicker matching YU.MED */}
          <div className="flex items-center gap-4 text-[12px] tracking-[0.2em] text-[#EAE4D9]/85 mb-6">
            <span className="tabular-nums font-medium">{currentSlide.index}</span>
            <span className="h-[1px] w-12 bg-white/40" aria-hidden="true" />
            <span className="uppercase">{currentSlide.kicker}</span>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={currentSlide.id}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            >
              <h1 className="font-serif text-[clamp(3.1rem,6.4vw,5.4rem)] leading-[0.98] font-normal tracking-[-0.015em] text-white">
                <span className="block">{currentSlide.headingLine1}</span>
                <span className="block italic text-[#F7F5EF]">{currentSlide.headingItalic}</span>
              </h1>

              <p className="mt-5 font-sans text-base sm:text-lg font-medium text-[#6EAAA5] tracking-wide">
                {currentSlide.hindiTagline}
              </p>

              <p className="mt-2 max-w-lg text-[15px] sm:text-base leading-relaxed text-[#EAE4D9]/90">
                {currentSlide.description}
              </p>
            </motion.div>
          </AnimatePresence>

          {/* Action Buttons matching reference */}
          <div className="mt-8 flex flex-wrap items-center gap-4 sm:gap-6">
            <a
              href="#appointment"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('#appointment');
              }}
              className="inline-flex items-center gap-4 rounded-full bg-[#F7F5EF] pl-6 pr-2 py-2.5 text-[12px] font-semibold tracking-[0.08em] uppercase text-[#071D2C] hover:bg-white transition-transform duration-200 hover:-translate-y-0.5 whitespace-nowrap"
            >
              <span>Book an Appointment</span>
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#071D2C] text-white">
                <ArrowRight className="h-4 w-4" />
              </span>
            </a>

            <button
              type="button"
              onClick={() => scrollToSection('#services')}
              className="text-[12px] font-semibold tracking-[0.12em] uppercase text-white/95 pb-1.5 border-b border-white/55 hover:border-[#6EAAA5] hover:text-[#EAE4D9] transition-colors whitespace-nowrap"
            >
              Explore Our Services
            </button>

            <a
              href={buildWhatsAppUrl(
                'Namaste, I would like to enquire about healthcare services and medicines at Bhavika Healthcare & Medical Store, Banwarla.'
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-[12px] font-semibold tracking-[0.1em] uppercase text-[#6EAAA5] hover:text-white transition-colors whitespace-nowrap"
            >
              <MessageCircle className="h-4 w-4" />
              <span>Contact on WhatsApp</span>
            </a>
          </div>
        </div>

        {/* Right Floating Circular Glass Card — Matching YU.MED */}
        <div className="lg:col-span-5 relative flex flex-col items-start lg:items-end justify-center gap-6 min-h-[180px] lg:min-h-[340px]">
          <motion.button
            type="button"
            onClick={() => scrollToSection(currentSlide.circleTarget)}
            whileHover={{ scale: 1.03 }}
            transition={{ duration: 0.25 }}
            className="hidden sm:flex group relative h-52 w-52 lg:h-60 lg:w-60 rounded-full border border-white/30 bg-[#0E2C40]/38 backdrop-blur-md flex-col items-center justify-center text-center px-7 shadow-[0_24px_60px_rgba(0,0,0,0.28)]"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-2 rounded-full border border-white/15"
            />
            <p className="font-serif italic text-xl leading-snug text-[#F7F5EF]">
              {currentSlide.circleNote}
            </p>
            <span className="mt-4 flex h-10 w-10 items-center justify-center rounded-full border border-white/40 text-white group-hover:bg-[#F7F5EF] group-hover:text-[#071D2C] transition-colors">
              <ArrowRight className="h-4 w-4" />
            </span>
          </motion.button>
        </div>
      </div>

      {/* Bottom Bar: 01 02 03 Slider Indicators + Mini Clinic Preview Card */}
      <div className="relative z-20 flex flex-col sm:flex-row sm:items-end justify-between gap-5 px-6 sm:px-10 lg:px-14 pb-7">
        {/* Slider Indicators */}
        <div className="flex items-center gap-6" role="tablist" aria-label="Hero slides">
          {HERO_SLIDES.map((slide, idx) => {
            const active = idx === activeSlideIndex;
            return (
              <button
                key={slide.id}
                type="button"
                role="tab"
                aria-selected={active}
                aria-label={`Show slide ${slide.index}: ${slide.headingLine1}`}
                onClick={() => onSelectSlide(idx)}
                className={`relative pb-2 text-[13px] tracking-[0.14em] tabular-nums transition-colors ${
                  active ? 'text-white font-semibold' : 'text-white/50 hover:text-white/85'
                }`}
              >
                {slide.index}
                <span
                  className={`absolute left-0 right-0 bottom-0 h-[2px] rounded-full transition-all duration-300 ${
                    active ? 'bg-[#F7F5EF] scale-x-100' : 'bg-white/20 scale-x-50 opacity-0'
                  }`}
                />
              </button>
            );
          })}
          <span className="hidden md:inline-block ml-2 text-[12px] text-white/60 tracking-wide">
            Ramsari Road, Banwarla · Rajasthan 341503
          </span>
        </div>

        {/* Bottom-Right Rounded Mini Clinic Preview Card matching YU.MED */}
        <button
          type="button"
          onClick={onOpenClinicPreview}
          className="group flex items-center gap-4 rounded-[22px] border border-white/25 bg-[#071D2C]/55 backdrop-blur-md p-2 pr-4 max-w-[330px] text-left hover:border-white/45 transition-colors"
        >
          <div className="h-16 w-24 shrink-0 overflow-hidden rounded-[15px] bg-[#0E2C40]">
            <img
              src={ASSETS.clinicInterior}
              alt="Preview of Bhavika Healthcare & Medical Store clinic interior"
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
            />
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-[12px] font-medium leading-snug text-white">
              Discover Bhavika Healthcare
            </p>
            <p className="mt-0.5 text-[11px] text-[#EAE4D9]/75 truncate">
              Banwarla, Rajasthan 341503
            </p>
          </div>
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/35 text-white group-hover:bg-[#F7F5EF] group-hover:text-[#071D2C] transition-colors">
            <Play className="h-3.5 w-3.5 ml-0.5" />
          </span>
        </button>
      </div>

      {/* Full Slide-Out Navigation Drawer (Mobile + Desktop Hamburger) */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex justify-end bg-[#071D2C]/70 backdrop-blur-sm"
            onClick={() => setMenuOpen(false)}
          >
            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="flex h-full w-full max-w-md flex-col justify-between bg-[#071D2C] p-8 text-white border-l border-white/15"
            >
              <div>
                <div className="flex items-center justify-between pb-6 border-b border-white/15">
                  <span className="font-serif text-xl tracking-[0.16em]">BHAVIKA</span>
                  <button
                    type="button"
                    onClick={() => setMenuOpen(false)}
                    aria-label="Close navigation menu"
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-white/25 hover:bg-white/15"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>

                <nav className="mt-8 flex flex-col gap-5">
                  {[
                    ...NAV_LINKS,
                    { label: 'Timings', href: '#schedule' },
                    { label: 'Appointment', href: '#appointment' },
                    { label: 'FAQ', href: '#faq' },
                  ].map((link, idx) => (
                    <a
                      key={link.href}
                      href={link.href}
                      onClick={(e) => {
                        e.preventDefault();
                        scrollToSection(link.href);
                      }}
                      className="flex items-center justify-between font-serif text-3xl text-[#F7F5EF] hover:text-[#6EAAA5] transition-colors"
                    >
                      <span>{link.label}</span>
                      <span className="text-sm font-sans text-white/40 tabular-nums">
                        0{idx + 1}
                      </span>
                    </a>
                  ))}
                </nav>
              </div>

              <div className="space-y-4 pt-6 border-t border-white/15 text-sm text-[#EAE4D9]/85">
                <div className="flex items-start gap-3">
                  <MapPin className="h-4 w-4 shrink-0 mt-1 text-[#6EAAA5]" />
                  <p>{CLINIC_INFO.fullAddress}</p>
                </div>
                <div className="flex flex-wrap gap-3">
                  <a
                    href={`tel:+91${CLINIC_INFO.phonePrimary}`}
                    className="inline-flex items-center gap-2 rounded-full border border-white/25 px-4 py-2.5 text-xs font-semibold hover:bg-white/10"
                  >
                    <Phone className="h-3.5 w-3.5" />
                    <span>{CLINIC_INFO.phonePrimary}</span>
                  </a>
                  <a
                    href={buildWhatsAppUrl('Namaste, I want to contact Bhavika Healthcare & Medical Store.')}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-[#F7F5EF] px-4 py-2.5 text-xs font-semibold text-[#071D2C] hover:bg-white"
                  >
                    <MessageCircle className="h-3.5 w-3.5" />
                    <span>WhatsApp</span>
                  </a>
                </div>
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
