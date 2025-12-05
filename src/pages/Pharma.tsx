import React, { useRef } from 'react';
import { motion, type Variants } from 'framer-motion';
import {
    CheckCircle,
    Truck,
    AlertTriangle,
    Activity,
    Warehouse,
    BarChart3,
    Globe,
    MapPin,
    Mail,
    ArrowRight
} from 'lucide-react';
import PriBtn from '../components/PriBtn';
import SecCont from '../components/SecCont';

// --- Animation Variants ---
const slideRight: Variants = {
    hidden: { opacity: 0, x: -50 },
    visible: {
        opacity: 1,
        x: 0,
        transition: { duration: 0.6, ease: "easeOut" }
    }
};

const slideUp: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.5, ease: "easeOut" }
    }
};

// --- Helper Components ---

const ChallengeCard: React.FC<{ icon: React.ReactNode; title: string; description: string; image: string }> = ({ icon, title, description, image }) => (
    <motion.div
        whileHover={{ y: -5 }}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: false, margin: "-50px" }}
        transition={{ staggerChildren: 0.1 }}
        className="bg-white rounded-2xl overflow-hidden border border-slate-100 shadow-sm hover:shadow-xl hover:border-orange-200 transition-all duration-300 group"
    >
        <div className="h-48 overflow-hidden relative">
            <div className="absolute inset-0 bg-slate-900/10 group-hover:bg-transparent transition-colors z-10" />
            <img src={image} alt={title} className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500" />
        </div>
        <div className="p-8 relative">
            <div className="absolute -top-8 right-8 bg-white w-16 h-16 rounded-xl flex items-center justify-center shadow-lg text-orange-500 z-20 border border-slate-50">
                {icon}
            </div>
            <motion.h3
                variants={slideUp}
                className="text-xl font-bold text-slate-900 mb-3 pt-2"
            >
                {title}
            </motion.h3>
            <motion.p
                variants={slideUp}
                className="text-slate-600 leading-relaxed text-sm"
            >
                {description}
            </motion.p>
        </div>
    </motion.div>
);

const FeatureItem: React.FC<{ text: string }> = ({ text }) => (
    <motion.li
        variants={slideUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: false }}
        className="flex items-start space-x-2 text-slate-700"
    >
        <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
        <span className="text-sm font-medium">{text}</span>
    </motion.li>
);

const CaseStudyCard: React.FC<{ company: string; category: string; solution: string; result: string; color: string }> = ({ company, category, solution, result, color }) => (
    <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: false, margin: "-50px" }}
        transition={{ staggerChildren: 0.1 }}
        className={`p-6 rounded-xl border border-transparent hover:border-orange-200 transition-colors ${color}`}
    >
        <div className="flex justify-between items-start mb-4">
            <div>
                <motion.h4
                    variants={slideUp}
                    className="font-bold text-slate-900 text-lg"
                >
                    {company}
                </motion.h4>
                <motion.span
                    variants={slideUp}
                    className="text-xs font-semibold text-orange-600 uppercase tracking-wide"
                >
                    {category}
                </motion.span>
            </div>
        </div>
        <div className="mb-4">
            <motion.p
                variants={slideUp}
                className="text-sm font-medium text-slate-800 mb-1"
            >
                Solution: {solution}
            </motion.p>
            <motion.p
                variants={slideUp}
                className="text-sm text-slate-600 leading-relaxed"
            >
                {result}
            </motion.p>
        </div>
    </motion.div>
);

const BenefitItem: React.FC<{ icon: React.ReactNode; title: string; description: string }> = ({ icon, title, description }) => (
    <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: false, margin: "-50px" }}
        transition={{ staggerChildren: 0.1 }}
        className="text-center p-4"
    >
        <div className="bg-slate-800 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg shadow-orange-500/10">
            {icon}
        </div>
        <motion.h3
            variants={slideUp}
            className="text-lg font-bold text-white mb-3"
        >
            {title}
        </motion.h3>
        <motion.p
            variants={slideUp}
            className="text-slate-400 text-sm leading-relaxed"
        >
            {description}
        </motion.p>
    </motion.div>
);

// --- Main Page Component ---

