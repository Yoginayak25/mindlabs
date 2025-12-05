import { type JSX } from "react";

// adjust these import paths to your project
import liteImg from "../../assets/liteplusdevice.webp";
import looperBg from "../../assets/looper.webp";

export default function MindlabsLiteHero(): JSX.Element {
  return (
    <section className="  bg-[#f4f4f4] max-w-[1512px]">
      <div
        className="
         h-[620px]
          mx-auto 
          pt-[120px] pr-[120px] pb-20 pl-[120px]
          flex flex-col lg:flex-row items-center
          gap-20
        "
      >
        <div className="flex-1 flex-col w-[764px] max-h-[418px] gap-10">
          {/* Badge */}
          <div className="flex items-center mb-4">
            <span className="inline-flex items-center 
                  w-[110px] h-7
                  px-3 py-[3px]
                  gap-1.5
                  rounded-xl
                  border border-[#FF8200]
                  font-normal font-avenir
                  text-[16px] text-[#004466]">
              {/* <img src={star} alt="star" className="w-4 h-4 object-contain" /> */}
              Visibility
            </span>
          </div>

          {/* Heading */}
          <h1 className="text-[34px] h-12 w-[279px] font-inter font-bold text-[#004466] leading-[120%]">
            Mindlabs Lite+
          </h1>

          
          <p className="text-[20px] max-w-[767px] max-h-[174px] font-dm font-normal text-[#00111A] mb-4 leading-[120%]">
            Offline Temperature Logging for Export Shipments.
          </p>

          <p className="text-[19px] max-w-[767px] max-h-[174px] font-dm font-normal text-[#00111A] mb-4 leading-[120%]">
            Designed for long-haul shipments, Mindlabs LITE+ records temperature data
            offline for up to 220 days, easily retrievable via computer. With airline
            approval, always-on display and shadow recording, it ensures no data loss—
            even if you forget to start the trip.
          </p>

         
          <div className="mt-8">
            <a
              href="/mindlabs-go-datasheet.pdf"
              className="
                inline-flex items-center justify-center px-10 py-5  rounded-3xl text-[#1A0D00] font-inter text-[20px]  shadow-sm bg-[#FFB566] border-t-[3px] border-[#FF7A00]"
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

        </div>

        {/* RIGHT:*/}
        <div className="flex-1 flex justify-center lg:justify-end relative">
          <img
            src={looperBg}
            alt=""
            className="
              absolute -right-30 -top-30 
              max-w-[650px] opacity-90 
              pointer-events-none select-none
              hidden md:block
            "
          />

          {/* device image */}
          <div className="relative z-10">
            <img
              src={liteImg}
              alt="Mindlabs Lite+ device"
              className="w-[425px] h-[420px] object-contain"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
