import React from 'react';
import { motion } from 'framer-motion';
import { Icon } from '@iconify/react';

interface ButtonProps {
    text: string;
    onClick?: () => void;
    icon?: boolean;
    className?: string;
    type?: "button" | "submit" | "reset";
    theme?: "dark" | "light" | "orange";
}

const PriBtn: React.FC<ButtonProps> = ({
    text,
    onClick,
    icon,
    className = "",
    type = "button",
    theme = "dark"
}) => {

    // Define styles based on theme
    const styles = {
        dark: {
            // White border on dark bg (Trail matches black/dark bg)
            gradient: "bg-[conic-gradient(from_90deg_at_50%_50%,#FFB566_0%,#FFFFFF_50%,#FFB566_100%)]",
            // Orange background for the button face
            innerBg: "bg-[#FFB566] hover:bg-[#ffc480]",
            glow: "bg-white/20",
        },
        light: {
            // Orange border on white bg (Trail matches white bg)
            gradient: "bg-[conic-gradient(from_90deg_at_50%_50%,#FFFFFF_0%,#ff8200_50%,#FFFFFF_100%)]",
            // Orange background for the button face
            innerBg: "bg-[#FFB566] hover:bg-[#ffc480]",
            glow: "bg-[#ff8200]/20",
        }
        ,
        orange: {
            // Strong orange variant with darker glow
            gradient: "bg-[conic-gradient(from_90deg_at_50%_50%,#ff9b3d_0%,#ff8200_50%,#ffb566_100%)]",
            innerBg: "bg-[#ff8200] hover:bg-[#ff9b00]",
            glow: "bg-[#ff8200]/25",
        }
    };

    const currentTheme = styles[theme];

    return (
        <motion.button
            type={type}
            onClick={onClick}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className={`relative inline-flex overflow-hidden rounded-full p-[2px] ${className}`}
        >
            {/* 1. Spinning Gradient Border */}
            <span className={`absolute inset-[-1000%] animate-[spin_3s_linear_infinite] ${currentTheme.gradient}`} />

            {/* 2. Inner Button Background */}
            <span className={`inline-flex h-full w-full cursor-pointer items-center justify-center rounded-full px-6 py-3 text-sm font-bold backdrop-blur-3xl transition-colors text-[#1A0D00] ${currentTheme.innerBg}`}>

                {/* Content */}
                <span className="flex items-center gap-2">
                    {text}
                    {icon && <Icon icon="lucide:arrow-right" className="w-4 h-4 transition-transform group-hover:translate-x-1" />}
                </span>
            </span>

            {/* 3. Outer Glow */}
            <span className={`absolute -inset-1 z-[-1] rounded-full blur-md transition-opacity duration-300 hover:opacity-100 ${currentTheme.glow}`} />
        </motion.button>
    );
};

export default PriBtn;