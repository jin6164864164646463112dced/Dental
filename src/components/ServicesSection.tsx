import {
  Activity,
  Anchor,
  ArrowUpRight,
  Heart,
  ShieldCheck,
  Smile,
  Sun,
} from 'lucide-react';
import { CLINIC_CONFIG, type ServiceItem } from '../config/clinic';

function ServiceIcon({ icon }: { icon: ServiceItem['icon'] }) {
  const iconClass = 'w-5 h-5 text-teal-700';
  switch (icon) {
    case 'activity':
      return <Activity className={iconClass} aria-hidden="true" />;
    case 'anchor':
      return <Anchor className={iconClass} aria-hidden="true" />;
    case 'sun':
      return <Sun className={iconClass} aria-hidden="true" />;
    case 'smile':
      return <Smile className={iconClass} aria-hidden="true" />;
    case 'heart':
      return <Heart className={iconClass} aria-hidden="true" />;
    case 'shield':
      return <ShieldCheck className={iconClass} aria-hidden="true" />;
  }
}

export function ServicesSection() {
  return (
    <section
      id="services"
      className="scroll-mt-20 py-16 sm:py-20 lg:py-24 bg-white border-t border-slate-100"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold text-teal-700">Dental Services</p>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-navy-900">
            Comprehensive care under one roof
          </h2>
          <p className="mt-3 text-base text-slate-600 leading-relaxed">
            From routine cleanings to complex tooth restoration, every visit starts with a careful
            diagnosis and clear options tailored to your comfort.
          </p>
        </div>

        <div className="mt-10 sm:mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {CLINIC_CONFIG.services.map((service) => (
            <article
              key={service.id}
              className="group flex flex-col rounded-xl border border-slate-200/90 bg-white p-6 transition-colors duration-200 hover:border-teal-600/50 hover:bg-mint-50/40"
            >
              <div className="flex items-center justify-between gap-4">
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-mint-50 border border-mint-200/70">
                  <ServiceIcon icon={service.icon} />
                </div>
                <span className="font-display text-xs font-semibold text-slate-400 tabular-nums">
                  {service.number}
                </span>
              </div>

              <h3 className="mt-5 font-display text-xl font-semibold tracking-tight text-navy-900">
                {service.title}
              </h3>

              <p className="mt-2.5 text-sm sm:text-[15px] leading-relaxed text-slate-600 flex-1">
                {service.description}
              </p>

              <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
                <p className="text-xs font-medium text-slate-500 tabular-nums">
                  {service.duration}
                  <span aria-hidden="true" className="mx-1.5 text-slate-300">
                    ·
                  </span>
                  {service.highlight}
                </p>

                <a
                  href={CLINIC_CONFIG.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Book ${service.title} on WhatsApp`}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-teal-700 hover:text-navy-900 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 rounded-sm"
                >
                  <span>Enquire</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
