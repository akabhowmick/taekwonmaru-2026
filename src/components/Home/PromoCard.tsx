import { Link } from "react-router-dom";
import logo from "@/assets/tkd-logo.png";

/**
 * Horizontal "Back to School" promo card for the hero.
 * Rebuilt in code from the portrait flyer so it can sit wide on desktop.
 * Offer: $69 for 2 weeks, 2 classes per week, free t-shirt.
 */
export function PromoCard() {
  return (
    <Link
      to="/contact"
      aria-label="Back to School promotion: $69 for 2 weeks, 2 classes per week, includes a free t-shirt. Book your trial"
      className="group relative block w-full overflow-hidden rounded-xl bg-[#f8f7f3] shadow-[0_20px_60px_rgba(0,0,0,0.35)] transition-transform hover:-translate-y-1"
    >
      {/* brush-corner accents, echoing the flyer */}
      <div
        className="absolute -top-8 -left-8 h-16 w-16 rotate-45 bg-[#f6b400]"
        aria-hidden="true"
      />
      <div
        className="absolute -bottom-9 -right-9 h-16 w-16 rotate-45 bg-[#0a0f1e]"
        aria-hidden="true"
      />

      <div className="relative grid sm:grid-cols-[1.05fr_1fr]">
        {/* Left: title */}
        <div className="px-7 pt-9 pb-3 sm:py-10 sm:pl-10 sm:pr-4 lg:pl-7 xl:pl-10">
          <div className="flex items-center gap-3">
            <img src={logo} alt="" className="h-11 w-11 rounded-full" />
            <span className="font-serif text-lg font-semibold tracking-[0.08em] text-navy">
              Taekwon<span className="text-martial-red">Maru</span>
            </span>
          </div>

          <h2 className="mt-5 font-bebas leading-[0.82] text-navy">
            <span className="block -skew-x-6 text-[5rem] lg:text-[3.75rem] xl:text-[5rem] 3xl:text-[6rem]">Back</span>
            <span className="block text-2xl tracking-[0.2em] 3xl:text-4xl">to</span>
            <span className="block -skew-x-6 text-[5rem] lg:text-[3.75rem] xl:text-[5rem] text-martial-red 3xl:text-[6rem]">
              School
            </span>
          </h2>

          <p className="mt-3 inline-block -skew-x-6 bg-navy px-5 py-1 font-bebas text-3xl tracking-[0.1em] text-white 3xl:text-4xl">
            Promotion
          </p>
        </div>

        {/* Right: the offer */}
        <div className="flex flex-col justify-center px-7 pb-8 pt-4 sm:py-10 sm:pl-2 sm:pr-8 lg:pr-5 xl:pr-8">
          <div className="flex items-center">
            <div className="flex-1 bg-[#f6b400] px-4 py-3 -skew-x-3">
              <p className="flex items-start font-bebas leading-[0.8] text-martial-red [text-shadow:2px_2px_0_#fff,-1px_-1px_0_#fff]">
                <span className="mt-2 text-4xl text-navy [text-shadow:none] 3xl:text-5xl">$</span>
                <span className="text-[6.5rem] lg:text-[4.75rem] xl:text-[6.5rem] 3xl:text-[8rem]">69</span>
              </p>
            </div>
            {/* free t-shirt badge, overlapping the strip like the flyer */}
            <div
              className="-ml-7 flex h-[5.75rem] w-[5.75rem] lg:-ml-5 lg:h-[4.75rem] lg:w-[4.75rem] xl:-ml-7 xl:h-[5.75rem] xl:w-[5.75rem] shrink-0 rotate-6 flex-col items-center justify-center rounded-full bg-navy text-center font-bebas leading-[0.95] shadow-lg 3xl:h-28 3xl:w-28"
              aria-hidden="true"
            >
              <span className="text-sm tracking-wide text-white 3xl:text-lg">Includes</span>
              <span className="text-3xl lg:text-2xl xl:text-3xl tracking-wide text-gold 3xl:text-4xl">Free</span>
              <span className="text-sm tracking-wide text-white 3xl:text-lg">T-shirt!</span>
            </div>
          </div>

          <p className="mt-4 font-bebas text-3xl leading-none text-navy 3xl:text-4xl">
            For <span className="text-martial-red">2</span> weeks!
          </p>
          <p className="mt-1.5 border-t-2 border-martial-red pt-1.5 font-bebas text-xl tracking-wide text-navy 3xl:text-2xl">
            2 classes per week
          </p>
        </div>
      </div>
    </Link>
  );
}
