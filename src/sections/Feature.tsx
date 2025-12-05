import React from 'react';
import { Check, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const FeatureSection: React.FC = () => {
    return (
        <section className="relative z-30 bg-[#f4f4f4] text-black py-24 px-6 md:px-12">
            <div className="max-w-7xl mx-auto">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
                    <div>
                        <div className="inline-block bg-orange-100 text-orange-600 px-4 py-1.5 rounded-full text-sm font-semibold mb-6">
                            Why Mindlabs?
                        </div>
                        <h2 className="text-4xl md:text-5xl font-bold mb-6 leading-tight text-[#0B3B55]">
                            End-to-end visibility like never before.
                        </h2>
                        <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                            Our platform aggregates data from thousands of IoT sensors in real-time, giving you a god's eye view of your entire logistics network. Predict delays, optimize routes, and save costs automatically.
                        </p>
                        <ul className="space-y-4">
                            {[
                                "Real-time geolocation tracking",
                                "Temperature & humidity monitoring",
                                "Predictive AI analytics",
                                "Automated compliance reporting"
                            ].map((item, i) => (
                                <li key={i} className="flex items-center gap-3 text-lg font-medium text-gray-800">
                                    <div className="w-6 h-6 rounded-full bg-orange-500 flex items-center justify-center text-white flex-shrink-0">
                                        <Check width={14} height={14} />
                                    </div>
                                    {item}
                                </li>
                            ))}
                        </ul>

                        <div className="mt-8">
                            <Link
                                to="/about"
                                className="inline-flex items-center gap-2 px-8 py-3 rounded-full bg-[#ff8200] text-white font-semibold hover:bg-[#e57600] transition-colors shadow-md hover:shadow-lg"
                            >
                                About Us
                                <ArrowRight width={16} height={16} />
                            </Link>
                        </div>
                    </div>
                    <div className="relative">
                        <div className="aspect-square rounded-3xl overflow-hidden bg-gray-100 relative group shadow-2xl">
                            <img
                                src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2070&auto=format&fit=crop"
                                alt="Dashboard preview"
                                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                            />
                            <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors" />
                        </div>
                        {/* Floating Stats Card */}
                        <div className="absolute -bottom-10 -left-10 bg-white p-6 rounded-2xl shadow-xl max-w-xs hidden md:block animate-bounce-slow border border-slate-100">
                            <div className="flex items-center justify-between mb-4 gap-8">
                                <span className="text-gray-500 text-sm font-medium">Efficiency</span>
                                <span className="text-green-500 font-bold">+24%</span>
                            </div>
                            <div className="h-2 bg-gray-100 rounded-full overflow-hidden w-full">
                                <div className="h-full w-[75%] bg-orange-500 rounded-full" />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default FeatureSection;