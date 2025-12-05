import React from 'react';
import { motion } from 'framer-motion';
import { Icon } from '@iconify/react';

interface ButtonProps {
    text: string;
    onClick?: () => void;
    icon?: boolean;
    className?: string;
    type?: "button" | "submit" | "reset";
}

const SecBtn: React.FC<ButtonProps> = ({ text, onClick, icon, className = "", type = "button" }) => {
    return (
        <motion.button
            type={type}
            onClick={onClick}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className={`inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-[#f4f4f4] text-[#1A0D00] font-bold text-sm md:text-base transition-colors hover:bg-gray-100 shadow-lg ${className}`}
        >
            {text}
            {icon && <Icon icon="lucide:arrow-right" className="w-4 h-4" />}
        </motion.button>
    );
};

export default SecBtn;