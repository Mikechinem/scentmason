"use client";

const TESTIMONIAL_IMAGES = [
  {
    src: "https://ik.imagekit.io/j1e78ujalr/scentmasonTestimonialsreal/temu-scentmason-testimonials/Screenshot%202026-09-20%20103935(1)_16px_readable.png?updatedAt=1791008760033",
    alt: "ScentMason customer review",
  },
  {
    src: "https://ik.imagekit.io/j1e78ujalr/scentmasonTestimonialsreal/temu-scentmason-testimonials/Screenshot%202026-09-20%20104000(1)_16px_readable.png?updatedAt=1791008760008",
    alt: "ScentMason customer review",
  },
  {
    src: "https://ik.imagekit.io/j1e78ujalr/scentmasonTestimonialsreal/temu-scentmason-testimonials/Screenshot%202026-09-20%20104029(1)_16px_readable.png?updatedAt=1791008759567",
    alt: "ScentMason customer review",
  },
  {
    src: "https://ik.imagekit.io/j1e78ujalr/scentmasonTestimonialsreal/temu-scentmason-testimonials/Screenshot%202026-09-20%20104047(1)_16px_readable.png?updatedAt=1791008759538",
    alt: "ScentMason customer review",
  },
  {
    src: "https://ik.imagekit.io/j1e78ujalr/scentmasonTestimonialsreal/temu-scentmason-testimonials/Screenshot%202026-09-20%20104534(1)_16px_readable.png?updatedAt=1791008759176",
    alt: "ScentMason customer review",
  },
];

export default function LiveTestimonial() {
  return (
    <section className="w-full bg-[#111111] py-10 text-white sm:py-14">
      <div className="mx-auto w-full max-w-6xl px-4">

        {/* Heading */}
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-[27px] font-bold leading-[1.2] tracking-tight text-white sm:text-[34px]">
            What real customers around the world are saying about the machine
          </h2>
        </div>

        {/* Live status */}
        <div className="mt-5 flex justify-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 shadow-sm">
            
            {/* Pulsing live dot */}
            <span className="relative flex h-3 w-3">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-500 opacity-60" />
              <span className="relative inline-flex h-3 w-3 rounded-full bg-green-500" />
            </span>

            <span className="text-[12px] font-bold uppercase tracking-[0.08em] text-white">
              Live customer reviews
            </span>
          </div>
        </div>

        {/* Testimonials */}
        <div className="mt-8">

          {/* Mobile */}
          <div className="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-3 md:hidden">
            {TESTIMONIAL_IMAGES.map((testimonial, index) => (
              <div
                key={testimonial.src}
                className="w-[80%] max-w-[360px] shrink-0 snap-start overflow-hidden rounded-2xl border border-black/10 bg-[#f7f7f5] shadow-sm"
              >
                <img
                  src={testimonial.src}
                  alt={testimonial.alt}
                  className="block h-auto w-full"
                  loading={index === 0 ? "eager" : "lazy"}
                  draggable={false}
                />
              </div>
            ))}
          </div>

          {/* Desktop */}
          <div className="hidden grid-cols-2 gap-5 md:grid lg:grid-cols-3">
            {TESTIMONIAL_IMAGES.map((testimonial, index) => (
              <div
                key={testimonial.src}
                className="overflow-hidden rounded-2xl border border-black/10 bg-[#f7f7f5] shadow-sm transition-transform duration-200 hover:-translate-y-0.5"
              >
                <img
                  src={testimonial.src}
                  alt={testimonial.alt}
                  className="block h-auto w-full"
                  loading={index < 3 ? "eager" : "lazy"}
                  draggable={false}
                />
              </div>
            ))}
          </div>

        </div>

        {/* Mobile scroll hint */}
        <div className="mt-4 flex justify-center md:hidden">
          <div className="inline-flex items-center gap-3 rounded-full border border-red-200 bg-red-50 px-5 py-2.5 text-sm font-bold text-red-800 shadow-sm">
            <span>Swipe to see more customer reviews</span>
            <svg
              viewBox="0 0 32 32"
              fill="none"
              aria-hidden="true"
              className="h-10 w-10 shrink-0 animate-pulse text-red-600"
            >
              <path d="M5 16h21m-9-9 9 9-9 9" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
        </div>

      </div>
    </section>
  );
}