const Pharma: React.FC = () => {
    const heroRef = useRef<HTMLElement>(null);

    return (
        <div className="font-sans text-slate-800 bg-white ">

            {/* Hero Section */}
            <section ref={heroRef} className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">

                {/* Background Image Layer */}
                <div className="absolute inset-0 z-0">
                    <img
                        src="https://images.unsplash.com/photo-1576602976110-23385e870e56?q=80&w=2070&auto=format&fit=crop"
                        alt="Pharma Background"
                        className="w-full h-full object-cover"
                    />
                    {/* Gradients to fade image into white for text readability */}
                    <div className="absolute inset-0 bg-gradient-to-r from-white via-white/90 to-white/20" />
                    <div className="absolute inset-0 bg-gradient-to-b from-white/50 via-transparent to-white" />
                </div>

                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <div className="grid lg:grid-cols-2 gap-12 items-center">

                        {/* Left Content */}
                        <motion.div
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: false }} // Re-animates on scroll up/down
                            className="space-y-8"
                        >
                            <motion.div variants={slideRight} className="inline-flex items-center space-x-2 bg-[#FFF3E5] text-[#ff8200] px-4 py-1.5 rounded-full text-sm font-semibold border border-[#FFB566] backdrop-blur-sm">
                                <span className="w-2 h-2 rounded-full bg-orange-500 animate-pulse"></span>
                                <span>Real-Time Pharma Visibility</span>
                            </motion.div>

                            <motion.h1 variants={slideRight} className="text-4xl lg:text-6xl font-bold text-slate-900 leading-tight">
                                Safeguarding <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#ff8200] to-[#FFB566]">Pharma Integrity</span> from Lab to Patient.
                            </motion.h1>

                            <motion.p variants={slideRight} className="text-lg text-slate-600 max-w-lg leading-relaxed">
                                From manufacturing clean rooms to last-mile delivery, ensure absolute compliance and product safety with real-time IoT monitoring.
                            </motion.p>

                            <motion.div
                                variants={slideRight}
                                className="flex flex-col sm:flex-row gap-4 pt-2"
                            >
                                <PriBtn text="Explore Solutions" icon />
                                <button
                                    className="px-8 py-3 bg-white/80 backdrop-blur-sm text-slate-700 border border-slate-200 hover:border-orange-200 hover:bg-orange-50 rounded-full font-semibold transition-all flex items-center justify-center h-[50px] shadow-sm hover:shadow-md"
                                >
                                    View Case Studies
                                </button>
                            </motion.div>
                        </motion.div>

                        {/* Right Dashboard Mockup */}
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            transition={{ delay: 0.1, duration: 0.6 }}
                            className="relative perspective-1000"
                        >
                            <div className="relative rounded-2xl overflow-hidden shadow-2xl bg-white/90 backdrop-blur-md p-6 border border-white/50 ring-1 ring-slate-900/5 transform transition-transform hover:scale-[1.01] duration-500">
                                {/* Dashboard Header */}
                                <div className="flex items-center justify-between mb-6 border-b border-slate-100 pb-4">
                                    <div className="flex items-center space-x-2">
                                        <div className="w-3 h-3 rounded-full bg-red-400"></div>
                                        <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
                                        <div className="w-3 h-3 rounded-full bg-green-400"></div>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                                        <span className="text-xs font-mono text-slate-500">SYSTEM ACTIVE</span>
                                    </div>
                                </div>

                                {/* Dashboard Stats */}
                                <div className="grid grid-cols-2 gap-4">
                                    {/* Stat Card 1 */}
                                    <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 group hover:border-blue-200 transition-colors">
                                        <div className="flex items-center justify-between mb-2">
                                            <span className="text-sm text-slate-500">Clean Room A</span>
                                            <CheckCircle className="w-4 h-4 text-green-500" />
                                        </div>
                                        <div className="text-2xl font-bold text-slate-800 group-hover:text-blue-600 transition-colors">21.5°C</div>
                                        <div className="text-xs text-green-600 flex items-center mt-1">
                                            <span className="w-1.5 h-1.5 bg-green-500 rounded-full mr-1"></span> Stable
                                        </div>
                                    </div>

                                    {/* Stat Card 2 */}
                                    <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 group hover:border-orange-200 transition-colors">
                                        <div className="flex items-center justify-between mb-2">
                                            <span className="text-sm text-slate-500">Transit #402</span>
                                            <Truck className="w-4 h-4 text-orange-500" />
                                        </div>
                                        <div className="text-2xl font-bold text-slate-800 group-hover:text-orange-600 transition-colors">4.2°C</div>
                                        <div className="text-xs text-slate-500 mt-1 flex items-center gap-1">
                                            <MapPin size={10} /> Moving • Hyderabad
                                        </div>
                                    </div>

                                    {/* Alert Section */}
                                    <div className="col-span-2 bg-orange-50/50 p-4 rounded-xl border border-orange-100">
                                        <div className="flex items-start space-x-3">
                                            <div className="bg-white p-2 rounded-lg shadow-sm text-orange-600">
                                                <AlertTriangle size={20} />
                                            </div>
                                            <div>
                                                <h4 className="font-semibold text-slate-800 text-sm">Proactive Alert System</h4>
                                                <p className="text-xs text-slate-600 mt-1">Instant notifications for temperature excursions in real-time.</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Floating Badge */}
                            <motion.div
                                animate={{ y: [0, -5, 0] }}
                                transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
                                className="absolute -top-6 -right-6 bg-white p-4 rounded-xl shadow-xl border border-slate-100 z-10"
                            >
                                <div className="flex items-center space-x-3">
                                    <div className="bg-green-100 p-2 rounded-full text-green-600">
                                        <CheckCircle size={20} />
                                    </div>
                                    <div>
                                        <div className="text-xs text-slate-400 font-medium">Compliance</div>
                                        <div className="text-sm font-bold text-slate-800">FDA 21 CFR</div>
                                    </div>
                                </div>
                            </motion.div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Challenges Section */}
            <section id="challenges" className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <motion.div
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: false }}
                        variants={slideRight}
                    >
                        <SecCont
                            label="Challenges"
                            title="Critical Challenges in Pharma Operations"
                            description="Managing delicate pharmaceutical products requires overcoming significant hurdles across the entire supply chain."
                            // icon={Activity}
                            className="text-center mb-16"
                        />
                    </motion.div>

                    <div className="grid md:grid-cols-3 gap-8">
                        <ChallengeCard
                            icon={<Activity className="w-8 h-8" />}
                            title="Manufacturing"
                            description="Clean rooms require constant tracking of multiple parameters like temperature and pressure. Manual logging is error-prone."
                            image="https://images.unsplash.com/photo-1581093450021-4a7360e9a6b5?q=80&w=2070&auto=format&fit=crop"
                        />
                        <ChallengeCard
                            icon={<Warehouse className="w-8 h-8" />}
                            title="Storage"
                            description="Maintaining cold-chain integrity in warehouses is difficult. Irregular checks and manual data logging create visibility blind spots."
                            image="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=2070&auto=format&fit=crop"
                        />
                        <ChallengeCard
                            icon={<Truck className="w-8 h-8" />}
                            title="Distribution"
                            description="Long-distance transit poses high risks. Drivers often lack awareness of deviations until it's too late, leading to spoilage."
                            image="https://images.unsplash.com/photo-1580674684081-7617fbf3d745?q=80&w=2070&auto=format&fit=crop"
                        />
                    </div>
                </div>
            </section>

            {/* Solutions Section */}
            <section id="solutions" className="py-20 bg-slate-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex flex-col md:flex-row items-start justify-center mb-1">
                        <motion.div
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: false }}
                            variants={slideRight}
                        // className="border"
                        >
                            <SecCont
                                label="Solutions"
                                title="End-to-End Monitoring Solutions"
                                description="Mindlabs deploys intelligent IoT solutions to bridge the gap between physical operations and digital visibility."
                            // icon={CheckCircle}
                            // className="text-left"
                            />
                        </motion.div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-12 lg:gap-20">
                        {/* Mindlabs Anchor Card */}
                        <motion.div
                            whileHover={{ y: -5 }}
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: false, margin: "-100px" }}
                            transition={{ staggerChildren: 0.2 }}
                            className="bg-white rounded-2xl overflow-hidden shadow-xl border border-slate-100 hover:shadow-2xl transition-all duration-300"
                        >
                            {/* Replaced gradient with Image */}
                            <div className="h-64 relative overflow-hidden group">
                                <img
                                    src="https://images.unsplash.com/photo-1516961642265-531546e84af2?q=80&w=2070&auto=format&fit=crop"
                                    alt="Mindlabs Anchor Environment"
                                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                                <div className="absolute bottom-6 left-6 text-white">
                                    <div className="flex items-center gap-3 mb-2">
                                        <div className="p-2 bg-white/20 backdrop-blur-md rounded-lg">
                                            <Activity size={24} className="text-white" />
                                        </div>
                                        <span className="font-bold tracking-wider text-sm opacity-90">ANCHOR DEVICE</span>
                                    </div>
                                    <h3 className="text-2xl font-bold">Mindlabs Anchor</h3>
                                </div>
                            </div>
                            <div className="p-8">
                                <motion.p
                                    variants={slideUp}
                                    className="text-slate-600 mb-6 leading-relaxed"
                                >
                                    A real-time clean room monitoring system designed for manufacturing and storage. Ensures consistent environmental control and simplifies FDA CFR 21 compliance.
                                </motion.p>
                                <ul className="space-y-3 mb-8">
                                    <FeatureItem text="Continuous tracking of Temp, Humidity & Pressure" />
                                    <FeatureItem text="Wireless Hooter for immediate floor alerts" />
                                    <FeatureItem text="Automated data capture for audits" />
                                </ul>
                                <motion.button
                                    variants={slideUp}
                                    className="text-orange-600 font-semibold hover:text-orange-700 flex items-center group"
                                >
                                    Learn more about Anchor
                                    <ArrowRight size={16} className="ml-1 group-hover:translate-x-1 transition-transform" />
                                </motion.button>
                            </div>
                        </motion.div>

                        {/* Mindlabs Go Card */}
                        <motion.div
                            whileHover={{ y: -5 }}
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: false, margin: "-100px" }}
                            transition={{ staggerChildren: 0.2 }}
                            className="bg-white rounded-2xl overflow-hidden shadow-xl border border-slate-100 hover:shadow-2xl transition-all duration-300"
                        >
                            {/* Replaced gradient with Image */}
                            <div className="h-64 relative overflow-hidden group">
                                <img
                                    src="https://images.unsplash.com/photo-1494412574643-35d324688133?q=80&w=2075&auto=format&fit=crop"
                                    alt="Mindlabs Go Environment"
                                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                                <div className="absolute bottom-6 left-6 text-white">
                                    <div className="flex items-center gap-3 mb-2">
                                        <div className="p-2 bg-white/20 backdrop-blur-md rounded-lg">
                                            <Globe size={24} className="text-white" />
                                        </div>
                                        <span className="font-bold tracking-wider text-sm opacity-90">GO TRACKER</span>
                                    </div>
                                    <h3 className="text-2xl font-bold">Mindlabs Go</h3>
                                </div>
                            </div>
                            <div className="p-8">
                                <motion.p
                                    variants={slideUp}
                                    className="text-slate-600 mb-6 leading-relaxed"
                                >
                                    A smart logistics monitoring system for distribution. Tracks temperature, humidity, and real-time location to safeguard products during transit globally.
                                </motion.p>
                                <ul className="space-y-3 mb-8">
                                    <FeatureItem text="Global location & condition tracking" />
                                    <FeatureItem text="Driver buzzer alerts for instant action" />
                                    <FeatureItem text="Unified dashboard for export containers" />
                                </ul>
                                <motion.button
                                    variants={slideUp}
                                    className="text-orange-600 font-semibold hover:text-orange-700 flex items-center group"
                                >
                                    Learn more about Go
                                    <ArrowRight size={16} className="ml-1 group-hover:translate-x-1 transition-transform" />
                                </motion.button>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Case Studies Section */}
            <section id="case-studies" className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <motion.div
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: false }}
                        variants={slideRight}
                    >
                        <SecCont
                            label="Case Studies"
                            title="Trusted by Industry Leaders"
                            description="See how we help top pharma companies maintain integrity."
                            // icon={MapPin}
                            className="text-center mb-16"
                        />
                    </motion.div>

                    <div className="grid md:grid-cols-3 gap-8">
                        <CaseStudyCard
                            company="Gravity Pharma"
                            category="Manufacturing"
                            solution="Clean Room Monitoring"
                            result="Achieved 100% compliance visibility and eliminated manual logging errors in sterile processing areas."
                            color="bg-blue-50"
                        />
                        <CaseStudyCard
                            company="Natco Pharma"
                            category="Storage"
                            solution="Temp & Humidity Tracking"
                            result="Deployed Anchor across 30+ cold rooms, automating data for FDA audits and ensuring product stability."
                            color="bg-green-50"
                        />
                        <CaseStudyCard
                            company="Celcius Logistics"
                            category="Distribution"
                            solution="Refer Vehicle Monitoring"
                            result="Enabled real-time fleet visibility, reducing spoilage by 40% through proactive driver alerts."
                            color="bg-orange-50"
                        />
                    </div>
                </div>
            </section>

            {/* Benefits Section */}
            <section id="benefits" className="py-20 bg-slate-900 text-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-12">
                        <motion.h2
                            variants={slideRight}
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: false }}
                            className="text-3xl font-bold mb-4"
                        >
                            Why Choose Mindlabs?
                        </motion.h2>
                        <motion.p
                            variants={slideRight}
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: false }}
                            className="text-slate-400"
                        >
                            Advanced solutions for critical needs.
                        </motion.p>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                        <BenefitItem
                            icon={<CheckCircle className="text-orange-500 w-8 h-8" />}
                            title="Audit Readiness"
                            description="Meet strict FDA, WHO, and EMA requirements with fully documented, traceable automated records."
                        />
                        <BenefitItem
                            icon={<BarChart3 className="text-orange-500 w-8 h-8" />}
                            title="Quality Control"
                            description="Reduce wastage significantly by acting on real-time alerts before excursions become critical failures."
                        />
                        <BenefitItem
                            icon={<Globe className="text-orange-500 w-8 h-8" />}
                            title="Centralized Platform"
                            description="A single source of truth for cross-functional teams to monitor manufacturing, storage, and transit."
                        />
                        <BenefitItem
                            icon={<Activity className="text-orange-500 w-8 h-8" />}
                            title="Improved Visibility"
                            description="Access product conditions on the go. Address deviations faster with mobile and web dashboards."
                        />
                    </div>
                </div>
            </section>

            {/* Contact Section */}
            <section id="contact" className="py-20 bg-slate-50">
                <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
                    <motion.div
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: false }}
                        variants={slideUp}
                        className="bg-white rounded-3xl shadow-xl overflow-hidden border border-slate-100"
                    >
                        <div className="p-10 md:p-16 text-center">
                            <motion.div
                                variants={slideUp}
                                className="inline-block p-3 rounded-full bg-orange-100 text-orange-600 mb-6"
                            >
                                <Mail size={32} />
                            </motion.div>

                            <motion.h3
                                variants={slideUp}
                                className="text-3xl md:text-4xl font-bold text-slate-900 mb-4"
                            >
                                Ready to optimize your supply chain?
                            </motion.h3>

                            <motion.p
                                variants={slideUp}
                                className="text-lg text-slate-600 mb-12 max-w-2xl mx-auto"
                            >
                                Get in touch with our team to discuss your specific monitoring needs and compliance requirements.
                            </motion.p>

                            <div className="grid md:grid-cols-2 gap-8 text-left max-w-3xl mx-auto">
                                {/* Email Card */}
                                <motion.div
                                    variants={slideUp}
                                    className="bg-slate-50 p-6 rounded-2xl border border-slate-100 hover:border-orange-200 transition-colors"
                                >
                                    <div className="flex items-center gap-3 mb-3 text-slate-900 font-semibold">
                                        <Mail className="text-orange-500" size={20} />
                                        <span>Email Us</span>
                                    </div>
                                    <a href="mailto:sales@mindlabs.cloud" className="text-sm text-slate-600 hover:text-orange-600 transition-colors break-all">
                                        sales@mindlabs.cloud
                                    </a>
                                </motion.div>

                                {/* Website Card */}
                                <motion.div
                                    variants={slideUp}
                                    className="bg-slate-50 p-6 rounded-2xl border border-slate-100 hover:border-orange-200 transition-colors"
                                >
                                    <div className="flex items-center gap-3 mb-3 text-slate-900 font-semibold">
                                        <Globe className="text-orange-500" size={20} />
                                        <span>Website</span>
                                    </div>
                                    <a href="https://mindlabs.cloud/" className="text-sm text-slate-600 hover:text-orange-600 transition-colors">
                                        mindlabs.cloud
                                    </a>
                                </motion.div>
                            </div>

                            <motion.div
                                variants={slideUp}
                                className="mt-12"
                            >
                                <PriBtn text="Schedule a Demo" icon className="mx-auto" />
                            </motion.div>
                        </div>
                    </motion.div>
                </div>
            </section>
        </div>
    );
};

export default Pharma;