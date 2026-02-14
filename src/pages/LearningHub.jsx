import React from 'react';
import { motion } from 'framer-motion';
import { Code2, Calculator, MessageSquare, Binary, BookOpen, Users, ArrowRight } from 'lucide-react';
import { learningModules } from '../lib/mockData';
import { cn } from '../lib/utils';

const iconMap = {
    Code2, Calculator, MessageSquare, Binary, BookOpen, Users
};

const LearningHub = ({ onModuleSelect }) => {
    const container = {
        hidden: { opacity: 0 },
        show: {
            opacity: 1,
            transition: { staggerChildren: 0.1 }
        }
    };

    const item = {
        hidden: { opacity: 0, y: 20 },
        show: { opacity: 1, y: 0 }
    };

    return (
        <motion.div variants={container} initial="hidden" animate="show" className="space-y-8 p-8 overflow-y-auto h-full">
            <div>
                <h1 className="text-3xl font-bold text-white mb-2">Preparation Hub</h1>
                <p className="text-gray-400">Select a module to start your placement journey.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pb-20">
                {learningModules.map((module) => {
                    const Icon = iconMap[module.icon] || Code2;

                    const getColorClasses = (color) => {
                        switch (color) {
                            case 'primary': return { bg: 'bg-primary/10', text: 'text-primary', glow: 'shadow-[0_0_15px_rgba(139,92,246,0.3)]' };
                            case 'secondary': return { bg: 'bg-secondary/10', text: 'text-secondary', glow: 'shadow-[0_0_15px_rgba(236,72,153,0.3)]' };
                            case 'accent': return { bg: 'bg-accent/10', text: 'text-accent', glow: 'shadow-[0_0_15px_rgba(6,182,212,0.3)]' };
                            case 'success': return { bg: 'bg-success/10', text: 'text-success', glow: 'shadow-[0_0_15px_rgba(16,185,129,0.3)]' };
                            case 'warning': return { bg: 'bg-warning/10', text: 'text-warning', glow: 'shadow-[0_0_15px_rgba(245,158,11,0.3)]' };
                            default: return { bg: 'bg-white/10', text: 'text-white', glow: '' };
                        }
                    };

                    const colors = getColorClasses(module.color);

                    return (
                        <motion.div
                            key={module.id}
                            variants={item}
                            whileHover={{ y: -5 }}
                            onClick={() => onModuleSelect(module.id)}
                            className="bg-surface border border-white/5 p-6 rounded-2xl group relative overflow-hidden cursor-pointer hover:border-white/10 transition-colors"
                        >
                            <div className={cn("w-12 h-12 rounded-xl flex items-center justify-center mb-4 transition-all duration-300", colors.bg, colors.text, "group-hover:scale-110", colors.glow)}>
                                <Icon size={24} />
                            </div>

                            <h3 className="text-xl font-bold text-white mb-2 flex items-center justify-between group-hover:text-primary transition-colors">
                                {module.title}
                                <ArrowRight size={16} className="opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all text-gray-400" />
                            </h3>
                            <p className="text-gray-400 text-sm mb-4 line-clamp-2">{module.description}</p>

                            {/* Topics Tags */}
                            <div className="flex flex-wrap gap-2">
                                {module.topics?.slice(0, 2).map((topic, i) => (
                                    <span key={i} className="text-xs px-2 py-1 rounded bg-white/5 text-gray-400 border border-white/5">
                                        {topic}
                                    </span>
                                ))}
                                {module.topics?.length > 2 && (
                                    <span className="text-xs px-2 py-1 rounded bg-white/5 text-gray-400 border border-white/5">+{module.topics.length - 2}</span>
                                )}
                            </div>

                            <div className={cn("absolute -bottom-20 -right-20 w-40 h-40 rounded-full blur-[60px] opacity-10 group-hover:opacity-20 transition-opacity bg-current", colors.text)} />
                        </motion.div>
                    );
                })}
            </div>
        </motion.div>
    );
};

export default LearningHub;
