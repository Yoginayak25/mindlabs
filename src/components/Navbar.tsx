import React, { useEffect, useState } from 'react';
import { motion, useScroll, useMotionValueEvent } from 'framer-motion';
import { Link, useLocation } from 'react-router-dom';
import PriBtn from './PriBtn';
import LogoWhite from '../assets/logolight.webp';
import LogoDark from '../assets/logodark.webp';


const Navbar: React.FC<{ isHome?: boolean }> = () => {
    const [isOpen, setIsOpen] = useState<boolean>(false);
    const [isHidden, setIsHidden] = useState<boolean>(false);
    const [isScrolled, setIsScrolled] = useState<boolean>(false);
    const { scrollY } = useScroll();
    const location = useLocation();

    const onHomePage = location.pathname === "/";

    // --- 1. Scroll To Top on Route Change ---
    useEffect(() => {
        window.scrollTo(0, 0);
    }, [location.pathname]);

    // --- Scroll Visibility Logic ---
    useMotionValueEvent(scrollY, "change", (latest: number) => {
        const previous = scrollY.getPrevious() || 0;
        if (latest > previous && latest > 150) setIsHidden(true); else setIsHidden(false);

        if (!onHomePage) {
            setIsScrolled(true);
        } else {
            // Updated threshold to approx 100vh (minus navbar height ~80px for smooth transition)
            const threshold = window.innerHeight - 80;
            if (latest > threshold) setIsScrolled(true); else setIsScrolled(false);
        }
    });

    useEffect(() => {
        if (!onHomePage) {
            setIsScrolled(true);
        } else {
            // Updated initial check to match the scroll logic
            setIsScrolled(window.scrollY > window.innerHeight - 80);
        }
        setIsOpen(false);
    }, [location.pathname, onHomePage]);

    // --- Hash Scroll Logic ---
    useEffect(() => {
        if (location.hash) {
            const elem = document.getElementById(location.hash.substring(1));
            if (elem) {
                setTimeout(() => {
                    elem.scrollIntoView({ behavior: "smooth" });
                }, 100);
            }
        }
    }, [location]);

    // Updated data for Industries with Icons
    const industries = [
        {
            title: "Pharma",
            link: "/pharma",
            icon: (
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5h3m-6.75 2.25h10.5a2.25 2.25 0 0 0 2.25-2.25v-15a2.25 2.25 0 0 0-2.25-2.25H6.75A2.25 2.25 0 0 0 4.5 4.5v15a2.25 2.25 0 0 0 2.25 2.25ZM8.25 9.75h7.5M8.25 14.25h7.5" />
                </svg>
            )
        },
        {
            title: "Food & Beverage",
            link: "/food",
            icon: (
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 18.75a1.5 1.5 0 0 1-3 0c0-1.043.612-2.073 1.5-2.947 2.106-2.076 5.25-4.125 5.25-9.155 0-2.58-1.681-4.125-3.75-4.125C6.181 2.525 4.5 4.07 4.5 6.65c0 3.75 4.385 6.402 4.385 10.702 0 .9-.6 1.398-1.5 1.398Zm12.634-2.887c-.894 0-1.5.498-1.5 1.398 0 .958-.6 1.398-1.5 1.398-.894 0-1.5-.498-1.5-1.398 0-4.3 4.385-6.953 4.385-10.703 0-2.58-1.681-4.125-3.75-4.125-2.07 0-3.75 1.545-3.75 4.125 0 5.03 3.144 7.08 5.25 9.156.888.873 1.5 1.903 1.5 2.946a1.5 1.5 0 0 1-3 0" />
                </svg>
            )
        },
        {
            title: "Hospitals & Healthcare",
            link: "/healthcare",
            icon: (
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 12c0-5.385 4.365-9.75 9.75-9.75s9.75 4.365 9.75 9.75-4.365 9.75-9.75 9.75S2.25 17.385 2.25 12Zm13.36-1.814a.75.75 0 1 0-1.22-.872l-3.236 4.53L9.53 12.22a.75.75 0 0 0-1.06 1.06l2.25 2.25a.75.75 0 0 0 1.14-.094l3.75-5.25Z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v6m3-3H9" />
                </svg>
            )
        },
        {
            title: "Warehousing & Distribution",
            link: "/warehousing",
            icon: (
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M21 7.5l-9-5.25L3 7.5m18 0l-9 5.25m9-5.25v9l-9 5.25M3 7.5l9 5.25M3 7.5v9l9 5.25m0-9v9" />
                </svg>
            )
        },
        {
            title: "Clean Rooms & Laboratories",
            link: "/cleanrooms",
            icon: (
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 3.104v5.714a2.25 2.25 0 0 1-.659 1.591L5 14.514A2.25 2.25 0 0 0 7.125 18h9.75a2.25 2.25 0 0 0 2.125-3.486l-4.091-4.096a2.25 2.25 0 0 1-.659-1.591V3.104" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v13.5" />
                </svg>
            )
        },
        {
            title: "FMCG & Industrial IoT",
            link: "/fmcg",
            icon: (
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M8.288 15.038a5.25 5.25 0 0 1 7.424 0M5.106 11.856c3.807-3.808 9.98-3.808 13.788 0M1.924 8.674c5.565-5.565 14.587-5.565 20.152 0M12.53 18.22l-.53.53-.53-.53a.75.75 0 0 1 1.06 0Z" />
                </svg>
            )
        },
    ];

    return (
        <motion.nav
            variants={{ visible: { y: 0 }, hidden: { y: "-100%" } }}
            animate={isHidden ? "hidden" : "visible"}
            transition={{ duration: 0.35, ease: "easeInOut" }}
            className={`fixed top-0 left-0 right-0 z-50 px-6 py-4 md:px-12 flex items-center justify-between transition-colors duration-300 ${isScrolled ? 'bg-[#f4f4f4] text-slate-900 shadow-sm' : 'bg-[#1a0f08]/80 text-white backdrop-blur-md'}`}
        >
            <div className="w-full flex items-center justify-between">
                <Link to="/" className="flex items-center gap-2 cursor-pointer relative z-50">
                    <img
                        src={isScrolled ? LogoDark : LogoWhite}
                        alt="mindlabs"
                        className="h-8 md:h-10 w-auto object-contain transition-all duration-300"
                    />
                </Link>

                <div className={`hidden  h-[24px] md:flex items-center gap-8 text-[20px] leading-[120%] font-dm font-normal transition-colors duration-300 ${isScrolled ? 'text-slate-600' : 'text-[#FFFFFF]'}`}>

                    {/* --- INDUSTRIES DROPDOWN (FULL WIDTH) --- */}
                    <div className="group static">
                        <Link
                            to="/#industries"
                            className="flex items-center gap-1 hover:text-[#ff8200] transition-colors py-6 focus:outline-none"
                        >
                            Industries
                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" className="group-hover:rotate-180 transition-transform duration-300">
                                <path fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="m6 9l6 6l6-6" />
                            </svg>
                        </Link>

                        {/* Mega Menu Dropdown */}
                        <div className={`
                            absolute top-full left-0 w-full border-t shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 transform origin-top -translate-y-2 group-hover:translate-y-0
                            ${isScrolled ? 'bg-[#f4f4f4] border-slate-200' : 'bg-[#1a0f08] border-white/10 text-white'}
                        `}>
                            <div className="max-w-7xl mx-auto px-6 md:px-12 py-10">
                                <div className="grid grid-cols-12 gap-8">
                                    {/* Sidebar */}
                                    <div className={`col-span-3 pr-8 border-r flex flex-col justify-center ${isScrolled ? 'border-slate-200' : 'border-white/10'}`}>
                                        <h3 className={`text-2xl font-bold mb-2 ${isScrolled ? 'text-slate-800' : 'text-white'}`}>Industries Served</h3>
                                        <p className={`text-sm leading-relaxed ${isScrolled ? 'text-slate-500' : 'text-gray-400'}`}>
                                            Tailored IoT solutions ensuring compliance, safety, and efficiency across critical sectors.
                                        </p>
                                    </div>

                                    {/* Grid Content */}
                                    <div className="col-span-9 grid grid-cols-3 gap-4">
                                        {industries.map((ind, index) => (
                                            <Link
                                                key={index}
                                                to={ind.link}
                                                className={`group/card flex items-center gap-4 p-4 rounded-xl transition-all duration-300 border ${isScrolled ? 'bg-white hover:bg-[#ff8200]/10 border-transparent hover:border-[#ff8200]/30 shadow-sm' : 'bg-white/5 hover:bg-white/10 border-transparent hover:border-[#ff8200]/30'}`}
                                            >
                                                <div className={`flex-shrink-0 w-12 h-12 rounded-lg flex items-center justify-center transition-colors duration-300 ${isScrolled ? 'bg-[#f4f4f4] text-[#ff8200] group-hover/card:bg-[#ff8200] group-hover/card:text-white' : 'bg-white/10 text-[#ff8200] group-hover/card:bg-[#ff8200] group-hover/card:text-white'}`}>
                                                    <div className="w-6 h-6">
                                                        {ind.icon}
                                                    </div>
                                                </div>
                                                <div className="flex-grow">
                                                    <h4 className={`font-bold text-sm transition-colors ${isScrolled ? 'text-slate-700 group-hover/card:text-[#e57600]' : 'text-gray-200 group-hover/card:text-white'}`}>{ind.title}</h4>
                                                </div>
                                                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" className={`transform transition-transform duration-300 group-hover/card:translate-x-1 ${isScrolled ? 'text-slate-400 group-hover/card:text-[#ff8200]' : 'text-gray-500 group-hover/card:text-[#ff8200]'}`}>
                                                    <path fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="m9 18l6-6l-6-6" />
                                                </svg>
                                            </Link>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <Link to="/#capabilities" className="hover:text-[#ff8200] transition-colors py-4">Capabilities</Link>

                    {/* --- PRODUCTS DROPDOWN (FULL WIDTH) --- */}
                    <div className="group static">
                        <Link
                            to="/#products"
                            className="flex items-center gap-1 hover:text-[#ff8200] transition-colors py-6 focus:outline-none"
                        >
                            Products
                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" className="group-hover:rotate-180 transition-transform duration-300">
                                <path fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="m6 9l6 6l6-6" />
                            </svg>
                        </Link>

                        {/* Mega Menu Dropdown */}
                        <div className={`
                            absolute top-full left-0 w-full border-t shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 transform origin-top -translate-y-2 group-hover:translate-y-0
                            ${isScrolled ? 'bg-[#f4f4f4] border-slate-200' : 'bg-[#1a0f08] border-white/10 text-white'}
                        `}>
                            <div className="max-w-7xl mx-auto px-6 md:px-12 py-10">
                                <div className="grid grid-cols-12 gap-8">
                                    {/* Sidebar */}
                                    <div className={`col-span-3 pr-8 border-r flex flex-col justify-center ${isScrolled ? 'border-slate-200' : 'border-white/10'}`}>
                                        <h3 className={`text-2xl font-bold mb-2 ${isScrolled ? 'text-slate-800' : 'text-white'}`}>Our Product Suite</h3>
                                        <p className={`text-sm leading-relaxed mb-6 ${isScrolled ? 'text-slate-500' : 'text-gray-400'}`}>
                                            Comprehensive tracking and monitoring solutions for every stage of your supply chain.
                                        </p>
                                        <Link to="/contact" className="inline-flex items-center text-[#ff8200] font-semibold text-sm hover:gap-2 transition-all">
                                            Talk to Sales
                                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" className="ml-1"><path fill="currentColor" d="M16.175 13H4v-2h12.175l-5.6-5.6L12 4l8 8l-8 8l-1.425-1.4z" /></svg>
                                        </Link>
                                    </div>

                                    {/* Products Grid */}
                                    <div className="col-span-9 grid grid-cols-3 gap-6">
                                        {/* Card 1: Anchor */}
                                        <Link to="/anchor" className={`group/card block border p-6 rounded-2xl transition-all duration-300 relative overflow-hidden ${isScrolled ? 'bg-white hover:bg-[#ff8200]/10 border-transparent hover:border-[#ff8200]/30 shadow-sm' : 'bg-white/5 hover:bg-white/10 border-transparent hover:border-[#ff8200]/30'}`}>
                                            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover/card:opacity-20 transition-opacity">
                                                <svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 24 24"><path fill="#ff8200" d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10s10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8s8 3.59 8 8s-3.59 8-8 8z" /></svg>
                                            </div>
                                            <div className="h-24 w-full flex items-center justify-start mb-4">
                                                <img src="https://images.unsplash.com/photo-1558002038-10914cba6023?q=80&w=200&auto=format&fit=crop" alt="Anchor" className="h-full w-1/2 object-contain drop-shadow-sm group-hover/card:scale-105 transition-transform duration-300" />
                                            </div>
                                            <h4 className={`text-lg font-bold mb-1 transition-colors ${isScrolled ? 'text-slate-900 group-hover/card:text-[#ff8200]' : 'text-white group-hover/card:text-[#ff8200]'}`}>Anchor</h4>
                                            <p className={`text-sm ${isScrolled ? 'text-slate-500' : 'text-gray-400'}`}>Fixed facility monitoring & analytics.</p>
                                        </Link>

                                        {/* Card 2: Go */}
                                        <Link to="/go" className={`group/card block border p-6 rounded-2xl transition-all duration-300 relative overflow-hidden ${isScrolled ? 'bg-white hover:bg-[#ff8200]/10 border-transparent hover:border-[#ff8200]/30 shadow-sm' : 'bg-white/5 hover:bg-white/10 border-transparent hover:border-[#ff8200]/30'}`}>
                                            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover/card:opacity-20 transition-opacity">
                                                <svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 24 24"><path fill="#ff8200" d="M15.5 14h-.79l-.28-.27A6.471 6.471 0 0 0 16 9.5A6.5 6.5 0 1 0 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5S14 7.01 14 9.5S11.99 14 9.5 14z" /></svg>
                                            </div>
                                            <div className="h-24 w-full flex items-center justify-start mb-4">
                                                <img src="https://images.unsplash.com/photo-1593640408182-31c70c8268f5?q=80&w=200&auto=format&fit=crop" alt="Go" className="h-full w-1/2 object-contain drop-shadow-sm group-hover/card:scale-105 transition-transform duration-300" />
                                            </div>
                                            <h4 className={`text-lg font-bold mb-1 transition-colors ${isScrolled ? 'text-slate-900 group-hover/card:text-[#ff8200]' : 'text-white group-hover/card:text-[#ff8200]'}`}>Go</h4>
                                            <p className={`text-sm ${isScrolled ? 'text-slate-500' : 'text-gray-400'}`}>Real-time transit tracking worldwide.</p>
                                        </Link>

                                        {/* Card 3: Lite+ */}
                                        <Link to="/lite-plus" className={`group/card block border p-6 rounded-2xl transition-all duration-300 relative overflow-hidden ${isScrolled ? 'bg-white hover:bg-[#ff8200]/10 border-transparent hover:border-[#ff8200]/30 shadow-sm' : 'bg-white/5 hover:bg-white/10 border-transparent hover:border-[#ff8200]/30'}`}>
                                            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover/card:opacity-20 transition-opacity">
                                                <svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 24 24"><path fill="#ff8200" d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z" /></svg>
                                            </div>
                                            <div className="h-24 w-full flex items-center justify-start mb-4">
                                                <img src="https://images.unsplash.com/photo-1623944890595-0aa1982b6b33?q=80&w=200&auto=format&fit=crop" alt="Lite+" className="h-full object-contain drop-shadow-sm group-hover/card:scale-105 transition-transform duration-300" />
                                            </div>
                                            <h4 className={`text-lg font-bold mb-1 transition-colors ${isScrolled ? 'text-slate-900 group-hover/card:text-[#ff8200]' : 'text-white group-hover/card:text-[#ff8200]'}`}>Lite+</h4>
                                            <p className={`text-sm ${isScrolled ? 'text-slate-500' : 'text-gray-400'}`}>Simplified cross-border logistics.</p>
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <Link to="/about" className="hover:text-[#ff8200] transition-colors py-4">About</Link>
                    <Link to="/contact" className="hover:text-[#ff8200] transition-colors py-4">Contact</Link>
                </div>

                <div className="flex items-center gap-4">
                    <div className="hidden md:block">
                        <PriBtn text="Get Started" icon theme={isScrolled ? 'light' : 'dark'} />
                    </div>
                    {/* Mobile Toggle Button */}
                    <button className="md:hidden relative z-50" onClick={() => setIsOpen(!isOpen)}>
                        {isOpen ? (
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24">
                                <path fill={isScrolled || isOpen ? "#004466" : "#ffffff"} d="m12 13.4l-4.9 4.9q-.275.275-.7.275t-.7-.275t-.275-.7t.275-.7l4.9-4.9l-4.9-4.9q-.275-.275-.275-.7t.275-.7t.7-.275t.7.275l4.9 4.9l4.9-4.9q.275-.275.7-.275t.7.275t.275.7t-.275.7L13.4 12l4.9 4.9q.275.275.275.7t-.275.7t-.7.275t-.7-.275z" />
                            </svg>
                        ) : (
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24">
                                <path fill="none" stroke={isScrolled ? "#004466" : "#ffffff"} strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M5 17h14M5 12h14M5 7h14" />
                            </svg>
                        )}
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            {isOpen && (
                <div className={`absolute top-full left-0 w-full border-t p-6 flex flex-col gap-4 md:hidden shadow-xl ${isScrolled ? 'bg-[#f4f4f4] border-gray-200 text-slate-900' : 'bg-[#1a0f08] border-white/10 text-white'}`}>

                    {/* Mobile Industries Section */}
                    <div className={`border-l-2 border-[#ff8200] pl-4 flex flex-col gap-3 my-2`}>
                        <Link to="/#industries" className="text-sm font-bold uppercase tracking-wider opacity-70">Industries</Link>
                        {industries.map((ind, i) => (
                            <Link key={i} to={ind.link} className="text-base hover:text-[#ff8200]">{ind.title}</Link>
                        ))}
                    </div>

                    <Link to="/#capabilities" className="text-lg font-medium">Capabilities</Link>

                    {/* Mobile Products Section */}
                    <div className={`border-l-2 border-[#ff8200] pl-4 flex flex-col gap-3 my-2`}>
                        <Link to="/#products" className="text-sm font-bold uppercase tracking-wider opacity-70">Products</Link>
                        <Link to="/anchor" className="text-base hover:text-[#ff8200]">Anchor</Link>
                        <Link to="/go" className="text-base hover:text-[#ff8200]">Go</Link>
                        <Link to="/lite-plus" className="text-base hover:text-[#ff8200]">Lite+</Link>
                    </div>

                    <Link to="/about" className="text-lg font-medium">About</Link>
                    <Link to="/contact" className="text-lg font-medium">Contact</Link>
                    <div className="pt-4">
                        <PriBtn text="Get Started" className="w-full justify-center" />
                    </div>
                </div>
            )}
        </motion.nav>
    );
};

export default Navbar;