type BenefitComparison = {
  problem: string;
  solution: string;
};

const COMPARISONS: BenefitComparison[] = [
  {
    problem: "Rooms that smell stale or unpleasant.",
    solution: "Add a pleasant fragrance mist.",
  },
  {
    problem: "Constantly spraying air freshener by hand.",
    solution: "Set the spray speed once; let the diffuser follow its timed cycle.",
  },
  {
    problem: "One scent feels repetitive.",
    solution: "Switch to a different fragrance with the same diffuser.",
  },
  {
    problem: "No outlet or power cable where you want it.",
    solution: "Recharge it and place it where you like.",
  },
];

const PRODUCT_IMAGE =
  "https://ik.imagekit.io/j1e78ujalr/DiifuserWithOils/machineWithOils5.png?updatedAt=1796303534733";

const FEATURES = [
  {
    title: "Convenient",
    description: "tabletop or wall-mounted placement.",
  },
  {
    title: "Automatic",
    description: "choose from six timed spray settings.",
  },
  {
    title: "Luxurious",
    description: "modern design with a soft LED glow.",
  },
];

function CrossIcon() {
  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" className="h-6 w-6 shrink-0">
      <circle cx="10" cy="10" r="9" fill="#7f2929" />
      <path d="m7 7 6 6m0-6-6 6" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" className="h-6 w-6 shrink-0">
      <circle cx="10" cy="10" r="9" fill="#16734a" />
      <path d="m5.8 10.2 2.7 2.7 5.8-6" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function DiffuserBenefitsSection() {
  return (
    <section
      aria-label="Diffuser benefits"
      className="bg-[#202020] px-4 py-10 text-white sm:px-6 sm:py-14 lg:px-8"
    >
      <div className="mx-auto max-w-5xl">
        <header className="flex justify-center pb-5 sm:pb-7">
          <div className="relative isolate flex w-full max-w-[260px] items-center justify-center overflow-hidden rounded-[2rem] border border-white/10 bg-gradient-to-br from-[#30302f] via-[#252525] to-[#1b1b1b] px-4 py-3 shadow-[0_18px_45px_rgba(0,0,0,0.28)] sm:max-w-[320px] sm:rounded-[2.5rem] sm:px-6 sm:py-5">
            <span
              aria-hidden="true"
              className="absolute left-1/2 top-1/2 z-0 h-40 w-40 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/10 blur-3xl sm:h-56 sm:w-56"
            />
            <img
              src={PRODUCT_IMAGE}
              alt="ScentMason automatic fragrance diffuser"
              className="relative z-10 block h-auto w-full object-contain drop-shadow-[0_18px_25px_rgba(0,0,0,0.45)]"
              loading="lazy"
            />
          </div>
        </header>

        <ul aria-label="Fragrance problems and diffuser benefits" className="mt-8 divide-y divide-white/15 sm:mt-10">
          {COMPARISONS.map(({ problem, solution }) => (
            <li
              key={problem}
              className="grid grid-cols-2 gap-3 py-4 sm:gap-8 sm:py-5"
            >
              <div className="flex min-w-0 items-start gap-2 sm:gap-3">
                <CrossIcon />
                <p className="min-w-0 text-base leading-6 text-white/75 sm:text-lg sm:leading-7">
                  {problem}
                </p>
              </div>
              <div className="flex min-w-0 items-start gap-2 sm:gap-3">
                <CheckIcon />
                <p className="min-w-0 text-base font-bold leading-6 text-white sm:text-lg sm:leading-7">
                  {solution}
                </p>
              </div>
            </li>
          ))}
        </ul>

        <div className="mt-8 border-t border-white/15 pt-7 sm:mt-10 sm:pt-9">
          <h3 className="text-2xl font-bold leading-tight tracking-tight text-white sm:text-3xl">
            Convenient, Automatic, Luxurious
          </h3>
          <ul className="mt-5 grid gap-4 sm:grid-cols-3 sm:gap-6">
            {FEATURES.map(({ title, description }) => (
              <li key={title} className="flex items-start gap-3">
                <CheckIcon />
                <p className="text-base leading-6 text-white/85 sm:text-lg sm:leading-7">
                  <strong className="font-bold text-white">{title}:</strong>{" "}
                  {description}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}