// src/components/Testimonial.tsx
import { type JSX } from "react";

import bgLeft from "../assets/looper.webp";
import dots from "../assets/Dotted Background Image.png";

import SecCont from "../components/SecCont";

export default function Testimonial(): JSX.Element {
  const items = [
    {
      title: "“An amazing service”",
      body:
        "Lorem ipsum dolor sit amet, consectetur adipiscing lectus a nunc mauris scelerisque sed egestas.",
      name: "John Carter",
      role: "Designer at BRIX Templates",
    },
    {
      title: "“One of a kind service”",
      body:
        "Ultrices eros in cursus turpis massa tincidunt sem nulla pharetra diam sit amet nisl suscipit adipis.",
      name: "Sophie Moore",
      role: "Head of Design at BRIX Templates",
    },
    {
      title: "“The best service”",
      body:
        "Convallis posuere morbi leo urna molestie at elementum eu facilisis sapien pellentesque habitant.",
      name: "Andy Smith",
      role: "Developer at BRIX Templates",
    },
  ];

  return (
    <section
      id="testimonial"
      className="relative z-10 w-full bg-[#f4f4f4] sm:py-20 overflow-hidden"
    >
      <img
        src={bgLeft}
        alt=""
        className="absolute w-1/2 opacity-90 pointer-events-none select-none -z-5 -right-50 -top-20 hidden sm:block"
      />

      <div className="max-w-6xl mx-auto px-6">

        {/* ⭐ HEADER — replaced with SecCont */}
        <SecCont
          label="Feedback"
          title="Testimonial"
          description="Lorem ipsum dolor sit amet consectetur adipiscing elit semper dalar elementum tempus hac tellus libero accumsan."
          className="mb-20"
        />

        {/* TESTIMONIAL CARDS */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-8">
          {items.map((t) => (
            <div
              key={t.title}
              className="p-px rounded-2xl bg-linear-to-b from-[#FF8200] to-[#FFFFFF] max-w-[397px] mx-auto"
            >
              <article
                className="bg-white rounded-2xl p-6 sm:p-7"
                style={{
                  backgroundImage: `linear-gradient(
                    to bottom,
                    rgba(255,255,255,0.6) 0%,
                    rgba(255,255,255,0.95) 40%,
                    rgba(255,255,255,0.9) 60%,
                    rgba(255,255,255,0.9) 100%
                  ), url(${dots})`,
                  backgroundSize: "contain",
                  backgroundRepeat: "repeat",
                  backgroundPosition: "center",
                }}
              >
                <h3 className="font-dm font-bold text-[20px] text-[#004466]">
                  {t.title}
                </h3>

                <p className="mt-3 max-w-[317px] h-[90px] font-dm font-normal text-base text-[#A6A6A6]">
                  {t.body}
                </p>

                <div className="mt-16">
                  <p className="text-base font-dm font-bold text-[#0b4b5d]">
                    {t.name}
                  </p>
                  <p className="text-[#A6A6A6] mt-1 font-dm font-normal">
                    {t.role}
                  </p>
                </div>
              </article>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
