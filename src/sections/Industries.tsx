import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Icon } from '@iconify/react';
import PriBtn from '../components/PriBtn';
import SecCont from '../components/SecCont';

const industriesData = [
    {
        id: 'pharma',
        title: 'Pharma',
        image: 'https://images.unsplash.com/photo-1587854692152-cbe660dbde88?q=80&w=2069&auto=format&fit=crop',
        description: 'Mindlabs ensures complete temperature compliance throughout the pharmaceutical supply chain. Our connected solutions monitor environments from manufacturing to distribution, safeguarding product integrity.',
        tags: ['Clean Room', 'Chamber', 'Transit', 'Vehicles', 'Freezers'],
        sensorData: { temp: '2.4°C', humidity: '45%', status: 'Optimal', statusColor: 'green' },
        route: '/pharma'
    },
    {
        id: 'food',
        title: 'Food & Beverage',
        image: 'https://images.unsplash.com/photo-1606787366850-de6330128bfc?q=80&w=2070&auto=format&fit=crop',
        description: 'From farm to fork, maintain freshness and safety. Monitor storage conditions, transit temperatures, and shelf life parameters to reduce spoilage and ensure quality compliance.',
        tags: ['Cold Storage', 'Processing', 'Logistics', 'Retail'],
        sensorData: { temp: '-18.5°C', humidity: '60%', status: 'Optimal', statusColor: 'green' },
        route: '/food-beverage'
    },
    {
        id: 'healthcare',
        title: 'Hospitals & Healthcare',
        image: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?q=80&w=2053&auto=format&fit=crop',
        description: 'Protect critical assets and patient safety. Automated monitoring for vaccines, blood banks, and sensitive medical equipment ensures 24/7 compliance and readiness.',
        tags: ['Blood Banks', 'Labs', 'ORs', 'Pharmacy'],
        sensorData: { temp: '4.0°C', humidity: '50%', status: 'Optimal', statusColor: 'green' },
        route: '/hospitals-healthcare'
    },
    {
        id: 'warehousing',
        title: 'Warehousing & Distribution',
        image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=2070&auto=format&fit=crop',
        description: 'Optimize warehouse operations with real-time environmental visibility. Prevent localized hotspots and ensure uniform conditions for diverse inventory requirements.',
        tags: ['Distribution', 'Inventory', 'HVAC', 'Safety'],
        sensorData: { temp: '21.5°C', humidity: '55%', status: 'Attention', statusColor: 'yellow' },
        route: '/warehouse-distribution'
    },
    {
        id: 'cleanrooms',
        title: 'Clean Rooms & Laboratories',
        image: 'https://images.unsplash.com/photo-1576086213369-97a306d36557?q=80&w=2080&auto=format&fit=crop',
        description: 'Maintain strict environmental control. Monitor particles, pressure, humidity, and temperature to meet rigorous cleanroom standards and research protocols.',
        tags: ['Research', 'Biotech', 'Particles', 'Pressure'],
        sensorData: { temp: '20.0°C', humidity: '40%', status: 'Optimal', statusColor: 'green' },
        route: '/cleanroom-laboratories'
    },
    {
        id: 'fmcg',
        title: 'FMCG & Industrial IoT',
        image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=2070&auto=format&fit=crop',
        description: 'Enhance production efficiency with smart sensors. Monitor equipment health, energy usage, and environmental factors to predict maintenance needs and reduce downtime.',
        tags: ['Production', 'Energy', 'Maintenance', 'Sensors'],
        sensorData: { temp: '28.5°C', humidity: '65%', status: 'Warning', statusColor: 'red' },
        route: '/fmcg-industrialiot'
    }
];

