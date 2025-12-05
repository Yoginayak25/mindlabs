import React from 'react';

interface SecContProps {
    label: string;
    title: string;
    description: string;
    icon?: React.ReactNode;
    className?: string;
}

const SecCont: React.FC<SecContProps> = ({
    label,
    title,
    description,
    icon = (
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24">
            <path fill="none" stroke="#FF8200" strokeLinecap="round" strokeLinejoin="round" strokeMiterlimit={10} strokeWidth={1} d="M3 12h18m-9.005 9.005v-18m-6.362 15.36L18.36 5.637m0 12.735L5.632 5.644" />
        </svg>
    ),
    className = ""
}) => {
    return (
        <div className={`w-full text-center mb-16 space-y-4 ${className}`}>
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#FFCE99] bg-[#FFF3E5] text-[#ff8200] text-sm font-semibold">
                {icon}
                <span>{label}</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-[#004466]">
                {title}
            </h2>
            <p className="max-w-2xl mx-auto text-neutral-400 text-lg">
                {description}
            </p>
        </div>
    );
};

export default SecCont;