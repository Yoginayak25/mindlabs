import { useState, type JSX } from "react";

import img1 from "../../assets/goicons/goimage 1.png";
import img2 from "../../assets/goicons/goimage 2.png";
import img3 from "../../assets/goicons/goimage 3.png";
import img4 from "../../assets/goicons/goimage 4.png";
import img5 from "../../assets/goicons/goimage 5.png";

type UseCase = {
  title: string;
  image: string;
};

const useCases: UseCase[] = [
  { title: "Pharma & Vaccine Delivery Trucks", image: img1 },
  { title: "Food & Beverage Refrigerated Vehicles", image: img2 },
  { title: "Frozen & Chilled FMCG Delivery Fleets", image: img3 },
  { title: "Last-Mile Refer Vans & Containers", image: img4 },
  { title: "Intercity & Interstate Cold Logistics", image: img5 },
];

const CARD_WIDTH = 344;
const CARD_GAP = 20;
const STEP = CARD_WIDTH + CARD_GAP;

const REPEAT_TIMES = 20;
const extendedUseCases: UseCase[] = Array.from({ length: REPEAT_TIMES }).flatMap(
  () => useCases
);

export default function UseCasesSection(): JSX.Element {
  const [index, setIndex] = useState(0);

  const maxIndex = Math.max(0, extendedUseCases.length - 3);

  const prev = () => {
    setIndex((prevIndex) => (prevIndex <= 0 ? 0 : prevIndex - 1));
  };

  const next = () => {
    setIndex((prevIndex) => (prevIndex >= maxIndex ? maxIndex : prevIndex + 1));
  };

  const offset = index * STEP;

  return (
    <section className="w-full bg-[#f4f4f4] ">
      <div
        className="
          max-w-[1512px] h-[714px]
          mx-auto
          px-[120px] py-20
          flex flex-col gap-20
        "
      >
        <div className="flex flex-col items-center max-w-[1272px] h-[174px] gap-5 mx-auto">

          <div className="flex justify-center">
            <span className="inline-flex items-center 
                  w-[120px] h-7
                  px-3 py-[3px]
                  gap-1.5
                  rounded-xl
                  border border-[#FF8200]
                  font-normal font-avenir
                  text-[16px] text-[#004466]">
              {/* <img src={star} alt="star" className="w-4 h-4 object-contain" /> */}
              Versatility
            </span>
          </div>

          <div className="text-center max-w-[780px]">
            <h2 className="text-[44px] font-dm font-semibold text-center text-[#004466] mb-2">
              Use Cases
            </h2>

            <p className="text-center text-[17px] max-w-[836px] mx-auto text-[#737373] leading-[140%] mb-10">
              From pharmaceutical clean rooms to cross-border logistics, the
              Anchor adapts to any environment.
            </p>
          </div>
        </div>

        <div className="relative flex items-center justify-center">

          {/* ✅ LEFT ARROW – EXACT UI MATCH */}
          <button
            onClick={prev}
            type="button"
            className="
              hidden md:flex absolute -left-20 top-1/2 -translate-y-1/2
              w-[72px] h-[72px] rounded-full bg-white
              shadow-[0_4px_16px_rgba(0,0,0,0.15)]
              items-center justify-center
            "
          >
            <span className="text-[#FF8200] text-[40px] font-light">
              ❮
            </span>
          </button>

          {/* SLIDER */}
          <div className="w-[1072px] h-[300px] overflow-hidden mx-auto">
            <div
              className="flex gap-5 h-full transition-transform duration-500 ease-in-out"
              style={{ transform: `translateX(-${offset}px)` }}
            >
              {extendedUseCases.map((item, idx) => (
                <div
                  key={`${item.title}-${idx}`}
                  className="
                    relative w-[344px] h-[300px] rounded-3xl p-0.5
                    bg-[linear-gradient(180deg,#FF8200_0%,#FFFFFF_100%)]
                    overflow-hidden shrink-0
                  "
                >
                  <div className="w-full h-full rounded-[22px] bg-white relative overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="absolute inset-0 w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-linear-to-t from-black/70 via-black/20 to-transparent" />

                    <h3 className="absolute bottom-6 left-6 right-6 text-white text-[24px] font-semibold leading-[120%] font-inter">
                      {item.title}
                    </h3>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT ARROW */}
          <button
            onClick={next}
            type="button"
            className="
              hidden md:flex absolute -right-20 top-1/2 -translate-y-1/2
              w-[72px] h-[72px] rounded-full bg-white
              shadow-[0_4px_16px_rgba(0,0,0,0.15)]
              items-center justify-center
            "
          >
            <span className="text-[#FF8200] text-[40px] font-light">❯</span>
          </button>

        </div>
      </div>
    </section>
  );
}
