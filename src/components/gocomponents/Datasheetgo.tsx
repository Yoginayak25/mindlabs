import type { JSX } from "react";

export default function DatasheetBanner(): JSX.Element {
  return (
    <section className="w-full bg-[#f4f4f4] flex justify-center  py-10">
      <div
        className="
          w-[1272px] h-[372px]
          px-[120px] py-20
          rounded-3xl
          flex flex-col items-center justify-center text-center
          bg-linear-to-r from-[#FFF7F1] via-[#FFB562] to-[#FFF7F1]
        "
      >
        {/* TITLE */}
        <h2 className="text-[40px] max-w-[703px] h-12 font-avenir font-bold text-[#004466] leading-[120%] mb-4">
          Mindlabs Go Datasheet
        </h2>

        {/* DESCRIPTION */}
        <p className="text-[18px] max-w-[652px] h-14 font-dm font-normal text-[#1A1A1A] leading-[140%] mb-8">
          Download the complete technical datasheet for Mindlabs Go, including sensor specs,
          electrical details, installation guidelines, and compliance information.
        </p>

        {/* BUTTON */}
        <button
          className="
            bg-white text-[#004466] text-[14px] max-w-[254px] h-[68px] gap-10 font-dm font-normal leading-[140%]
            px-10 py-5 rounded-3xl shadow-sm
          "
        >
          Download Datasheet
        </button>
      </div>
    </section>
  );
}
