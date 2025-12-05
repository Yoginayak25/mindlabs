import { type JSX } from "react";

import Icon1 from "../../assets/anchoricons/icon1.png";
import Icon2 from "../../assets/anchoricons/icon2.png";
import Icon3 from "../../assets/anchoricons/icon3.png";
import Icon4 from "../../assets/anchoricons/icon4.png";
import Icon5 from "../../assets/anchoricons/icon5.png";
import Icon6 from "../../assets/anchoricons/icon6.png";
import Icon7 from "../../assets/anchoricons/icon7.png";
import Icon8 from "../../assets/anchoricons/icon8.png";

import LooperBg from "../../assets/looper.webp";

export default function KeyFeaturesSection(): JSX.Element {
  const features = [
    { icon: Icon1, title: "1-Year on Single Charge Rechargeable" },
    { icon: Icon2, title: "Global 4G/2G + Wi-Fi Connectivity" },
    { icon: Icon3, title: "Real-Time On-Device Display" },
    { icon: Icon4, title: "Mobile & Web Notifications" },
    { icon: Icon5, title: "Multi-Parameter Environmental Monitoring" },
    { icon: Icon6, title: "Hooter & Accessory Support" },
    { icon: Icon7, title: "Web Dashboard + Mobile App" },
    { icon: Icon8, title: "CFR21 Compliant" },
  ];

  return (
    <section
      className="max-w-[1512px] bg-[#f4f4f4] py-20 gap-20 px-[120px]"
      style={{
        backgroundImage: `url(${LooperBg})`,
        backgroundRepeat: "no-repeat",
        backgroundSize: "contain",
        backgroundPosition: "left -430px top -90px",
      }}
    >
      <div className="text-center max-w-[647px] mx-auto h-[172px] gap-5 px-6">
        <div className="flex justify-center mb-4">
          <span className="inline-flex items-center 
                  w-[150px] h-7
                  px-3 py-[3px]
                  gap-1.5
                  rounded-xl
                  border border-[#FF8200]
                  font-normal font-avenir 
                  text-[16px] text-[#004466]">
            <img
            //   src={StarIcon}
              alt="star"
              className="w-4 h-4 object-contain"
            />
            Performance
          </span>
        </div>

        {/* Heading */}
        <h2 className="text-[40px] font-avenir font-bold text-[#004466] leading-[120%] mb-6">
          Key Features
        </h2>

        {/* Subtitle */}
        <p className="text-[16px] font-normal font-dm max-w-[674px] text-[#737373] h-14 mx-auto leading-[150%]">
          Mindlabs provides a range of IoT-powered monitoring devices designed to track
          temperature, humidity, pressure & cold-chain conditions across the supply chain.
        </p>
      </div>

      {/* ICON GRID */}
      <div className="mt-14 max-w-[1272px] mx-auto gap-20 px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 w-5xl gap-20 mx-auto">
          {features.map((item, index) => (
            <div
              key={index}
              className="group relative max-w-[217px] mx-auto"
            >

              <div
               className="
                 absolute inset-0 rounded-2xl  opacity-0 
                 group-hover:opacity-100 
                 transition-opacity duration-200 
                 pointer-events-none
                 bg-linear-to-b from-[#FF8200] to-[#FFFFFF]"

              />

              {/* inner card */}
              <div
                  className="
                    relative rounded-2xl mx-px max-w-[217px] h-[188px] my-px 
                    flex flex-col items-center text-center py-5 px-3 gap-5
                    bg-transparent 
                    group-hover:bg-linear-to-b group-hover:from-[#F4F4F4] group-hover:to-white
                    group-hover:shadow-[0_8px_24px_rgba(15,26,38,0.12)]
                   transition-all duration-200
                  "
 >

                <div className="w-[180px] h-[90px] flex items-center justify-center">
                  <img
                    src={item.icon}
                    alt={item.title}
                    className="w-20 h-20 object-contain"
                  />
                </div>

                {/* TEXT */}
                <p className="mt-3 max-w-[177px] text-[16px] leading-[120%] text-[#004466] font-dm font-normal">
                  {item.title}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
