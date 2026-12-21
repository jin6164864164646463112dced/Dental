import { CLINIC_CONFIG } from '../config/clinic';
import { WhatsAppIcon } from './WhatsAppIcon';

export function Footer() {
  return (
    <>
      <footer className="bg-navy-950 text-slate-300 border-t border-white/10">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 pt-12 pb-[6.5rem] md:pb-[5.5rem]">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            <div>
              <p className="font-display text-lg font-bold text-white">{CLINIC_CONFIG.name}</p>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-400">
                {CLINIC_CONFIG.addressLine1}
                <br />
                {CLINIC_CONFIG.addressLine2}
              </p>
              <p className="mt-3 text-sm text-slate-300 tabular-nums">
                {CLINIC_CONFIG.hoursShort}
              </p>
            </div>

            <div>
              <p className="font-display text-sm font-semibold text-white">Quick Links</p>
              <ul className="mt-3 space-y-2">
                {CLINIC_CONFIG.navLinks.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="text-sm text-slate-400 hover:text-white transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="font-display text-sm font-semibold text-white">Appointments</p>
              <div className="mt-3 space-y-2.5">
                <a
                  href={CLINIC_CONFIG.phoneHref}
                  className="block text-sm font-medium text-white hover:text-mint-200 transition-colors tabular-nums"
                >
                  {CLINIC_CONFIG.phoneDisplay}
                </a>
                <a
                  href={CLINIC_CONFIG.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-mint-200 hover:text-white transition-colors"
                >
                  <WhatsAppIcon className="w-4 h-4 shrink-0" />
                  <span>Book on WhatsApp</span>
                </a>
              </div>
            </div>
          </div>

          <div className="mt-10 pt-6 border-t border-white/10 text-xs text-slate-500">
            <p>{CLINIC_CONFIG.footerNote}</p>
          </div>
        </div>
      </footer>

      {/* Compact Floating WhatsApp Button (keeps mobile sticky total well under 15% height) */}
      <a
        href={CLINIC_CONFIG.whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Book an appointment on WhatsApp"
        className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 inline-flex h-12 w-12 sm:h-13 sm:w-auto sm:px-5 items-center justify-center gap-2.5 rounded-full bg-teal-700 text-white shadow-[0_8px_24px_rgba(11,31,58,0.28)] hover:bg-teal-800 hover:-translate-y-0.5 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 focus-visible:ring-offset-2"
      >
        <WhatsAppIcon className="w-6 h-6 sm:w-5 sm:h-5 shrink-0" />
        <span className="hidden sm:inline text-sm font-semibold whitespace-nowrap">
          Book on WhatsApp
        </span>
      </a>
    </>
  );
}
