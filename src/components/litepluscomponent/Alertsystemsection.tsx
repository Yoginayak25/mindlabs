import { type JSX } from "react";


/* Your Icons */
import icTemp from "../../assets/liteplusicons/Aicon1.png";
import icHumidity from "../../assets/liteplusicons/Aicon2.png";
import icTemper from "../../assets/liteplusicons/Aicon3.png";
import icGeo from "../../assets/liteplusicons/Aicon4.png";
import icFall from "../../assets/liteplusicons/Aicon5.png";

export default function AlertSystemSection(): JSX.Element {
  return (
    <section className="max-w-[1512px] bg-[#f4f4f4] gap-20 h-[956px] py-20 px-[120px]">
      <div className="max-w-[676px] mx-auto">

        <div className="flex justify-center mb-4">
          <span className="inline-flex items-center 
                  w-[170px] h-7
                  px-3 py-[3px]
                  gap-1.5
                  rounded-xl
                  border border-[#FF8200]
                  font-normal font-avenir
                  text-[16px] text-[#004466] text-nowrap">
            {/* <img src={star} alt="star" className="w-4 h-4 object-contain" /> */}
            Connect & Scale
          </span>
        </div>

        {/* TITLE */}
        <div className="text-center mb-12">
          <h2 className="text-[40px] font-avenir font-bold text-[#004466] mb-3">
            Alert System
          </h2>
          <p className="text-[20px] max-w-[674px] mx-auto text-[#4B5563] leading-[140%]">
            Transform your Anchor into a central hub by connecting external sensors
            for specific industry needs. Monitor specialized metrics or trigger
            audio-visual alarms for immediate on-site awareness.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 max-h-[516px] gap-20 md:grid-cols-3  mb-12">
        {/* Temperature */}
        <div className="group relative flex justify-center">
          <div
            className="
              absolute inset-0 rounded-3xl opacity-0
              group-hover:opacity-100
              transition-opacity duration-200
              pointer-events-none
              bg-linear-to-b from-[#FF8200] to-[#FFFFFF]
            "
          />
          {/* inner card */}
          <div
            className="
              relative rounded-3xl mx-px my-px
              w-full max-w-[355px]
              flex flex-col items-center text-center
              px-8 py-8
              bg-transparent
              group-hover:bg-linear-to-b group-hover:from-[#F4F4F4] group-hover:to-white
              group-hover:shadow-[0_8px_24px_rgba(15,26,38,0.12)]
              transition-all duration-200
            "
          >
            <div className="flex justify-center mb-6">
              <img src={icTemp} alt="Temperature" className="w-10 h-20" />
            </div>

            <div className="flex flex-col max-w-[315px] h-[98px] gap-3 text-center">
              <h3 className="text-[32px] font-avenir leading-[120%] font-bold text-[#004466] mb-2">
                Temperature
              </h3>
              <p className="text-[14px] max-w-[315px] h-12 font-dm font-normal  text-[#004466] leading-[140%]">
                Instant alert when cargo temperature moves outside the safe range.
              </p>
            </div>
          </div>
        </div>

        {/*  Humidity  */}
        <div className="group relative flex justify-center">
          <div
            className="
              absolute inset-0 rounded-3xl opacity-0
              group-hover:opacity-100
              transition-opacity duration-200
              pointer-events-none
              bg-linear-to-b from-[#FF8200] to-[#FFFFFF]
            "
          />
          <div
            className="
              relative rounded-3xl mx-px my-px
              w-full max-w-[360px]
              flex flex-col items-center text-center
              px-8 py-8
              bg-transparent
              group-hover:bg-linear-to-b group-hover:from-[#F4F4F4] group-hover:to-white
              group-hover:shadow-[0_8px_24px_rgba(15,26,38,0.12)]
              transition-all duration-200
            "
          >
            <div className="flex justify-center mb-6">
              <img src={icHumidity} alt="Humidity" className="w-20 h-20  gap-2.5" />
            </div>

            <div className="flex flex-col text-center gap-3">
              <h3 className="text-[32px] font-avenir leading-[120%] font-bold text-[#004466] mb-2">
                Humidity
              </h3>
              <p className="text-[14px] max-w-[315px] h-12 font-dm font-normal  text-[#004466] leading-[140%]">
                Notifies teams when humidity levels drift, protecting moisture-sensitive products.
              </p>
            </div>
          </div>
        </div>

        {/*  Temper */}
        <div className="group relative flex justify-center">
          <div
            className="
              absolute inset-0 rounded-3xl opacity-0
              group-hover:opacity-100
              transition-opacity duration-200
              pointer-events-none
              bg-linear-to-b from-[#FF8200] to-[#FFFFFF]
            "
          />
          <div
            className="
              relative rounded-3xl mx-px my-px
              w-full max-w-[360px]
              flex flex-col items-center text-center
              px-8 py-8
              bg-transparent
              group-hover:bg-linear-to-b group-hover:from-[#F4F4F4] group-hover:to-white
              group-hover:shadow-[0_8px_24px_rgba(15,26,38,0.12)]
              transition-all duration-200
            "
          >
            <div className="flex justify-center mb-6">
              <img src={icTemper} alt="Temper" className="w-20 h-20 gap-2.5" />
            </div>

            <div className="flex flex-col text-center gap-3">
              <h3 className="text-[32px] font-avenir leading-[120%] font-bold text-[#004466] mb-2">
                Temper
              </h3>
              <p className="text-[14px] max-w-[315px] h-12 font-dm font-normal  text-[#004466] leading-[140%]">
                Triggers if the vehicle door or storage compartment is opened unexpectedly.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 max-w-[760px] mx-auto">
        {/* Geofencing  */}
        <div className="group relative flex justify-center">
          <div
            className="
              absolute inset-0 rounded-3xl opacity-0
              group-hover:opacity-100
              transition-opacity duration-200
              pointer-events-none
              bg-linear-to-b from-[#FF8200] to-[#FFFFFF]
            "
          />
          <div
            className="
              relative rounded-3xl mx-px my-px
              w-full max-w-[360px]
              flex flex-col items-center text-center
              px-8 py-8
              bg-transparent
              group-hover:bg-linear-to-b group-hover:from-[#F4F4F4] group-hover:to-white
              group-hover:shadow-[0_8px_24px_rgba(15,26,38,0.12)]
              transition-all duration-200
            "
          >
            <div className="flex justify-center mb-6">
              <img src={icGeo} alt="Geofencing" className="w-20 h-20 gap-2.5" />
            </div>

            <div className="flex flex-col text-center gap-3">
              <h3 className="text-[32px] font-avenir leading-[120%] font-bold text-[#004466] mb-2">
                Geofencing
              </h3>
              <p className="text-[14px] max-w-[315px] h-12 font-dm font-normal  text-[#004466] leading-[140%]">
                Alerts when a vehicle enters or exits a predefined route or delivery zone.
              </p>
            </div>
          </div>
        </div>

        {/*  Fall Detection  */}
        <div className="group relative flex justify-center">
          <div
            className="
              absolute inset-0 rounded-3xl opacity-0
              group-hover:opacity-100
              transition-opacity duration-200
              pointer-events-none
              bg-linear-to-b from-[#FF8200] to-[#FFFFFF]
            "
          />
          <div
            className="
              relative rounded-3xl mx-px my-px
              w-full max-w-[360px]
              flex flex-col items-center text-center
              px-8 py-8
              bg-transparent
              group-hover:bg-linear-to-b group-hover:from-[#F4F4F4] group-hover:to-white
              group-hover:shadow-[0_8px_24px_rgba(15,26,38,0.12)]
              transition-all duration-200
            "
          >
            <div className="flex justify-center mb-6">
              <img src={icFall} alt="Fall Detection" className="w-20 h-20 gap-2.5" />
            </div>

            <div className="flex flex-col text-center gap-3">
              <h3 className="text-[32px] font-avenir leading-[120%] font-bold text-[#004466] mb-2">
                Fall Detection
              </h3>
              <p className="text-[14px] max-w-[315px] h-12 font-dm font-normal  text-[#004466] leading-[140%] ">
                Detects shocks, drops, or sudden impacts to safeguard fragile items.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