const Industries: React.FC = () => {
    const [activeId, setActiveId] = useState(industriesData[0].id);

    const activeIndustry = industriesData.find(item => item.id === activeId) || industriesData[0];
    const { sensorData } = activeIndustry;

    return (
        <section className="min-h-screen flex flex-col justify-center py-24 bg-[#F2F4F7] text-slate-900 overflow-hidden">
            <div className="max-w-7xl mx-auto px-6 md:px-12 w-full">

                <SecCont
                    label="Industries"
                    title="Industries We Power with IoT"
                    description="From pharmaceuticals to FMCG, Mindlabs helps organizations maintain quality and compliance through continuous, intelligent monitoring."
                />

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-start">

                    {/* LEFT IMAGE AREA */}
                    <div className="relative aspect-[4/5] lg:aspect-auto lg:h-full w-full max-w-md mx-auto lg:mx-0 lg:max-w-none rounded-4xl overflow-hidden bg-gradient-to-br from-orange-300 to-[#0B3B55] p-2 md:p-0 shadow-2xl flex items-end justify-center">
                        <div className="relative w-10/12 h-10/12 rounded-3xl md:rounded-t-3xl md:rounded-b-none overflow-hidden bg-white">
                            <AnimatePresence mode="wait">
                                <motion.img
                                    key={activeIndustry.id}
                                    src={activeIndustry.image}
                                    alt={activeIndustry.title}
                                    initial={{ opacity: 0, scale: 1.1 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    exit={{ opacity: 0 }}
                                    transition={{ duration: 0.4 }}
                                    className="absolute inset-0 w-full h-full object-cover"
                                />
                            </AnimatePresence>

                            {/* SENSOR DATA OVERLAY */}
                            <div className="absolute inset-0 pointer-events-none">
                                <AnimatePresence mode="wait">
                                    <motion.div
                                        key={activeIndustry.id}
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, y: -20 }}
                                        transition={{ duration: 0.3 }}
                                        className="absolute bottom-8 left-8 bg-white/90 backdrop-blur-md p-4 rounded-2xl shadow-lg border border-white/50 flex flex-col gap-3 w-48"
                                    >
                                        <div className="flex justify-between items-center border-b border-gray-200 pb-2">
                                            <div className="flex items-center gap-2">
                                                <div className={`w-2 h-2 rounded-full bg-${sensorData.statusColor}-500 animate-pulse`} />
                                                <span className="text-[10px] font-mono text-gray-500 font-medium">MINDLABS SENSOR</span>
                                            </div>
                                            <Icon icon="lucide:wifi" className="w-3 h-3 text-blue-500" />
                                        </div>
                                        <div className="space-y-2">
                                            <div className="flex items-center justify-between">
                                                <span className="text-xs text-slate-500 flex items-center gap-1">
                                                    <Icon icon="lucide:thermometer" className="w-3 h-3" /> Temp
                                                </span>
                                                <span className="text-sm font-bold text-slate-800">{sensorData.temp}</span>
                                            </div>
                                            <div className="flex items-center justify-between">
                                                <span className="text-xs text-slate-500 flex items-center gap-1">
                                                    <Icon icon="lucide:droplets" className="w-3 h-3" /> Humidity
                                                </span>
                                                <span className="text-sm font-bold text-slate-800">{sensorData.humidity}</span>
                                            </div>
                                            <div className="flex items-center justify-between pt-1">
                                                <span className="text-[10px] text-slate-500">Status:</span>
                                                <span className={`text-[10px] font-medium text-${sensorData.statusColor}-600 bg-${sensorData.statusColor}-100 px-1.5 py-0.5 rounded-full`}>
                                                    {sensorData.status}
                                                </span>
                                            </div>
                                        </div>
                                    </motion.div>
                                </AnimatePresence>
                            </div>
                        </div>
                    </div>

                    {/* RIGHT ACCORDION LIST */}
                    <div className="flex flex-col gap-3">
                        {industriesData.map((item) => {
                            const isActive = activeId === item.id;

                            return (
                                <motion.div
                                    key={item.id}
                                    onMouseEnter={() => setActiveId(item.id)}
                                    className={`relative rounded-2xl cursor-pointer overflow-hidden transition-all duration-300 ${
                                        isActive
                                            ? 'bg-[#004466] shadow-xl scale-[1.02]'
                                            : 'bg-white hover:bg-white/80 shadow-sm hover:shadow-md'
                                    }`}
                                >
                                    <div className={`transition-all duration-300 ${isActive ? 'p-3 md:p-5' : 'p-3 md:p-4'}`}>

                                        <div className="flex items-center justify-between">
                                            <h3 className={`text-lg  font-dm leading-[120%] font-normal  transition-colors ${isActive ? 'text-white' : 'text-slate-800'}`}>
                                                {item.title}
                                            </h3>

                                            {/* ✅ UPDATED ARROW — right → down */}
                                            <Icon
                                                icon="lucide:chevron-right"
                                                className={`w-6 h-6 transition-transform duration-300 ${
                                                    isActive ? 'text-orange-400 rotate-90' : 'text-orange-500'
                                                }`}
                                            />
                                        </div>

                                        {isActive && (
                                            <div className="h-[1px] mt-3 bg-[#F4F4F4] transition-all duration-300 -mx-3 md:-mx-5" />
                                        )}

                                        <AnimatePresence>
                                            {isActive && (
                                                <motion.div
                                                    initial={{ height: 0, opacity: 0 }}
                                                    animate={{ height: 'auto', opacity: 1 }}
                                                    exit={{ height: 0, opacity: 0 }}
                                                    transition={{ duration: 0.3, ease: 'easeInOut' }}
                                                >
                                                    <div className="pt-5 space-y-3">

                                                        <div className="flex flex-nowrap gap-[20px] w-[480px] h-[38px]">
                                                            {item.tags.map((tag) => (
                                                                <span
                                                                    key={tag}
                                                                    className="
                                                                        inline-flex items-center justify-center
                                                                        w-[101px] h-[38px] font-dm font-normal
                                                                        pt-[8px] pr-[10px] pb-[8px] pl-[10px]
                                                                        rounded-[12px] border border-[#FF8200]
                                                                        text-xs  text-[#FFCE99] bg-[#004466] text-[16px] text-nowrap
                                                                    "
                                                                >
                                                                    {tag}
                                                                </span>
                                                            ))}
                                                        </div>

                                                        <p className="text-[#F4F4F4] font-normal font-dm text-[20px] leading-[140%] md:text-base">
                                                            {item.description}
                                                        </p>

                                                        <div className="pt-2">
                                                            <PriBtn
                                                                text="Explore Solution"
                                                                theme="dark"
                                                                icon
                                                                onClick={() => (window.location.href = item.route)}
                                                            />
                                                        </div>

                                                    </div>
                                                </motion.div>
                                            )}
                                        </AnimatePresence>
                                    </div>
                                </motion.div>
                            );
                        })}
                    </div>

                </div>
            </div>
        </section>
    );
};

export default Industries;
