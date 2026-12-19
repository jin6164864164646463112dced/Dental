import { Check, ShieldCheck } from 'lucide-react';
import { CLINIC_CONFIG } from '../config/clinic';
import { ClinicImage } from './ClinicImage';
import { WhatsAppIcon } from './WhatsAppIcon';

export function AboutDoctorSection() {
  const { doctor, hygieneHighlights, images } = CLINIC_CONFIG;

  return (
    <section
      id="about-doctor"
      className="scroll-mt-20 py-16 sm:py-20 lg:py-24 bg-mint-50/55 border-t border-slate-200/60"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Part 1: Doctor Portrait & Profile */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-5">
            <ClinicImage
              src={images.doctor}
              alt={images.doctorAlt}
              fallbackLabel={doctor.name}
              containerClassName="w-full max-w-md mx-auto lg:max-w-none aspect-[3/4] rounded-2xl border border-slate-200/80 shadow-[0_8px_30px_rgba(11,31,58,0.06)]"
              className="w-full h-full object-cover object-top"
              loading="lazy"
            />
          </div>

          <div className="lg:col-span-7">
            <p className="text-sm font-semibold text-teal-700">About the Doctor</p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-navy-900">
              {doctor.name}
            </h2>
            <p className="mt-2 text-sm sm:text-base font-medium text-teal-800">
              {doctor.credentials}
            </p>
            <p className="mt-1 text-sm text-slate-600 tabular-nums">
              {doctor.experience}
              <span aria-hidden="true" className="mx-2 text-slate-300">
                ·
              </span>
              {doctor.registration}
            </p>

            <p className="mt-5 text-base leading-relaxed text-slate-700 max-w-2xl">
              {doctor.bio}
            </p>

            <ul className="mt-6 space-y-3">
              {doctor.approachPoints.map((point) => (
                <li key={point} className="flex items-start gap-3 text-sm sm:text-[15px] text-navy-900">
                  <Check
                    className="w-5 h-5 text-teal-700 shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>{point}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8">
              <a
                href={CLINIC_CONFIG.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-lg bg-navy-900 px-6 py-3 text-sm sm:text-base font-semibold text-white hover:bg-navy-800 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy-900 focus-visible:ring-offset-2"
              >
                <WhatsAppIcon className="w-4 h-4 shrink-0" />
                <span>Book a Consultation</span>
              </a>
            </div>
          </div>
        </div>

        {/* Part 2: Clinic Hygiene & Sterilization Highlights */}
        <div className="mt-16 lg:mt-20 pt-14 border-t border-slate-200/80 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-7 order-2 lg:order-1">
            <div className="flex items-center gap-2 text-sm font-semibold text-teal-700">
              <ShieldCheck className="w-4 h-4" aria-hidden="true" />
              <span>Hygiene &amp; Sterilization</span>
            </div>
            <h3 className="mt-2 font-display text-2xl sm:text-3xl font-bold tracking-tight text-navy-900">
              Strict 6-step sterilization for every single patient
            </h3>

            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-6">
              {hygieneHighlights.map((item) => (
                <div key={item.title} className="pt-4 border-t border-slate-200/90">
                  <h4 className="font-display text-base font-semibold text-navy-900">
                    {item.title}
                  </h4>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 order-1 lg:order-2">
            <ClinicImage
              src={images.sterilization}
              alt={images.sterilizationAlt}
              fallbackLabel="Class-B Sterilization Suite"
              containerClassName="w-full aspect-[4/3] rounded-2xl border border-slate-200/80 shadow-[0_8px_30px_rgba(11,31,58,0.06)]"
              className="w-full h-full object-cover"
              loading="lazy"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
