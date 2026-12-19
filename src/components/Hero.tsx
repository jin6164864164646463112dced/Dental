import { Phone, Star } from 'lucide-react';
import { CLINIC_CONFIG } from '../config/clinic';
import { ClinicImage } from './ClinicImage';
import { WhatsAppIcon } from './WhatsAppIcon';

export function Hero() {
  return (
    <section
      id="top"
      className="bg-gradient-to-b from-mint-50/70 via-white to-white pt-10 pb-12 sm:pt-14 sm:pb-16 lg:pt-16 lg:pb-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Column: Core message & CTAs */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            {/* Unboxed Trust Line */}
            <div className="flex items-center gap-2 text-sm font-medium text-teal-800 mb-5">
              <span className="inline-flex items-center gap-0.5 text-amber-500" aria-hidden="true">
                <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
              </span>
              <span>{CLINIC_CONFIG.trustSummary}</span>
            </div>

            <h1 className="font-display text-[clamp(2.2rem,4.4vw,3.5rem)] font-bold leading-[1.1] tracking-tight text-navy-900">
              {CLINIC_CONFIG.tagline}
            </h1>

            <p className="mt-5 text-base sm:text-lg leading-relaxed text-slate-600 max-w-xl">
              {CLINIC_CONFIG.heroSubtitle}
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-8 flex flex-col sm:flex-row sm:items-center gap-3.5">
              <a
                href={CLINIC_CONFIG.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-lg bg-teal-700 px-6 py-3 text-base font-semibold text-white hover:bg-teal-800 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 focus-visible:ring-offset-2"
              >
                <WhatsAppIcon className="w-5 h-5 shrink-0" />
                <span>Book on WhatsApp</span>
              </a>

              <a
                href={CLINIC_CONFIG.phoneHref}
                className="inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-lg border border-navy-900/20 bg-white px-6 py-3 text-base font-semibold text-navy-900 hover:bg-mint-50 hover:border-teal-700/40 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy-900 focus-visible:ring-offset-2"
              >
                <Phone className="w-4 h-4 text-teal-700 shrink-0" aria-hidden="true" />
                <span>Call Now</span>
              </a>
            </div>

            {/* Quiet Location & Timing Context */}
            <p className="mt-6 text-sm text-slate-500">
              {CLINIC_CONFIG.neighborhood}, {CLINIC_CONFIG.city}
              <span aria-hidden="true" className="mx-2 text-slate-300">
                ·
              </span>
              <span className="tabular-nums">{CLINIC_CONFIG.hoursShort}</span>
            </p>
          </div>

          {/* Right Column: Clinic Interior Photography */}
          <div className="lg:col-span-6 flex">
            <ClinicImage
              src={CLINIC_CONFIG.images.hero}
              alt={CLINIC_CONFIG.images.heroAlt}
              fallbackLabel={CLINIC_CONFIG.name}
              containerClassName="w-full rounded-2xl border border-slate-200/80 aspect-[16/10] lg:aspect-auto lg:h-full lg:min-h-[380px] shadow-[0_8px_30px_rgba(11,31,58,0.06)]"
              className="w-full h-full object-cover"
              loading="eager"
            />
          </div>
        </div>

        {/* Full-Width Hairline Proof & Highlights Row */}
        <div className="mt-12 lg:mt-14 pt-8 border-t border-slate-200/80 grid grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-6">
          {CLINIC_CONFIG.quickHighlights.map((item) => (
            <div key={item.label}>
              <p className="text-xs font-medium text-teal-800">{item.label}</p>
              <p className="mt-1 text-sm sm:text-[15px] font-semibold text-navy-900 tabular-nums">
                {item.value}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
