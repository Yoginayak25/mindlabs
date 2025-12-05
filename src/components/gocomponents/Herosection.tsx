import { type JSX } from "react";

import MindlabsGoImg from "../../assets/godevice.webp";
import LooperBg from "../../assets/looper.webp";

export default function MindlabsGoHero(): JSX.Element {
  return (
    <section className="max-w-[1512px] bg-[#f4f4f4] h-[589px] mx-auto pt-[120px] pb-20 px-[120px] gap-10">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
        
        {/* LEFT: TEXT */}
        <div className="max-w-[767px] h-[389px] gap-10">

          <span
            className="inline-flex items-center 
              w-[120px] h-7
              px-3 py-[3px]
              gap-1.5
              rounded-xl
              border border-[#FF8200]
              font-normal font-dm
              text-[16px] text-[#004466] mb-6"
          >
            Visibility
          </span>

          <h1 className="text-[40px] lg:text-[36px] w-[238px] h-12 font-avenir font-bold text-nowrap text-[#004466] mb-4">
            Mindlabs Go
          </h1>

          <p className="text-[16px] max-w-[767px] max-h-[145px] font-dm font-normal leading-[140%] text-[#737373] mb-8">
            Compact and powerful, Mindlabs Go delivers real-time visibility for consignments —
            tracking location, temperature, humidity, tampering and mishandling through the Mindlabs
            platform or mobile app. Runs for 3-month on single charge, it’s rechargeable for reuse
            and features global 4G + Wi-Fi connectivity.
          </p>

          {/* CTA BUTTON */}
          <a
            href="/mindlabs-go-datasheet.pdf"
            className="inline-flex items-center justify-center 
              px-10 py-5 rounded-3xl text-black font-avenir text-[20px]
              shadow-sm relative"
            style={{
              background: "#FFB566",
              borderTop: "3px solid #FF7A00",
            }}
          >
            <span className="mr-3">Download Datasheet</span>

            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="w-[18px] h-[18px] text-[#1A0D00]"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M4 16v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2M8 12l4 4m0 0 4-4m-4 4V4"
              />
            </svg>
          </a>
        </div>

        {/* RIGHT: DEVICE + LOOPER BACKGROUND */}
        <div className="relative flex justify-center lg:justify-end">
          <img
            src={LooperBg}
            alt=""
            className="absolute w-[1000px] opacity-150 -right-30 -top-30 pointer-events-none select-none"
          />
          <img
            src={MindlabsGoImg}
            alt="Mindlabs Go device"
            className="w-[465px] h-[289px] object-contain relative z-10"
            loading="lazy"
          />
        </div>
      </div>
    </section>
  );
}
