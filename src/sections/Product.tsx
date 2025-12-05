import React from 'react';
import SecCont from '../components/SecCont';
import PriBtn from '../components/PriBtn';

// Use your actual image files here
import anchorImg from '../assets/anchordevice.webp';
import goImg from '../assets/godevice.webp';
import liteImg from '../assets/liteplusdevice.webp';

// Background & icon assets (same style as old ProductsGrid)
import dots from '../assets/Dotted Background Image.png';

/* ICONS – same as old grid */
import icTemp from '../assets/producticons/tempp.png';
import icHumidity from '../assets/producticons/humidity.png';
import icCO2 from '../assets/producticons/Co2.png';
import icO2 from '../assets/producticons/o2.png';
import icPressure from '../assets/producticons/pressure.png';
import icHeater from '../assets/producticons/heater.png';

const Products: React.FC = () => {
    return (
        <section
            id="products"
            className="relative py-24 bg-[#f4f4f4]"
        >
            <div className="max-w-[1512px] mx-auto px-[120px]">

                {/* Header - Using SecCont with orange star */}
                <SecCont
                    label="Products"
                    title="Products"
                    description="Mindlabs provides a range of IoT-powered monitoring devices designed to track temperature, humidity, pressure & cold-chain conditions across the supply chain."
                    className="text-center mb-16"
                />

                {/* Cards Wrapper - same layout as old ProductsGrid */}
                <div className="grid grid-cols-1 max-w-[1272px] gap-10 mx-auto">

                    {/* ========== TOP BIG CARD: Mindlabs Anchor ========== */}
                    <article
                        id="anchor"
                        className="relative rounded-2xl max-w-[1272px] text-left p-10 min-h-[360px] bg-white/65"
                        style={{
                            backgroundImage: `linear-gradient(
                                to bottom,
                                rgba(255,255,255,0.6) 0%,
                                rgba(255,255,255,0.95) 40%,
                                rgba(255,255,255,0.9) 60%,
                                rgba(255,255,255,0.9) 100%
                            ), url(${dots})`,
                            backgroundSize: 'contain',
                            backgroundRepeat: 'repeat',
                            backgroundPosition: 'center',
                        }}
                    >
                        {/* IMAGE LEFT – same positioning style */}
                        <div className="absolute top-20 left-8 z-10">
                            <img
                                src={anchorImg}
                                alt="Mindlabs Anchor"
                                className="w-[457px] h-[271px] object-contain"
                            />
                        </div>

                        {/* RIGHT CONTENT – pushed by image width */}
                        <div style={{ marginLeft: 460 }}>
                            <h3 className="text-[30px] max-w-[301px] font-avenir leading-[38px] font-bold text-[#004466] mb-3">
                                Mindlabs Anchor
                            </h3>

                            <p className="text-[16px] max-w-[655px] font-dm text-[#737373] leading-[22px] mb-6">
                                Real-time environmental monitoring for clean rooms, warehouses,
                                and controlled facilities using advanced IoT sensors.
                            </p>

                            <h4 className="text-[14px] font-avenir font-semibold text-[#004466] mb-4">
                                ACCESSORY SUPPORT
                            </h4>

                            <div className="flex flex-nowrap gap-6 items-center mb-6">
                                <IconBlock label="Temperature" icon={icTemp} />
                                <IconBlock label="Humidity" icon={icHumidity} />
                                <IconBlock label="Differential Pressure" icon={icPressure} />
                                <IconBlock label="O₂ Sensor" icon={icO2} />
                                <IconBlock label="CO₂ Sensor" icon={icCO2} />
                                <IconBlock label="Hooter Alarm" icon={icHeater} />
                            </div>

                            {/* ✅ Anchor button like new code: light theme */}
                            <PriBtn
                                text="View Product"
                                icon
                                theme="light"
                                onClick={() => (window.location.href = '/mindlabs-anchor')}
                            />
                        </div>
                    </article>

                    {/* ========== BOTTOM TWO SMALL CARDS ========== */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <SmallCard
                            title="Mindlabs Go"
                            p1="Mindlabs Go ensures the safety of temperature-sensitive products during transportation."
                            p2="Installed inside refrigerated vehicles, it tracks temperature & humidity in real-time and triggers driver alerts the moment conditions deviate — preventing spoilage before it happens."
                            image={goImg}
                            link="/mindlabs-go"
                            // ✅ Go button like new code: light + orange BG
                            buttonTheme="light"
                            buttonClassName="bg-[#FFB566] text-[#1A0D00] hover:bg-[#ffc480] border-none mt-4"
                        />

                        <SmallCard
                            title="Mindlabs Lite+"
                            p1="Lite+ is designed for shipments that travel across sea or air routes where continuous connectivity isn’t possible."
                            p2="It records temperature data throughout the journey and auto-generates audit-ready PDF & CSV reports upon arrival."
                            image={liteImg}
                            link="/mindlabs-liteplus"
                            // ✅ Lite+ button like new code: plain light
                            buttonTheme="light"
                        />
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Products;

/* ————— ICON BLOCK ————— */
function IconBlock({ icon, label }: { icon: string; label: string }) {
    return (
        <div className="flex flex-col items-center text-center w-[120px]">
            <div className="w-12 h-12 flex items-center justify-center rounded-full">
                <img src={icon} alt={label} className="w-10 h-10 object-contain" />
            </div>
            <span className="text-[12px] text-[#00111A] mt-2 leading-4">
                {label}
            </span>
        </div>
    );
}

/* ————— SMALL CARD COMPONENT ————— */
function SmallCard({
    title,
    p1,
    p2,
    image,
    link,
    buttonTheme = 'light',
    buttonClassName = '',
}: {
    title: string;
    p1: string;
    p2: string;
    image: string;
    link: string;
    buttonTheme?: 'light' | 'orange' | string;
    buttonClassName?: string;
}) {
    return (
        <article
            className="relative rounded-2xl max-w-[1272px] text-center p-10 min-h-[360px] bg-white/65"
            style={{
                backgroundImage: `linear-gradient(
                    to bottom,
                    rgba(255,255,255,0.6) 0%,
                    rgba(255,255,255,0.95) 40%,
                    rgba(255,255,255,0.9) 60%,
                    rgba(255,255,255,0.9) 100%
                ), url(${dots})`,
                backgroundSize: 'contain',
                backgroundRepeat: 'repeat',
                backgroundPosition: 'center',
            }}
        >
            {/* IMAGE OVERLAP */}
            <div className="absolute -top-5 left-1/2 -translate-x-1/2 z-10">
                <img
                    src={image}
                    alt={title}
                    className="w-[260px] h-40 object-contain"
                />
            </div>

            {/* CONTENT */}
            <div className="mt-[120px]">
                <h4 className="text-[30px] font-avenir leading-[30px] font-bold text-[#004466] mb-3">
                    {title}
                </h4>

                <p className="text-[14px] max-w-[536px] font-dm text-[#737373] leading-[120%] mb-4 mx-auto">
                    {p1}
                </p>

                <p className="text-[14px] max-w-[536px] font-dm text-[#737373] leading-[120%] mb-6 mx-auto">
                    {p2}
                </p>

                {/* ✅ Button styling matches your gradient layout version */}
                <PriBtn
                    text="View Product"
                    icon
                    theme={buttonTheme as any}
                    className={`max-w-[191px] ${buttonClassName}`}
                    onClick={() => (window.location.href = link)}
                />
            </div>
        </article>
    );
}
