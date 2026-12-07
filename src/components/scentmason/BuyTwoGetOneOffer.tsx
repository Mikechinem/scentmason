import Image from "next/image";
import OfferCountdown, { OFFER_ENDS_AT } from "@/components/scentmason/OfferCountdown";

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
      className={`bg-black px-4 py-10 text-white sm:px-6 sm:py-14 lg:py-20 ${className}`}
    >
      <div className="mx-auto w-full max-w-6xl">
        <div className="mx-auto max-w-3xl text-center">
        
          <h2 className="mt-3 text-balance text-[clamp(2rem,8vw,3.5rem)] font-black leading-[1.02] tracking-[-0.045em] text-white">
            Buy 2 diffusers,
            <span className="mt-1 block text-white underline decoration-white decoration-[3px] underline-offset-8">
              get 1 complete set free
            </span>
          </h2>
        </div>

        <div className="mx-auto mt-7 grid max-w-5xl items-center gap-6 sm:mt-9 sm:gap-8 lg:grid-cols-2 lg:gap-12">
          <figure className="mx-auto w-full max-w-[520px] overflow-hidden rounded-[1.75rem] border border-white/30 bg-white p-2 shadow-[0_24px_70px_rgba(0,0,0,0.35)] sm:p-3">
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
            <div className="rounded-3xl border border-white bg-white p-5 text-black shadow-[0_18px_55px_rgba(0,0,0,0.35)] sm:p-7">
              <p className="text-sm font-black uppercase tracking-[0.12em] text-black">
                Your offer price
              </p>
              <p className="mt-2 text-[2.65rem] font-black leading-none tracking-[-0.05em] text-black sm:text-5xl">
                ₦49,990
              </p>
              <p className="mt-2 text-base font-bold leading-6 text-black/80 sm:text-lg">
                When you buy 2 diffusers, you get 1 complete set free. This is a limited-time offer.
             </p>

              <div className="my-5 h-px bg-black/20 sm:my-6" />

              <div className="rounded-2xl bg-black px-4 py-4 text-white sm:px-5">
                <p className="text-lg font-black leading-snug text-white sm:text-xl">
                  About ₦16,700 per diffuser with this offer
                </p>
                <p className="mt-2 text-base font-bold leading-6 text-red-400 sm:text-lg">
                  This effective price applies only when you take the offer.
                </p>
              </div>

              <p className="mt-5 text-sm font-medium leading-6 text-black/80 sm:mt-6 sm:text-base">
                <span className="font-black text-black">Single diffuser = </span>{" "}
                ₦26,990 Per set.  
              </p>

              <a
                href={ctaHref}
                className="mt-6 inline-flex min-h-16 w-full items-center justify-center rounded-2xl bg-[#25D366] px-6 py-4 text-center text-base font-black leading-tight text-black shadow-[0_12px_28px_rgba(0,0,0,0.24)] transition hover:bg-[#20bd5b] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-black active:scale-[0.99] sm:mt-7 sm:text-lg"
              >
                Claim the 3-set offer
              </a>

              <OfferCountdown
                endsAt={OFFER_ENDS_AT}
                variant="light"
                className="mt-5"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
