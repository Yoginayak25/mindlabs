import { type JSX } from "react";

export default function AnchorDatasheetCTA(): JSX.Element {
  return (
    <section className="max-w-[1512px] bg-[#f4f4f4] h-[452px]  py-10  flex justify-center">
      <div
        className="
          w-[1272px] h-[372px]
          px-[120px] py-20
          rounded-3xl
          flex flex-col items-center justify-center text-center
          bg-linear-to-r from-[#FFF7F1] via-[#FFB562] to-[#FFF7F1]
        "
      >
        {/* Heading */}
        <div className="max-w-[703px] gap-5">
        <h2 className="text-[40px] max-w-[703px] h-12 gap-5 md:text-[28px] font-avenir font-bold text-[#004466] leasing-[140%] mb-3">
         Mindlabs Anchor Datasheet
        </h2>

        {/* Subtitle */}
        <p className="text-[20px]  max-w-[613px] h-14 font-dm font-normal text-[#262626] leading-[150%] mb-8">
          All technical specifications, sensor accuracy charts, installation
          guidelines, and certifications are available here:
        </p>

        {/* Button */}
        <button className="px-10 py-5 max-w-[254px] max-h-[68px] gap-10 rounded-3xl bg-white text-[#004466] text-[16px] font-dm shadow-sm hover:bg-slate-50 transition">
          Download Datasheet
        </button>
      </div>
      </div>
    </section>
  );
}
