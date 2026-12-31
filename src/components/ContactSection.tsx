import React, { useState } from 'react';
import {
  MapPin,
  Phone,
  MessageCircle,
  Navigation,
  User,
  ArrowRight,
  CheckCircle2,
  AlertCircle,
} from 'lucide-react';
import { CLINIC_INFO, buildWhatsAppUrl } from '../data/clinicData';

export const ContactSection: React.FC = () => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [sentUrl, setSentUrl] = useState<string | null>(null);

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim().length < 2 || message.trim().length < 4) {
      setError('Please enter your name and a short message.');
      return;
    }
    setError('');
    const textLines = [
      'Namaste, I am reaching out through the Bhavika Healthcare & Medical Store website.',
      `Name: ${name.trim()}`,
    ];
    if (phone.trim()) textLines.push(`Phone: ${phone.trim()}`);
    textLines.push(`Message: ${message.trim()}`);
    const url = buildWhatsAppUrl(textLines.join('\n'));
    setSentUrl(url);

    const a = document.createElement('a');
    a.href = url;
    a.target = '_blank';
    a.rel = 'noopener noreferrer';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  return (
    <section
      id="contact"
      className="editorial-panel relative overflow-hidden bg-[#071D2C] text-white border border-white/15 px-6 sm:px-10 lg:px-14 py-12 lg:py-16 shadow-[0_30px_80px_rgba(3,12,20,0.4)]"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
        {/* Left Column — Verified Location, Contacts, Direct Buttons */}
        <div className="lg:col-span-5 flex flex-col justify-between gap-8">
          <div>
            <div className="flex items-center gap-4 text-[12px] tracking-[0.2em] text-[#EAE4D9]/80 mb-5">
              <span className="tabular-nums font-medium">07</span>
              <span className="h-[1px] w-12 bg-white/35" aria-hidden="true" />
              <span className="uppercase">Contact &amp; Location</span>
            </div>

            <h2 className="font-serif text-[clamp(2.5rem,4.4vw,3.9rem)] leading-[0.98] font-normal text-white">
              Visit Us in <span className="italic text-[#EAE4D9]">Banwarla.</span>
            </h2>

            <p className="mt-4 text-[15px] leading-relaxed text-[#EAE4D9]/82">
              {CLINIC_INFO.areaHindi} — दवाई की उपलब्धता या स्वास्थ्य जाँच के लिए सीधे कॉल या WhatsApp करें।
            </p>

            <div className="mt-8 space-y-5 text-[14.5px]">
              <div className="flex items-start gap-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/25 bg-white/8 text-[#6EAAA5]">
                  <MapPin className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-[11px] uppercase tracking-[0.14em] text-[#EAE4D9]/60">
                    Address
                  </p>
                  <p className="mt-0.5 text-white leading-relaxed">
                    {CLINIC_INFO.addressLine1},
                    <br />
                    {CLINIC_INFO.addressLine2}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/25 bg-white/8 text-[#6EAAA5]">
                  <User className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-[11px] uppercase tracking-[0.14em] text-[#EAE4D9]/60">
                    Proprietor / संचालक
                  </p>
                  <p className="mt-0.5 text-white">
                    {CLINIC_INFO.owner}{' '}
                    <span className="text-[#EAE4D9]/70">({CLINIC_INFO.ownerHindi})</span>
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/25 bg-white/8 text-[#6EAAA5]">
                  <Phone className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-[11px] uppercase tracking-[0.14em] text-[#EAE4D9]/60">
                    Phone Numbers
                  </p>
                  <div className="mt-1 flex flex-wrap gap-4 tabular-nums">
                    <a
                      href={`tel:+91${CLINIC_INFO.phonePrimary}`}
                      className="text-white font-semibold hover:text-[#6EAAA5] transition-colors"
                    >
                      {CLINIC_INFO.phonePrimary}
                    </a>
                    <span className="text-white/30" aria-hidden="true">
                      /
                    </span>
                    <a
                      href={`tel:+91${CLINIC_INFO.phoneSecondary}`}
                      className="text-white font-semibold hover:text-[#6EAAA5] transition-colors"
                    >
                      {CLINIC_INFO.phoneSecondary}
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap gap-3">
            <a
              href={buildWhatsAppUrl(
                'Namaste, I want to contact Bhavika Healthcare & Medical Store, Banwarla.'
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 rounded-full bg-[#F7F5EF] px-5 py-3 text-[12px] font-semibold tracking-[0.08em] uppercase text-[#071D2C] hover:bg-white transition-colors"
            >
              <MessageCircle className="h-4 w-4" />
              <span>WhatsApp</span>
            </a>

            <a
              href={`tel:+91${CLINIC_INFO.phonePrimary}`}
              className="inline-flex items-center gap-2.5 rounded-full border border-white/30 px-5 py-3 text-[12px] font-semibold tracking-[0.08em] uppercase text-white hover:bg-white/10 transition-colors"
            >
              <Phone className="h-4 w-4" />
              <span>Call Now</span>
            </a>

            <a
              href={CLINIC_INFO.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 rounded-full border border-[#6EAAA5]/55 px-5 py-3 text-[12px] font-semibold tracking-[0.08em] uppercase text-[#6EAAA5] hover:bg-[#6EAAA5] hover:text-[#071D2C] transition-colors"
            >
              <Navigation className="h-4 w-4" />
              <span>Directions</span>
            </a>
          </div>
        </div>

        {/* Right Column — Google Map Embed + Quick Contact Message Form */}
        <div className="lg:col-span-7 flex flex-col gap-6">
          <div className="overflow-hidden rounded-[26px] border border-white/20 bg-[#0E2C40] h-[270px] sm:h-[300px]">
            <iframe
              title="Bhavika Healthcare & Medical Store location map in Banwarla, Rajasthan"
              src={CLINIC_INFO.mapsEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-full w-full border-0 grayscale-[20%] contrast-[1.03]"
            />
          </div>

          <form
            onSubmit={handleContactSubmit}
            noValidate
            className="rounded-[26px] border border-white/15 bg-[#0E2C40]/65 p-6 sm:p-7 space-y-4"
          >
            <div className="flex items-center justify-between gap-2">
              <h3 className="font-serif text-2xl text-white">Send a Quick Enquiry</h3>
              <span className="text-[11px] uppercase tracking-[0.14em] text-[#6EAAA5]">
                via WhatsApp
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your name *"
                aria-label="Your name"
                className="rounded-xl border border-white/18 bg-[#071D2C]/70 px-4 py-3 text-[14px] text-white placeholder:text-white/45 focus:border-[#6EAAA5] focus:outline-none"
              />
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="Mobile number (optional)"
                aria-label="Mobile number"
                className="rounded-xl border border-white/18 bg-[#071D2C]/70 px-4 py-3 text-[14px] text-white placeholder:text-white/45 tabular-nums focus:border-[#6EAAA5] focus:outline-none"
              />
            </div>

            <textarea
              rows={2}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Write your question or medicine availability enquiry *"
              aria-label="Message"
              className="w-full rounded-xl border border-white/18 bg-[#071D2C]/70 px-4 py-3 text-[14px] text-white placeholder:text-white/45 focus:border-[#6EAAA5] focus:outline-none resize-none"
            />

            {error && (
              <p className="flex items-center gap-1.5 text-[12px] text-amber-300">
                <AlertCircle className="h-3.5 w-3.5" />
                <span>{error}</span>
              </p>
            )}

            <div className="flex flex-wrap items-center justify-between gap-4">
              <button
                type="submit"
                className="inline-flex items-center gap-3 rounded-full bg-[#F7F5EF] pl-5 pr-2 py-2 text-[12px] font-semibold tracking-[0.08em] uppercase text-[#071D2C] hover:bg-white transition-colors"
              >
                <span>Send Message</span>
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#071D2C] text-white">
                  <ArrowRight className="h-4 w-4" />
                </span>
              </button>

              {sentUrl && (
                <a
                  href={sentUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[12px] font-medium text-[#6EAAA5] hover:underline"
                >
                  <CheckCircle2 className="h-4 w-4" />
                  <span>Open WhatsApp message</span>
                </a>
              )}
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};
