import Image from "next/image";

type BuyTwoGetOneOfferProps = {
  /** Destination for the order CTA. Defaults to the existing flash-sale form anchor. */
  ctaHref?: string;
  /** Optional class names for spacing or page-specific composition. */
  className?: string;
};

const PRODUCT_IMAGE =
  "https://ik.imagekit.io/j1e78ujalr/DiifuserWithOils/RealCodexImg.png";

export default function BuyTwoGetOneOffer({
  ctaHref = "#order-form-start",
  className = "",
}: BuyTwoGetOneOfferProps) {
  return (
    <section
      aria-label="ScentMason diffuser offer"
      className={`bg-[var(--background)] px-4 py-10 sm:px-6 sm:py-14 lg:py-20 ${className}`}
    >
      <div className="mx-auto w-full max-w-6xl">
        <div className="mx-auto max-w-3xl text-center">
        
          <h2 className="mt-3 text-balance text-[clamp(2rem,8vw,3.5rem)] font-black leading-[1.02] tracking-[-0.045em] text-[var(--primary)]">
            Buy 2 diffusers,
            <span className="block text-[var(--accent)]">get 1 complete set free</span>
          </h2>
        </div>

        <div className="mx-auto mt-7 grid max-w-5xl items-center gap-6 sm:mt-9 sm:gap-8 lg:grid-cols-2 lg:gap-12">
          <figure className="mx-auto w-full max-w-[520px] overflow-hidden rounded-[1.75rem] border border-[var(--border)] bg-white p-2 shadow-[0_24px_70px_rgba(59,31,14,0.12)] sm:p-3">
            <Image
              src={PRODUCT_IMAGE}
              alt="ScentMason diffusers, fragrance oils, and the complete set"
              width={1200}
              height={1600}
              priority
              sizes="(max-width: 640px) calc(100vw - 48px), (max-width: 1024px) 520px, 46vw"
              className="h-auto w-full rounded-[1.25rem] object-contain"
            />
          </figure>

          <div className="mx-auto w-full max-w-xl lg:max-w-none">
            <div className="rounded-3xl border border-[var(--border)] bg-white p-5 shadow-[0_18px_55px_rgba(59,31,14,0.08)] sm:p-7">
              <p className="text-sm font-bold uppercase tracking-[0.12em] text-[var(--text-muted)]">
                Your offer price
              </p>
              <p className="mt-2 text-[2.65rem] font-black leading-none tracking-[-0.05em] text-[var(--primary)] sm:text-5xl">
                ₦49,990
              </p>
              <p className="mt-2 text-base font-semibold leading-6 text-[var(--text-muted)] sm:text-lg">
                for 2 diffusers. Receive the third complete set free.
              </p>

              <div className="my-5 h-px bg-[var(--border)] sm:my-6" />

              <div className="rounded-2xl bg-[var(--surface)] px-4 py-4 sm:px-5">
                <p className="text-lg font-extrabold leading-snug text-[var(--primary)] sm:text-xl">
                  About ₦16,700 per diffuser with this offer
                </p>
                <p className="mt-1.5 text-sm leading-5 text-[var(--text-muted)]">
                  This effective price applies only when you take the offer.
                </p>
              </div>

              <p className="mt-5 text-sm leading-6 text-[var(--text-muted)] sm:mt-6 sm:text-base">
                <span className="font-bold text-[var(--primary)]">Single diffuser:</span>{" "}
                ₦26,990 for 1 diffuser
              </p>

              <a
                href={ctaHref}
                className="mt-6 inline-flex min-h-16 w-full items-center justify-center rounded-2xl bg-[var(--primary)] px-6 py-4 text-center text-base font-black leading-tight text-white shadow-[0_12px_28px_rgba(59,31,14,0.2)] transition hover:bg-[var(--primary-hover)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)] active:scale-[0.99] sm:mt-7 sm:text-lg"
              >
                Claim the 3-set offer
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
