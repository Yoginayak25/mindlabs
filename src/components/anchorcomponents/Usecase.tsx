import { type JSX } from "react";


export default function UseCasesSection(): JSX.Element {
  const cards = [
    {
      title: "Pharmaceutical Clean Rooms",
      body:
        "Precise environmental monitoring for sensitive manufacturing areas. Ensures CFR21 compliance and tracks differential pressure.",
    },
    {
      title: "Cold Storage & Warehousing",
      body:
        "Continuous monitoring for stationary freezers and large-scale fulfillment centers (e.g., Zepto). Prevent spoilage with instant hooter alarms.",
    },
    {
      title: "Cold Chain Logistics",
      body:
        "End-to-end visibility for distribution and export shipping. Track location and temperature across road, air, and sea.",
    },
  ];

  return (
    <section className="w-full bg-[#f4f4f4]">
      <div
        className="
          max-w-[1512px] mx-auto
          h-[682px]
          pt-20 pr-[120px] pb-20 pl-[120px]
          flex flex-col gap-20
        "
      >
        <div className="w-full max-w-[1272px] h-[174px] mx-auto flex flex-col items-center text-center gap-5">
  
          <div className="flex justify-center">
            <span className=" inline-flex items-center 
                  w-[120px] h-7
                  px-3 py-[3px]
                  gap-1.5
                  rounded-xl
                  border border-[#FF8200]
                  font-normal font-avenir
                  text-[16px] text-[#004466]
                ">
              <img
                // src={StarIcon}
                alt="star"
                className="w-4 h-4 object-contain"
              />
              Versatility
            </span>
          </div>

          {/* Heading */}
          <h2 className="text-[40px] font-inter font-bold text-[#004466]">
            Use Cases
          </h2>

          {/* Subheading */}
          <p className="text-[18px] font-dm font-normal max-w-[836px] text-[#737373] leading-[140%] mx-auto">
            From pharmaceutical clean rooms to cross-border logistics, the
            Anchor adapts to any environment. Whether stationary in a warehouse
            or moving via sea freight, get consistent data visibility.
          </p>
        </div>

        {/* CARDS ROW  */}
        <div className="w-full max-w-[1272px] h-[268px] mx-auto grid grid-cols-1 md:grid-cols-3 gap-20">
          {cards.map((card) => (
            <div
              key={card.title}
              className="
                w-[370.67px] h-[268px]
                rounded-3xl p-px
                bg-linear-to-b from-[#FF8200] to-[#FFFFFF]
              "
            >
              <div
                className="
                  w-full h-full
                  rounded-3xl
                  bg-linear-to-b from-[#F4F4F4] to-white
                  shadow-[0_8px_24px_rgba(15,26,38,0.08)]
                  px-10 py-5
                  flex flex-col gap-5
                  text-left
                "
              >
                <h3 className="text-[24px] max-w-[290px] h-[68px] font-bold text-[#004466] leading-[120%]">
                  {card.title}
                </h3>

                <p className="text-[20px] max-w-[290px] h-28 font-dm font-normal text-[#737373] leading-[140%]">
                  {card.body}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
