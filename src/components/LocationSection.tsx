import { Clock, ExternalLink, MapPin, Phone } from 'lucide-react';
import { CLINIC_CONFIG } from '../config/clinic';
import { WhatsAppIcon } from './WhatsAppIcon';

export function LocationSection() {
  return (
    <section
      id="contact"
      className="scroll-mt-20 py-16 sm:py-20 lg:py-24 bg-mint-50/55 border-t border-slate-200/60"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Left Column: Timings, Address & Direct Contact */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <p className="text-sm font-semibold text-teal-700">Visit &amp; Contact</p>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-navy-900">
                Find us in {CLINIC_CONFIG.neighborhood}
              </h2>
              <p className="mt-3 text-base text-slate-600 leading-relaxed">
                Conveniently located with ground-floor access and patient parking. Walk-ins are
                welcome, though booking ahead ensures zero wait time.
              </p>

              <div className="mt-8 space-y-6">
                {/* Address */}
                <div className="flex items-start gap-3.5">
                  <MapPin className="w-5 h-5 text-teal-700 shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <h3 className="font-display text-sm font-semibold text-navy-900">
                      Clinic Address
                    </h3>
                    <p className="mt-1 text-sm text-slate-700 leading-relaxed">
                      {CLINIC_CONFIG.addressLine1}
                      <br />
                      {CLINIC_CONFIG.addressLine2}
                    </p>
                    <p className="mt-1 text-xs text-slate-500">{CLINIC_CONFIG.landmark}</p>
                    <a
                      href={CLINIC_CONFIG.mapExternalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2 inline-flex items-center gap-1.5 text-sm font-semibold text-teal-700 hover:text-navy-900 transition-colors"
                    >
                      <span>Open in Google Maps</span>
                      <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>

                {/* Timings */}
                <div className="flex items-start gap-3.5 pt-6 border-t border-slate-200/80">
                  <Clock className="w-5 h-5 text-teal-700 shrink-0 mt-0.5" aria-hidden="true" />
                  <div className="w-full">
                    <h3 className="font-display text-sm font-semibold text-navy-900">
                      Clinic Timings
                    </h3>
                    <dl className="mt-2 space-y-1.5">
                      {CLINIC_CONFIG.hoursList.map((row) => (
                        <div
                          key={row.days}
                          className="flex flex-wrap items-center justify-between gap-x-4 text-sm"
                        >
                          <dt className="text-slate-600">{row.days}</dt>
                          <dd className="font-semibold text-navy-900 tabular-nums">{row.time}</dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                </div>

                {/* Phone */}
                <div className="flex items-start gap-3.5 pt-6 border-t border-slate-200/80">
                  <Phone className="w-5 h-5 text-teal-700 shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <h3 className="font-display text-sm font-semibold text-navy-900">
                      Phone &amp; WhatsApp
                    </h3>
                    <a
                      href={CLINIC_CONFIG.phoneHref}
                      className="mt-1 inline-block text-base font-semibold text-navy-900 hover:text-teal-700 transition-colors tabular-nums"
                    >
                      {CLINIC_CONFIG.phoneDisplay}
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Embedded Google Map */}
          <div className="lg:col-span-7 flex">
            <div className="w-full overflow-hidden rounded-2xl border border-slate-200/90 bg-white min-h-[340px] lg:min-h-[420px] shadow-[0_8px_30px_rgba(11,31,58,0.05)]">
              <iframe
                title={`${CLINIC_CONFIG.name} Location Map — ${CLINIC_CONFIG.neighborhood}, ${CLINIC_CONFIG.city}`}
                src={CLINIC_CONFIG.mapEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full min-h-[340px] lg:min-h-[420px] border-0"
                allowFullScreen
              />
            </div>
          </div>
        </div>

        {/* Clean WhatsApp CTA Banner */}
        <div className="mt-14 lg:mt-16 rounded-2xl bg-navy-900 px-6 py-10 sm:px-10 sm:py-12 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="max-w-xl">
            <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-white">
              Ready for a calm, comfortable dental visit?
            </h3>
            <p className="mt-2.5 text-sm sm:text-base text-slate-300 leading-relaxed">
              Message us on WhatsApp with your preferred day and time—our front desk confirms most
              appointments within 15 minutes during clinic hours.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
            <a
              href={CLINIC_CONFIG.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-lg bg-teal-600 px-6 py-3 text-base font-semibold text-white hover:bg-teal-700 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mint-200 focus-visible:ring-offset-2 focus-visible:ring-offset-navy-900"
            >
              <WhatsAppIcon className="w-5 h-5 shrink-0" />
              <span>Book Appointment</span>
            </a>

            <a
              href={CLINIC_CONFIG.phoneHref}
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg border border-white/25 px-6 py-3 text-base font-semibold text-white hover:bg-white/10 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-navy-900"
            >
              <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Call Now</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
