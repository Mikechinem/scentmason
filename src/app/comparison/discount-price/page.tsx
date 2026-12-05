import XseriesProductGallery from "@/components/scentmason/XseriesProductGallery";
import LiveTestimonial from "@/components/scentmason/LiveTestimonial";
import DiffuserBenefitsSection from "@/components/scentmason/DiffuserBenefitsSection";
import HeroGallery from "@/components/scentmason/HeroGallery";
import XVideoUsecase from "@/components/scentmason/XVideoUsecase";
import XImageUseCase from "@/components/scentmason/XImageUseCase";
import MiniDiffuserGraveyard from "@/components/scentmason/MiniDiffuserGraveyard";
import SocialTestimonial from "@/components/scentmason/SocialTestimonia"
import ScentMasonFAQ from "@/components/scentmason/ScentMasonFAQ";
import OrderFormNewPrice from "@/components/scentmason/OrderFormNewPrice";
import PurchaseNotification from "@/components/scentmason/PurchaseNotification";


const useCases = [
  "Bedroom",
  "Living room",
  "Office",
  "Hotel room",
  "Salon",
  "Shop counter",
];

const whatsInside = [
  "1 ScentMason Diffuser Machine",
  "1 Signature Fragrance Oil",
  "1 No-Drill Wall Mount",
  "1 USB Charging Cable",
  "1 User Manual",
];

const whyLove = [
  "Rechargeable — one charge lasts more than a month, even through power outages.",
  "Set & forget — it sprays on its own, no need to remember to spray.",
  "No-drill mount — sticks up with the included mount, no drilling your wall.",
];

const testimonials = [
  {
    name: "Lydia Apat",
    text: "I’ve used other fragrance machines before, but this one is different. It’s stronger, lasts longer, and even after months of use, the fragrance still comes out really well.",
    avatar: "https://ik.imagekit.io/j1e78ujalr/boxify_testimonilas_edited/perfume_diffuser_48hrs-60days/woman_diff1.png",
  },
  {
    name: "Emeka Nwagbaraocha",
    text: "I bought one for my office and one for home. Odours are gone, and I honestly feel calmer during work. Pay on delivery made it easy for me.",
    avatar: "https://ik.imagekit.io/j1e78ujalr/boxify_testimonilas_edited/perfume_diffuser_48hrs-60days/man_diff3.png",
  },
  {
    name: " Mrs Tolu Martin",
    text: "Simple setup, clean look, and the fragrance throw is strong without being overpowering. Worth every naira.",
    avatar: "https://ik.imagekit.io/j1e78ujalr/boxify_testimonilas_edited/perfume_diffuser_48hrs-60days/womandiff4.png",
  },
  
  
  {
    name: "Ibrahim Sule",
    text: "Bought this for my shop. Customers comment on the smell before they even say hello. Good investment.",
    avatar: "https://ik.imagekit.io/j1e78ujalr/boxify_testimonilas_edited/perfume_diffuser_48hrs-60days/man_diff2.png?updatedAt=1782326017349",
  },
  
];

function WhatsAppButton() {
  return (
    <a
      href="https://wa.me/2349044319665"
      className="mx-auto mt-6 flex w-full max-w-[320px] items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-4 text-center text-[19px] font-semibold text-white"
    >
      <svg
        viewBox="0 0 32 32"
        className="h-5 w-5 shrink-0"
        fill="#ffffff"
        aria-hidden="true"
      >
        <path d="M16.001 3C9.373 3 4 8.373 4 15.001c0 2.385.694 4.6 1.885 6.466L4 29l7.73-1.838A11.94 11.94 0 0 0 16.001 27C22.629 27 28 21.629 28 15.001 28 8.373 22.629 3 16.001 3zm6.992 16.99c-.295.83-1.452 1.59-2.31 1.762-.797.158-1.5.225-3.193-.42-2.726-1.04-4.484-3.78-4.62-3.95-.137-.17-1.103-1.47-1.103-2.8 0-1.33.7-1.984.95-2.255.246-.27.535-.337.713-.337.178 0 .357 0 .513.008.165.008.387-.063.605.462.224.54.762 1.86.83 1.994.067.135.112.293.022.47-.09.178-.135.288-.27.443-.135.157-.284.35-.405.47-.135.135-.276.282-.118.55.157.27.7 1.155 1.504 1.873 1.04.927 1.917 1.213 2.187 1.348.27.135.428.113.586-.067.157-.18.674-.785.854-1.055.18-.27.36-.225.605-.135.246.09 1.564.738 1.832.872.27.135.45.202.516.315.067.113.067.652-.227 1.483z" />
      </svg>
      Chat Us On WhatsApp
    </a>
  );
}

