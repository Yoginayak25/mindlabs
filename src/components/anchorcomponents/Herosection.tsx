import { type JSX } from "react";
import anchorImg from "../../assets/anchordevice.webp";

import LooperBg from "../../assets/looper.webp";


export default function MindlabsAnchorHero(): JSX.Element {
  return (
    <section className="w-full bg-[#f4f4f4]">
      <div
        className="
          max-w-[1512px] mx-auto
          h-[614px]
          pt-[120px] pr-[120px] pb-20 pl-[120px]
          relative
        "
      >
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center h-full">
          {/* LEFT TEXT */}
          <div className="max-w-[767px] h-[414px] flex flex-col gap-10">
            <span
                className="
                  inline-flex items-center 
                  w-[105px] h-7
                  px-3 py-[3px]
                  gap-1.5
                  rounded-xl
                  border border-[#FF8200]
                  font-normal font-avenir
                  text-[16px] text-[#004466]
                "
              >
                <img
                //   src={StarIcon}
                  alt="star"
                  className="w-[59px] h-4 object-contain"
                />
                Visibilty
              </span>
              

            <div className="flex flex-col gap-4">
              <h1 className=" lg:text-[32px] max-w-[317px] h-12 font-avenir font-bold text-[#004466]">
                Mindlabs Anchor
              </h1>

              <p className="text-[18px] lg:text-[16px] max-w-[767px] max-h-[170px] leading-[140%] text-[#737373] font-dm">
                Premium multi-sensor device for precise cold chain monitoring.
                Track temperature, humidity, CO₂, O₂ sensors, differential
                pressure modules & hooter alarms with real-time display
                readings. Ensuring instant on-site alerts and seamless
                visibility across trucks, warehouses, cold rooms & manufacturing
                facilities.
              </p>
            </div>

            {/* CTA Button */}
             <a
                    href="/mindlabs-anchor-datasheet.pdf"
                    className="
                      inline-flex items-center justify-center
                      w-[282px] h-[68px]
                      px-10 py-5
                      gap-2.5
                      rounded-3xl
                      text-black font-inter text-[20px]
                      shadow-sm relative border-2 border-[#FFB566]
                    "
                    style={{
                      background: "#FFB566",
                      borderTop: "3px solid #FF7A00",
                    }}
                  >
                    {/* TEXT BLOCK with exact dimensions */}
                    <span className="w-[174px] h-7 leading-[140%] text-[16px] font-dm font-normal flex items-center">
                   Download Datasheet
                    </span>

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

          {/* RIGHT IMAGE */}
          <div className="relative flex items-center justify-center lg:justify-end h-full">
            <img
              src={LooperBg}
              alt=""
              className="absolute w-[630px] max-w-none opacity-100 left-5 -top-[140px] z-10 pointer-events-none select-none"
            />
            <img
              src={anchorImg}
              alt="Mindlabs Anchor device"
              className="w-[465px] h-[287px] object-contain relative z-20"
              loading="lazy"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
