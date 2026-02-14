import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '../../lib/utils';

const MetricCard = ({ title, value, subtext, icon: Icon, color = "primary", className }) => {
    const colorMap = {
        primary: "text-primary border-primary/20 bg-primary/5",
        secondary: "text-secondary border-secondary/20 bg-secondary/5",
        accent: "text-accent border-accent/20 bg-accent/5",
        success: "text-success border-success/20 bg-success/5",
        warning: "text-warning border-warning/20 bg-warning/5",
    };

    return (
        <motion.div
            whileHover={{ y: -5 }}
            className={cn(
                "glass-card p-5 rounded-xl flex items-start justify-between relative overflow-hidden group",
                className
            )}
        >
            <div>
                <h3 className="text-gray-400 text-sm font-medium mb-1">{title}</h3>
                <div className="text-2xl font-bold text-white mb-2">{value}</div>
                {subtext && <div className="text-xs text-gray-500">{subtext}</div>}
            </div>

            <div className={cn("p-3 rounded-lg flex items-center justify-center transition-colors shadow-[0_0_10px_rgba(0,0,0,0)] group-hover:shadow-[0_0_15px_rgba(255,255,255,0.1)]", colorMap[color])}>
                <Icon size={24} />
            </div>

            {/* Glow Effect */}
            <div className={cn(
                "absolute -bottom-10 -right-10 w-24 h-24 rounded-full blur-[40px] opacity-20 transition-opacity group-hover:opacity-40",
                color === 'primary' ? 'bg-primary' :
                    color === 'secondary' ? 'bg-secondary' :
                        color === 'accent' ? 'bg-accent' :
                            color === 'success' ? 'bg-success' : 'bg-warning'
            )} />
        </motion.div>
    );
};

export default MetricCard;
