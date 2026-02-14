import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { cn } from '../../lib/utils';

const ActionCard = ({ title, icon: Icon, onClick, className, color = "primary" }) => {
    return (
        <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={onClick}
            className={cn(
                "glass-card p-6 rounded-xl flex flex-col items-center text-center gap-4 group relative overflow-hidden w-full h-full",
                className
            )}
        >
            <div className={cn(
                "w-14 h-14 rounded-full flex items-center justify-center transition-transform group-hover:scale-110 mb-2",
                color === 'primary' ? "bg-primary/20 text-primary" :
                    color === 'secondary' ? "bg-secondary/20 text-secondary" :
                        color === 'accent' ? "bg-accent/20 text-accent" : "bg-white/10 text-white"
            )}>
                <Icon size={28} />
            </div>

            <div className="flex flex-col gap-1 z-10">
                <h3 className="font-bold text-white text-lg group-hover:text-primary transition-colors">{title}</h3>
                <span className="text-xs text-gray-400 flex items-center justify-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                    Start Now <ArrowUpRight size={12} />
                </span>
            </div>

            {/* Hover Gradient */}
            <div className="absolute inset-0 bg-gradient-to-t from-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
        </motion.button>
    );
};

export default ActionCard;