function CTAButton({ label = "YES! I WANT TO BUY NOW" }: { label?: string }) {
  return (
    <a
      href="#order-form-start"
      className="mx-auto mt-6 flex w-full max-w-[320px] items-center justify-center rounded-full bg-[#25D366] px-6 py-4 text-center text-[19px] font-semibold text-white"
    >
      {label}
    </a>
  );
}

export default function RechargeableDiffuserPage() {
  return (
    <main className="bg-white text-black">

      {/* Hero */}
      <section className="px-4 pb-10 pt-[calc(5rem+env(safe-area-inset-top))] text-center sm:pt-28">

        <div className="mx-auto mt-6 grid w-full max-w-5xl grid-cols-1 items-center gap-6 rounded-[2rem] border-2 border-[#C9A44C]/70 ring-1 ring-[#C9A44C]/20 bg-gradient-to-br from-[#FAF7F2] via-white to-[#F6EFE7] p-4 shadow-[0_18px_50px_rgba(59,31,14,0.08),0_0_24px_rgba(201,164,76,0.14)] sm:mt-8 sm:grid-cols-2 sm:gap-8 sm:p-8 lg:p-10">
          <div className="mx-auto max-w-[560px] sm:text-left">
            <h1 className="text-[32px] font-semibold leading-[1.1] tracking-tight text-black sm:text-[38px] md:text-[44px]">
              This diffuser makes your home smell <span className="font-extrabold text-[#A27B5C]">Expensive</span> like a <span className="font-extrabold text-[#A27B5C]">5-star hotel.</span>
            </h1>
            <p className="mt-3 text-[20px] font-semibold leading-7 text-black/75 sm:text-[21px] md:text-[24px] md:leading-8">
              Without you remembering to spray all the time.
            </p>
          </div>

          <div className="mx-auto w-full max-w-[520px] overflow-hidden rounded-[1.5rem] border border-white/80 bg-white/70 p-1 shadow-[0_12px_32px_rgba(59,31,14,0.12)] sm:max-w-none">
            <img
              src="https://ik.imagekit.io/j1e78ujalr/boxify_testimonilas_edited/perfume_diffuser_48hrs-60days/real%20image_handing.png?updatedAt=1780844410915"
              alt="ScentMason rechargeable automatic fragrance diffuser"
              className="block h-auto w-full rounded-[1.25rem] object-contain"
            />
          </div>

          <p className="text-xl font-extrabold uppercase tracking-wide text-red-600 sm:col-span-2 sm:text-2xl">
            Try it and testify
          </p>
        </div>

  {/* PRICING HIGHLIGHT */}
      <section className="px-4 py-10">
        <div className="mx-auto w-full max-w-[480px] rounded-2xl border-2 border-[#3B1F0E] bg-[#FAF7F2] p-6 text-center">
          <p className="text-[20px] font-extrabold uppercase tracking-wider text-[#3B1F0E] sm:text-[21px]">
            14 Days No Charging
          </p>

           <p className="inline-block rounded-full bg-[#FAF7F2] px-4 py-1.5 text-[12px] font-bold uppercase tracking-wider text-[#3B1F0E] border border-[#3B1F0E]/10">
          Automatic Fragrance Machine (Rechargeable)
        </p>
        

          <div className="mx-auto mt-4 w-full max-w-[320px] overflow-hidden rounded-xl border border-[#3B1F0E]/15">
            <img
              src="https://ik.imagekit.io/j1e78ujalr/boxify_testimonilas_edited/perfume_diffuser_48hrs-60days/prd2x.png?updatedAt=1781025552653"
              alt="ScentMason automatic fragrance machine"
              className="h-auto w-full object-cover"
            />
          </div>

          <p className="mt-5 text-[21px] font-medium text-black/50 line-through">
            ₦38,000
          </p>

          <p className="mt-1 text-[40px] font-bold text-[#3B1F0E] sm:text-[44px]">
            ₦26,990
          </p>

          <p className="mt-2 text-[16px] font-semibold text-black/70 sm:text-[17px]">
            1 ScentMason Machine + 1 × 80ml Fragrance Oil
          </p>

          <div className="mt-5 grid grid-cols-1 gap-2 sm:grid-cols-3">
            {["Free Delivery", "Payment On Delivery", "60 Days No Charging"].map((item) => (
              <div key={item} className="rounded-lg bg-[#3B1F0E] px-3 py-3">
                <p className="text-[16px] font-semibold text-white">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
     <CTAButton />
      </section>
      <div className="mx-3 my-4 overflow-hidden rounded-3xl border border-[#C77785]/25 shadow-[0_0_26px_rgba(199,119,133,0.12)]">
        <SocialTestimonial />
      </div>
      <div className="mx-3 my-4 overflow-hidden rounded-3xl border border-[#C9A44C]/30 shadow-[0_0_28px_rgba(201,164,76,0.14)]">
        <DiffuserBenefitsSection />
      </div>
      <div className="mx-3 my-4 overflow-hidden rounded-3xl border border-[#A27B5C]/25 shadow-[0_0_26px_rgba(162,123,92,0.12)]">
        <XseriesProductGallery />
      </div>
<section className="px-4 py-10 text-center mx-3 my-4 rounded-3xl border border-[#C9A44C]/25 shadow-[0_0_26px_rgba(201,164,76,0.12)]">
        <div className="mx-auto max-w-xl">
          <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">Make shared moments feel more welcoming</h2>
          <p className="mt-2 text-base leading-6 text-black/65">A gentle fragrance mist helps your home feel ready for family time.</p>
          <XImageUseCase
            src="https://ik.imagekit.io/j1e78ujalr/DiffusImageUsecase/diffuser_useCases_family.png"
            alt="Family enjoying a fresh, welcoming home"
            className="mt-5"
          />
        </div>
      </section>
     
      
<section className="py-12 mx-3 my-4 rounded-3xl border border-[#A27B5C]/25 shadow-[0_0_26px_rgba(162,123,92,0.12)]">
  <div className="mx-auto max-w-xl px-4">
    <h2 className="mx-auto max-w-xl text-center text-2xl font-bold">
  Imagine coming home to a fresh-smelling house. All Day. Every Day. Without the constant spraying.
</h2>

    <XVideoUsecase
      src="https://res.cloudinary.com/doatbjjtn/video/upload/v1788080744/M0811_2_vhfx8n.mp4"
      className="mt-6"
    />
  </div>
</section>

      <section className="px-4 py-10 text-center mx-3 my-4 rounded-3xl border border-[#829A7B]/30 shadow-[0_0_26px_rgba(130,154,123,0.13)]">
        <div className="mx-auto max-w-xl">
          <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">A fresher feel for your workday</h2>
          <p className="mt-2 text-base leading-6 text-black/65">Keep your office feeling comfortable while you focus.</p>
          <XImageUseCase
            src="https://ik.imagekit.io/j1e78ujalr/DiffusImageUsecase/diffuser_useCases_office.png"
            alt="ScentMason diffuser in an office setting"
            className="mt-5"
          />
        </div>
      </section>

<div className="mx-3 my-4 overflow-hidden rounded-3xl border border-[#C9A44C]/20 shadow-[0_0_26px_rgba(201,164,76,0.11)]">
  <HeroGallery />
</div>

<section className="py-12 mx-3 my-4 rounded-3xl border border-[#8798A8]/25 shadow-[0_0_26px_rgba(135,152,168,0.12)]">
  <div className="mx-auto max-w-xl px-4">
    <h2 className="mx-auto max-w-xl text-center text-2xl font-bold">
  Place it anywhere you want...works automatically without you remembering to spray.
</h2>

    <XVideoUsecase
      src="https://res.cloudinary.com/doatbjjtn/video/upload/v1788076713/0811_3_vk4c8z.mp4"
    />
  </div>
</section>



      {/* No more bad odour */}
      <section className="px-4 py-10 text-center mx-3 my-4 rounded-3xl border border-[#C77762]/25 shadow-[0_0_26px_rgba(199,119,98,0.12)]">
       <h2 className="mx-auto max-w-[600px] text-[23px] font-bold leading-9 tracking-tight text-black">
  Your home should <span className="text-red-600">never embarrass you</span> even when visitors come <span className="underline decoration-black/30 decoration-2">unannounced</span>. This <span className="text-amber-600">Smart diffuser</span> helps you kick-out annoying odour in your:
</h2>

        <ul className="mx-auto mt-5 max-w-[420px] space-y-2 text-left">
          {useCases.map((item) => (
            <li
              key={item}
              className="rounded-lg border border-black/10 px-4 py-3 text-[17px] font-medium"
            >
              ✔ {item}
            </li>
          ))}
        </ul>

        <div className="mx-auto mt-8 w-full max-w-[420px] overflow-hidden rounded-2xl border border-black/10">
          <img
            src="https://ik.imagekit.io/j1e78ujalr/boxify_testimonilas_edited/perfume_diffuser_48hrs-60days/No_wall%20drill_pasting.png"
            alt="ScentMason diffuser misting demo"
            className="h-auto w-full object-cover"
          />
        </div>
     </section>

<section className="px-4 py-10 text-center mx-3 my-4 rounded-3xl border border-[#9280A8]/25 shadow-[0_0_26px_rgba(146,128,168,0.12)]">
        <div className="mx-auto max-w-xl">
          <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">Settle into a calmer reading nook</h2>
          <p className="mt-2 text-base leading-6 text-black/65">Add a soft fragrance to the quiet moments you make for yourself.</p>
          <XImageUseCase
            src="https://ik.imagekit.io/j1e78ujalr/DiffusImageUsecase/diffuser_useCases%20reading.png"
            alt="A relaxed reading space with a ScentMason diffuser"
            className="mt-5"
          />
        </div>
      </section>

      {/* Why you'll love it */}
      <section className="bg-[#171411] px-4 py-14 text-center mx-3 my-4 rounded-3xl border border-[#C9A44C]/35 shadow-[0_0_30px_rgba(201,164,76,0.14)]">
  {/* Premium Luxury Badge & Headings */}
  <div className="inline-block mx-auto">
    <span className="text-[12px] font-bold uppercase tracking-widest text-[#A27B5C] bg-[#A27B5C]/10 px-3 py-1 rounded-full">
      Intelligent Engineering
    </span>
  </div>
  
  <h2 className="mt-4 text-[28px] font-extrabold tracking-tight text-white leading-tight sm:text-[36px]">
    Why You’ll Love the ScentMason Intelligent Diffuser
  </h2>

  {/* High-Conversion Dynamic List */}
  <ul className="mx-auto mt-8 max-w-[520px] space-y-4 text-left">
    {whyLove.map((item) => (
      <li 
        key={item} 
        className="flex gap-4 items-start p-4 rounded-xl border border-white/10 bg-white/5 shadow-sm transition-all duration-200 hover:border-white/25"
      >
        {/* ScentMason Luxury Brown SVG Check Icon */}
        <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#A27B5C]/10 text-[#A27B5C] mt-0.5">
          <svg 
            className="h-3.5 w-3.5 stroke-[3]" 
            fill="none" 
            viewBox="0 0 24 24" 
            stroke="currentColor"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
          </svg>
        </div>

        {/* Scaled Text Label */}
        <p className="text-[17px] font-semibold leading-relaxed text-white/90">
          {item}
        </p>
      </li>
    ))}
  </ul>

  {/* Premium Wall Mount Image Display Block */}
  <div className="mx-auto mt-10 w-full max-w-[520px] overflow-hidden rounded-2xl border border-white/10 shadow-sm">
    <img
      src="https://ik.imagekit.io/j1e78ujalr/boxify_testimonilas_edited/perfume_diffuser_48hrs-60days/compare-real-design.png?updatedAt=1780833409537"
      alt="ScentMason diffuser mounted seamlessly on a wall"
      className="h-auto w-full object-cover"
      loading="lazy"
    />
  </div>

  {/* Interactive Conversion Trigger */}
  <div className="mt-8">
    <CTAButton label="I Want This Now" />
  </div>
</section>

      <section className="px-4 py-10 text-center mx-3 my-4 rounded-3xl border border-[#C98F62]/25 shadow-[0_0_26px_rgba(201,143,98,0.12)]">
        <div className="mx-auto max-w-xl">
          <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">Make room to unwind</h2>
          <p className="mt-2 text-base leading-6 text-black/65">A pleasant scent helps your space feel a little more restful.</p>
          <XImageUseCase
            src="https://ik.imagekit.io/j1e78ujalr/DiffusImageUsecase/diffuser_useCases%20relaxing.png"
            alt="A peaceful space set up for relaxing with a diffuser"
            className="mt-5"
          />
        </div>
      </section>


      <section className="px-4 py-10 text-center mx-3 my-4 rounded-3xl border border-[#829A7B]/25 shadow-[0_0_26px_rgba(130,154,123,0.12)]">
        <div className="mx-auto max-w-xl">
          <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">No harsh chemicals, convenient for infants and pets</h2>
          <p className="mt-2 text-base leading-6 text-black/65">Bring a fresh, comfortable feeling to the moments you share at home.</p>
          <XImageUseCase
            src="https://ik.imagekit.io/j1e78ujalr/DiffusImageUsecase/baynadmother_combined.png"
            alt="Mother and child enjoying a comfortable home"
            className="mt-5"
          />
        </div>
      </section>
      <div className="mx-3 my-4 overflow-hidden rounded-3xl border border-[#C77785]/25 shadow-[0_0_26px_rgba(199,119,133,0.12)]">
        <LiveTestimonial />
      </div>
      {/* What's inside */}
      <section className="px-4 py-10 text-center mx-3 my-4 rounded-3xl border border-[#A27B5C]/20 shadow-[0_0_26px_rgba(162,123,92,0.12)]">
        <h2 className="mt-4 text-[28px] font-extrabold tracking-tight text-black leading-tight sm:text-[36px]">
          What Is Inside Your Order?
        </h2>

        <div className="mx-auto mt-6 w-full max-w-[420px] overflow-hidden rounded-2xl border border-black/10">
          <img
            src="https://ik.imagekit.io/j1e78ujalr/boxify_testimonilas_edited/perfume_diffuser_48hrs-60days/unbox_real.png?updatedAt=1781023129314"
            alt="Everything that comes inside your ScentMason order"
            className="h-auto w-full object-cover"
          />
        </div>

        <ul className="mx-auto mt-5 max-w-[420px] space-y-2 text-left">
          {whatsInside.map((item) => (
            <li
              key={item}
              className="rounded-lg border border-black/10 px-4 py-3 text-[17px] font-medium"
            >
              ✔ {item}
            </li>
          ))}
        </ul>
      </section>

       {/* FAQ */}
      <div className="mx-3 my-4 overflow-hidden rounded-3xl border border-[#9280A8]/25 shadow-[0_0_26px_rgba(146,128,168,0.12)]">
        <ScentMasonFAQ />
      </div>

      {/* ORDER */}
      <section id="order-form-start" className="scroll-mt-[calc(5rem+env(safe-area-inset-top))] px-4 py-10">
        <div className="mx-auto w-full max-w-[500px] rounded-2xl border-2 border-[#bff0d4] p-4 sm:p-5">
          <div className="text-center">
            <p className="text-[16px] font-extrabold uppercase tracking-wider text-red-600 sm:text-[17px]">
              PRICES IN NIGERIA CAN CHANGE FAST
           </p>
            <h2 className="mt-2 text-[27px] font-bold tracking-tight text-black sm:text-[31px]">
              Fill The Order Form Below
            </h2>
            <p className="mx-auto mt-3 max-w-[440px] text-[17px] font-medium leading-6 text-black/60">
             Choose your package below. We'll call you to confirm your order before delivery.
            </p>
          </div>

          <OrderFormNewPrice />
        </div>
      </section>


      {/* Contact */}
         <section className="mx-4 my-10 rounded-[2rem] bg-white px-6 py-12 text-center shadow-[0_20px_60px_rgba(0,0,0,0.12),0_0_28px_rgba(201,164,76,0.14)] ring-1 ring-black/5 sm:mx-10 sm:px-10 sm:py-16 border border-[#C9A44C]/25">
        <p className="mx-auto max-w-3xl text-[25px] font-semibold leading-[1.25] text-black sm:text-[34px]">
          Have questions? Call us on{" "}
          <a href="tel:07064969603" className="inline-block font-black text-black underline decoration-black/30 underline-offset-4">
            09044319665
          </a>
        </p>
      </section>

      <p className="mx-auto max-w-[720px] px-4 pb-14 text-center text-[11px] font-medium leading-5 text-black/40">
        This site is not part of Facebook, Google, or their companies. It is not endorsed by Facebook or Google. Facebook and Google are trademarks of their respective companies.
      </p>

      <PurchaseNotification />

      <div className="fixed inset-x-0 top-0 z-[1000000] border-b border-[#3B1F0E]/10 bg-[#FAF7F2]/95 px-3 pt-[env(safe-area-inset-top)] shadow-sm backdrop-blur-sm">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-end">
          <a
            href="#order-form-start"
            className="flex min-h-11 items-center justify-center rounded-full bg-[#25D366] px-5 py-3 text-sm font-bold text-white shadow-sm transition-colors hover:bg-[#1fbd5a] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#25D366] sm:px-6 sm:text-base"
          >
            Buy Now
          </a>
        </div>
      </div>
    </main>
  );
}
