// src/components/CustomersMarquee.tsx
import { useEffect, useRef, type JSX } from "react";
import SecCont from '../components/SecCont';

import celsius from "../assets/customericons/Bimbo.png";
import cipla from "../assets/customericons/Biological.png";
import ferrero from "../assets/customericons/Celcius.png";
import zeiss from "../assets/customericons/ch rob.png";
import lupin from "../assets/customericons/Cipla.png";
import biologicalE from "../assets/customericons/Coldchain.png";
import dpWorld from "../assets/customericons/Dp world.png";
import jwl from "../assets/customericons/Ferrero.png";
import chRobinson from "../assets/customericons/Gadre.png";
import nestle from "../assets/customericons/jwl.png";
import bimbo from "../assets/customericons/Lupin.png";
import gadre from "../assets/customericons/Nestle.png";
import wfp from "../assets/customericons/World food.png";
import coldchain from "../assets/customericons/Zesis.png";

type Logo = { src: string; alt: string };

const logos: Logo[] = [
  { src: cipla, alt: "Cipla" },
  { src: zeiss, alt: "Zeiss" },
  { src: lupin, alt: "Lupin" },
  { src: biologicalE, alt: "Biological E." },
  { src: dpWorld, alt: "DP World" },
  { src: jwl, alt: "JWL" },
  { src: celsius, alt: "Celcius" },
  { src: chRobinson, alt: "C.H. Robinson" },
  { src: nestle, alt: "Nestle" },
  { src: bimbo, alt: "Bimbo" },
  { src: ferrero, alt: "Ferrero" },
  { src: gadre, alt: "Gadré" },
  { src: wfp, alt: "World Food Programme" },
  { src: coldchain, alt: "ColdChain Controls" },
];

export default function CustomersMarquee(): JSX.Element {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const speed = 40;

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;

    let animationFrameId = 0;
    let lastTime: number | null = null;
    let accumulated = 0;

    const animate = (time: number) => {
      if (!lastTime) lastTime = time;
      const dt = (time - lastTime) / 1000;
      lastTime = time;

      accumulated += dt * speed;

      const maxScroll = Math.max(1, el.scrollWidth / 2);
      el.scrollLeft = accumulated % maxScroll;

      animationFrameId = requestAnimationFrame(animate);
    };

    animationFrameId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationFrameId);
  }, []);

  return (
    <section className="w-full">
      <div
        className="
          max-w-[1512px] mx-auto
          px-[120px] py-20
          flex flex-col gap-20
          bg-[#f4f4f4]
        "
      >

        {/* ⭐ Header (Industries-style, no description) */}
        <SecCont
          label="Customers"
          title="Our Customers"
          description=""
          className="text-center mb-0"
        />

        <div className="w-full flex justify-center">
          <div className="w-screen max-w-[1508px] h-[110px] relative">

            <div
              ref={trackRef}
              className="
                w-full h-full
                overflow-x-scroll
                [scrollbar-width:none]
                [&::-webkit-scrollbar]:hidden
              "
            >
              <div className="flex items-center whitespace-nowrap gap-20" aria-hidden>
                {[...logos, ...logos].map((item, idx) => (
                  <div
                    key={`${item.alt}-${idx}`}
                    className="flex items-center justify-center shrink-0 h-[90px]"
                    style={{ minWidth: 180 }}
                  >
                    <img
                      src={item.src}
                      alt={item.alt}
                      className="max-h-[70px] w-auto object-contain block"
                      draggable={false}
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* Gradients */}
            <div className="pointer-events-none absolute inset-y-0 left-0 w-[400px] h-[200px] bg-gradient-to-r from-[#f4f4f4] via-[#f4f4f4]/90 to-transparent" />
            <div className="pointer-events-none absolute inset-y-0 right-0 w-[400px] h-[200px] bg-gradient-to-l from-[#f4f4f4] via-[#f4f4f4]/90 to-transparent" />

          </div>
        </div>

      </div>
    </section>
  );
}
