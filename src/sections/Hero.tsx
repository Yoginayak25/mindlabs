import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import PriBtn from '../components/PriBtn';
import SecBtn from '../components/SecBtn';

// 🔁 Background looper images (left/right)
import bgLeft from '../assets/looper.webp';
import bgRight from '../assets/looper.webp';

const Hero: React.FC = () => {
    const targetRef = useRef<HTMLElement>(null);

    // Track scroll progress of this specific section
    const { scrollYProgress } = useScroll({
        target: targetRef,
        offset: ['start start', 'end end'],
    });

    // --- Animations ---

    // Text moves DOWN (positive Y) to create the sinking effect
    const textY = useTransform(scrollYProgress, [0, 0.6], [0, 400]);

    // Fade out text
    const textOpacity = useTransform(scrollYProgress, [0, 0.4, 0.7], [1, 1, 0]);
    const textScale = useTransform(scrollYProgress, [0, 0.6], [1, 0.9]);

    // Image Expansion
    const imageWidth = useTransform(scrollYProgress, [0, 0.6], ['70%', '100%']);
    const imageHeight = useTransform(scrollYProgress, [0, 0.6], ['35vh', '100vh']);
    const imageRadius = useTransform(
        scrollYProgress,
        [0, 0.6],
        ['24px 24px 0px 0px', '0px 0px 0px 0px']
    );
    const overlayOpacity = useTransform(scrollYProgress, [0, 0.6], [0, 0.3]);

    return (
        <section ref={targetRef} className="relative h-[300vh] bg-[#1A0D00]">
            <div className="sticky top-0 h-screen overflow-hidden flex flex-col items-center justify-end">

                {/* 🔁 Background Looper Decorations */}
                <div className="pointer-events-none absolute inset-0 -z-10">
                    {/* Left looper */}
                    <div className="absolute -left-15 -bottom-60 w-[520px] h-[520px] opacity-35">
                        <img
                            src={bgLeft}
                            alt=""
                            className="w-full h-full object-contain"
                        />
                    </div>

                    {/* Right looper */}
                    <div className="absolute -right-60 top-10 w-[520px] h-[520px] opacity-35">
                        <img
                            src={bgRight}
                            alt=""
                            className="w-full h-full object-contain"
                        />
                    </div>
                </div>

                {/* --- Text Content Layer --- */}
                <motion.div
                    style={{ opacity: textOpacity, scale: textScale, y: textY }}
                    className="absolute top-0 left-0 w-full h-full flex flex-col px-4 pt-40 z-30 pointer-events-none"
                >
                    <div className=" mx-auto w-[1064px] gap-[40px] text-center space-y-8 pointer-events-auto">
                        <h1 className="text-[52px]  font-avenir font-bold  leading-[120%px] text-[#FFFFFF]">
                            Transforming Supply Chains Through <br />
                            <span className="w-[1064px] text-[52px]  font-avenir leading-[120%] text-[#FFFFFF]">
                                Real-Time IoT Intelligence
                            </span>
                        </h1>

                        <p className="h-[56px] w-[910px] text-[20px] font-dm font-normal text-[#FFFFFF]  mx-auto leading-[140%] ">
                            Mindlabs delivers intelligent, connected monitoring solutions that
                            bring visibility, reliability, and control to every link of your
                            supply chain.
                        </p>

                        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
                            <PriBtn text="Explore Solutions" icon theme="dark" />
                            <SecBtn text="Get a Demo" />
                        </div>
                    </div>
                </motion.div>

                {/* --- Image Layer --- */}
                <motion.div
                    style={{
                        width: imageWidth,
                        height: imageHeight,
                        borderRadius: imageRadius,
                    }}
                    className="relative z-20 overflow-hidden origin-bottom"
                >
                    {/* Dark gradient overlay */}
                    <motion.div
                        style={{ opacity: overlayOpacity }}
                        className="absolute inset-0 bg-black z-10"
                    />

                    <img
                        src="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=2070&auto=format&fit=crop"
                        alt="Modern automated warehouse"
                        className="w-full h-full object-cover"
                    />

                    {/* Decorative SVG pattern */}
                    <div className="absolute top-1/2 right-0 -translate-y-1/2 translate-x-1/3 w-[600px] h-[600px] opacity-20 pointer-events-none mix-blend-screen">
                        <svg
                            viewBox="0 0 200 200"
                            xmlns="http://www.w3.org/2000/svg"
                            className="w-full h-full animate-spin-slow"
                        >
                            <path
                                fill="#FF9900"
                                d="M42.7,-62.9C50.9,-52.8,50.1,-34.4,51.7,-19.2C53.4,-4,57.4,8,54,17.8C50.6,27.6,39.8,35.2,29.3,42.3C18.8,49.4,8.6,56,-0.3,56.5C-9.2,56.9,-27.2,51.2,-39.8,41.9C-52.4,32.6,-59.6,19.7,-60.6,6.3C-61.6,-7.1,-56.4,-21,-47.4,-32.1C-38.4,-43.2,-25.6,-51.5,-12.1,-58.6C1.4,-65.7,28.4,-71.6,42.7,-62.9Z"
                                transform="translate(100 100)"
                            />
                        </svg>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default Hero;
