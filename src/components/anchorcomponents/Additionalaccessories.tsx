import { type JSX } from "react";

import Co2Icon from "../../assets/anchoricons/Co2 Icon.png";
import O2Icon from "../../assets/anchoricons/O2 Icon.png";
import DiffPressureIcon from "../../assets/anchoricons/dp icon.png";
import HooterIcon from "../../assets/anchoricons/h icon.png";



export default function AdditionalAccessories(): JSX.Element {
  const accessories = [
    { icon: Co2Icon, title: "CO2 Sensors", desc: "Industrial safety & air quality." },
    { icon: O2Icon, title: "O2 Sensors", desc: "Controlled atmosphere storage." },
    { icon: DiffPressureIcon, title: "Differential Pressure", desc: "Clean room integrity." },
    { icon: HooterIcon, title: "Hooter Alarm", desc: "Loud alerts for on-floor staff." },
  ];

  return (
    <section
      className="relative max-w-[1512px] bg-[#f4f4f4] py-20 px-[120px] mx-auto"
    >
      {/* TOP TEXT */}
      <div className="text-center max-w-[674px] mx-auto">
        <div className="flex justify-center mb-4">
          <span className="inline-flex items-center 
                  w-[170px] h-7
                  px-3 py-[3px]
                  gap-1.5
                  rounded-xl
                  border border-[#FF8200]
                  font-normal font-avenir
                  text-[16px] text-[#004466] text-nowrap">
            {/* <img src={StarIcon} className="w-4 h-4" alt="star" /> */}
            Connect & Scale
          </span>
        </div>

        <h2 className="text-[36px] font-avenir  h-12 font-bold leading-[140%] text-[#004466] mb-3">
          Additional Accessories
        </h2>

        <p className="text-[18px] text-[#737373] font-dm font-normal leading-[150%]">
          Transform your Anchor into a central hub by connecting external sensors for specific
          industry needs. Monitor specialized metrics or trigger audio-visual alarms for immediate
          on-site awareness.
        </p>
      </div>

      {/* ACCESSORY GRID */}
      <div className="mt-14 grid grid-cols-1 md:grid-cols-4 gap-20 text-center justify-between max-w-[1272px] mx-auto">
        {accessories.map((item) => (
          <div
            key={item.title}
            className="group relative flex flex-col items-center max-w-[283px] gap-5"
          >
            {/* GRADIENT BORDER LAYER */}
            <div
              className="
                absolute inset-0 rounded-2xl opacity-0
                group-hover:opacity-200
                transition-opacity duration-200
                pointer-events-none
                bg-linear-to-b from-[#FF8200] to-[#FFFFFF]
              "
            />

            {/* INNER CARD */}
            <div
              className="
                relative rounded-2xl mx-px my-px
                w-[243px] h-[174px]
                flex flex-col gap-5 items-center justify-center
                text-center bg-transparent
                group-hover:bg-linear-to-b group-hover:from-[#F4F4F4] group-hover:to-white
                group-hover:shadow-[0_8px_24px_rgba(15,26,38,0.12)]
                transition-all duration-200
              "
            >
              <img src={item.icon} alt={item.title} className="w-18 h-18 gap-2.5 object-contain" />

              <h3 className="text-[20px] max-w-[243px] font-avenir font-bold text-[#004466]">
                {item.title}
              </h3>

              <p className="text-[14px] max-w-[243px] text-[#004466] font-dm leading-[140%] mx-auto">
                {item.desc}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
