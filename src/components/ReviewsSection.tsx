import { Star } from 'lucide-react';
import { CLINIC_CONFIG } from '../config/clinic';

export function ReviewsSection() {
  return (
    <section
      id="reviews"
      className="scroll-mt-20 py-16 sm:py-20 lg:py-24 bg-white border-t border-slate-100"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
          <div className="max-w-xl">
            <p className="text-sm font-semibold text-teal-700">Patient Reviews</p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-navy-900">
              Trusted by families across Chennai
            </h2>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <span className="font-display text-3xl font-bold text-navy-900 tabular-nums">
              {CLINIC_CONFIG.ratingValue}
            </span>
            <div>
              <div className="flex items-center gap-0.5" aria-label="4.9 out of 5 stars">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star
                    key={star}
                    className="w-4 h-4 fill-amber-400 text-amber-400"
                    aria-hidden="true"
                  />
                ))}
              </div>
              <p className="mt-0.5 text-xs font-medium text-slate-600 tabular-nums">
                Based on {CLINIC_CONFIG.reviewCountLabel}
              </p>
            </div>
          </div>
        </div>

        <div className="mt-10 sm:mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          {CLINIC_CONFIG.reviews.map((review) => (
            <article
              key={review.id}
              className="flex flex-col rounded-xl border border-slate-200/90 bg-white p-6"
            >
              <div className="flex items-center justify-between gap-2">
                <div
                  className="flex items-center gap-0.5"
                  aria-label={`${review.rating} out of 5 stars`}
                >
                  {Array.from({ length: review.rating }).map((_, idx) => (
                    <Star
                      key={idx}
                      className="w-4 h-4 fill-amber-400 text-amber-400"
                      aria-hidden="true"
                    />
                  ))}
                </div>
                <span className="text-xs font-medium text-slate-500">Google Review</span>
              </div>

              <blockquote className="mt-4 text-sm sm:text-[15px] leading-relaxed text-slate-700 flex-1">
                &ldquo;{review.comment}&rdquo;
              </blockquote>

              <div className="mt-6 pt-4 border-t border-slate-100 flex items-center gap-3">
                <div
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-mint-100 text-teal-800 font-display text-xs font-bold shrink-0"
                  aria-hidden="true"
                >
                  {review.initials}
                </div>
                <div className="min-w-0">
                  <p className="font-display text-sm font-semibold text-navy-900 truncate">
                    {review.name}
                  </p>
                  <p className="text-xs text-slate-500 truncate">
                    {review.treatment}
                    <span aria-hidden="true" className="mx-1.5 text-slate-300">
                      ·
                    </span>
                    {review.date}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
