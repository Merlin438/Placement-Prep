import React from 'react';
import { LayoutDashboard, Map, FileStack, MessageSquare, Users, UserCircle, BookOpen } from 'lucide-react';
import { cn } from '../../lib/utils';
import { motion } from 'framer-motion';

const Sidebar = ({ activeTab, setActiveTab, isOpen }) => {
    const menuItems = [
        { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
        { id: 'learning', label: 'Preparation Hub', icon: BookOpen },
        { id: 'roadmap', label: 'My Roadmap', icon: Map },
        { id: 'screening', label: 'Screening Test', icon: FileStack },
        { id: 'profile', label: 'Profile', icon: UserCircle },
    ];

    return (
        <aside className={cn(
            "fixed left-0 top-0 h-full bg-surface border-r border-white/10 transition-all duration-300 z-50 flex flex-col",
            isOpen ? "w-64" : "w-20"
        )}>
            <div className="p-6 flex items-center gap-3 border-b border-white/5">
                <div className="w-8 h-8 rounded bg-primary flex items-center justify-center shadow-neon-primary">
                    <span className="text-white font-bold text-lg">P</span>
                </div>
                {isOpen && (
                    <motion.span
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="font-bold text-lg tracking-wide text-white"
                    >
                        Placement<span className="text-primary">Prep</span>
                    </motion.span>
                )}
            </div>

            <nav className="flex-1 py-6 px-3 space-y-2">
                {menuItems.map((item) => {
                    const Icon = item.icon;
                    const isActive = activeTab === item.id;

                    return (
                        <button
                            key={item.id}
                            onClick={() => setActiveTab(item.id)}
                            className={cn(
                                "w-full flex items-center gap-3 px-3 py-3 rounded-xl transition-all duration-200 group relative overflow-hidden",
                                isActive
                                    ? "bg-primary/10 text-primary shadow-[0_0_15px_rgba(139,92,246,0.1)]"
                                    : "text-gray-400 hover:text-white hover:bg-white/5"
                            )}
                        >
                            {isActive && (
                                <div className="absolute left-0 top-0 h-full w-1 bg-primary shadow-neon-primary rounded-full" />
                            )}
                            <Icon size={20} className={cn(
                                "transition-colors",
                                isActive ? "text-primary drop-shadow-[0_0_5px_rgba(139,92,246,0.5)]" : "group-hover:text-white"
                            )} />
                            {isOpen && (
                                <motion.span
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    className="font-medium"
                                >
                                    {item.label}
                                </motion.span>
                            )}
                        </button>
                    );
                })}
            </nav>

            <div className="p-4 border-t border-white/5">
                <button className="w-full flex items-center gap-3 px-3 py-3 rounded-xl hover:bg-white/5 transition-all text-gray-400 hover:text-white">
                    <UserCircle size={20} />
                    {isOpen && (
                        <div className="flex flex-col items-start text-sm">
                            <span className="font-medium text-white">Aditya Kumar</span>
                            <span className="text-xs text-gray-500">First Year CSE</span>
                        </div>
                    )}
                </button>
            </div>
        </aside>
    );
};

export default Sidebar;
