import React from 'react';
import { motion } from 'framer-motion';
import SecCont from '../components/SecCont';
import laptop from '../assets/laptop (2).webp';

const capabilitiesData = [
    {
        id: '01',
        title: 'Battery-Efficient Loggers',
        description:
            'Built for long-lasting performance, our devices run for months or years on a single charge — keeping your data live without maintenance hassles.',
        color: 'bg-orange-400',
    },
    {
        id: '02',
        title: 'Software Tuned to Your Use',
        description:
            'A platform that fits your workflow. Get intuitive dashboards, real-time alerts, and analytics tailored to your business needs.',
        color: 'bg-orange-400',
    },
    {
        id: '03',
        title: 'Network-Agnostic Communication',
        description:
            'Stay connected anywhere. Our systems automatically switch between cellular, Wi-Fi, or satellite networks for uninterrupted data flow.',
        color: 'bg-orange-400',
    },
    {
        id: '04',
        title: 'High-Precision Sensors',
        description:
            'Measure what matters with confidence. Our advanced sensors deliver accurate readings for temperature, humidity, and other key parameters.',
        color: 'bg-orange-400',
    },
    {
        id: '05',
        title: 'Extendable Hardware',
        description:
            'Future-ready design lets you easily add sensors, GPS, or communication modules — no hardware overhaul required.',
        color: 'bg-orange-400',
    },
    {
        id: '06',
        title: 'CFR Pharma-Compliant Systems',
        description:
            'Designed for regulated environments, our systems meet global pharma and GxP standards for data integrity and traceability.',
        color: 'bg-orange-400',
    },
];

const Capabilities: React.FC = () => {
    return (
        <section className="bg-[#F2F4F7] py-24 relative overflow-y-visible overflow-x-clip">
            <div className="w-full mx-auto relative overflow-visible">
                {/* Header */}
                <div className="px-6 md:px-12">
                    <SecCont
                        label="Capabilities"
                        title="Capabilities"
                        description="From pharmaceuticals to FMCG, Mindlabs helps organizations maintain quality and intelligent monitoring."
                    />
                </div>

                {/* Content wrapper */}
                <div className="pl-6 md:pl-12 relative overflow-visible">
                    <div className="flex flex-col w-full lg:flex-row relative overflow-visible">
                        {/* LEFT: Sticky Card Stack */}
                        <div className="w-full lg:w-1/2 flex flex-col pb-24 pr-6 md:pr-12">
                            {capabilitiesData.map((item, index) => (
                                <div
                                    key={item.id}
                                    className="sticky mb-10" // 👈 gap between cards
                                    style={{
                                        top: `calc(120px + ${index * 40}px)`,
                                        zIndex: index + 1,
                                    }}
                                >
                                    {/* CARD WITH GRADIENT BACKGROUND + BORDER */}
                                    <div
                                        className="rounded-[32px] p-[1px] relative"
                                        style={{
                                            background: 'linear-gradient(180deg, #FF8200 0%, #FFFFFF 100%)',
                                        }}
                                    >
                                        <div
                                            className="rounded-[32px] overflow-hidden shadow-xl transition-shadow hover:shadow-2xl relative bg-white"
                                            style={{
                                                background: 'linear-gradient(180deg, #F4F4F4 0%, #FFFFFF 100%)',
                                            }}
                                        >
                                            {/* Number Tab */}
                                            <div className="px-8 pt-6">
                                                <div
                                                    className={`w-20 h-14 ${item.color} flex items-center justify-center text-white text-xl font-bold rounded-xl`}
                                                >
                                                    {item.id}
                                                </div>
                                            </div>

                                            {/* Card Content */}
                                            <div className="p-8 md:p-10">
                                                <h3 className="text-2xl w-[520px] h-[34px] font-bold text-[28px] leading-[120%] text-[#004466]">
                                                    {item.title}
                                                </h3>
                                                <p className="text-[#737373] w-[520px] h-[84px] leading-relaxed text-[20px] mt-4">
                                                    {item.description}
                                                </p>
                                            </div>

                                            {/* Decorative blur */}
                                            <div className="absolute -right-10 -bottom-10 w-40 h-40 bg-orange-100 rounded-full blur-3xl opacity-50 pointer-events-none" />
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* RIGHT: Laptop Image */}
                        <div className="hidden lg:block w-1/2 relative overflow-visible">
                            <div className="sticky top-32 h-[calc(100vh-160px)] w-full flex items-center justify-end overflow-visible">
                                <motion.div
                                    initial={{ opacity: 0, x: 100 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    transition={{ duration: 0.8 }}
                                    viewport={{ once: true }}
                                    className="w-full relative overflow-visible"
                                >
                                    <img
                                        src={laptop}
                                        alt="Dashboard Interface"
                                        className="object-contain w-[956px] h-[600px] opacity-90 translate-x-24"
                                    />
                                </motion.div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Capabilities;
