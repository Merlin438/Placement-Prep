import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle, Lock, Circle, ArrowRight, Sparkles, User, AlertTriangle } from 'lucide-react';
import { roadmaps } from '../lib/mockData';
import { cn } from '../lib/utils';

const Roadmap = ({ level = 'beginner', analysis }) => {
    // Default roadmap
    let currentRoadmap = [...(roadmaps[level] || roadmaps.beginner)];

    // Dynamic Roadmap Generation based on Analysis
    if (analysis) {
        // Clear default if we have specific analysis
        currentRoadmap = [];
        let weekCounter = 1;

        // 1. Prioritize Weak Areas
        if (analysis.weak?.length > 0) {
            analysis.weak.forEach(area => {
                currentRoadmap.push({
                    week: weekCounter++,
                    topic: `${area.charAt(0).toUpperCase() + area.slice(1)} Essentials (Focus Area)`,
                    status: 'current',
                    type: 'improving'
                });
            });
        }

        // 2. Add Standard/Average Areas
        if (analysis.average?.length > 0) {
            analysis.average.forEach(area => {
                currentRoadmap.push({
                    week: weekCounter++,
                    topic: `${area.charAt(0).toUpperCase() + area.slice(1)} Standard Practice`,
                    status: 'locked',
                    type: 'standard'
                });
            });
        }

        // 3. Add Strong Areas (Advanced)
        if (analysis.strong?.length > 0) {
            analysis.strong.forEach(area => {
                currentRoadmap.push({
                    week: weekCounter++,
                    topic: `Advanced ${area.charAt(0).toUpperCase() + area.slice(1)} Challenges`,
                    status: 'locked',
                    type: 'advanced'
                });
            });
        }

        // Fallback if empty (shouldn't happen with correct logic)
        if (currentRoadmap.length === 0) {
            currentRoadmap = [...roadmaps.beginner];
        }
    }

    const mentorMessage = analysis ? (
        <div className="bg-gradient-to-r from-primary/20 to-purple-900/20 border border-primary/30 p-6 rounded-2xl flex gap-4 mb-8">
            <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center flex-shrink-0">
                <User className="text-primary" size={24} />
            </div>
            <div>
                <h3 className="text-lg font-bold text-white mb-1">Mentor's Note</h3>
                <p className="text-gray-300 text-sm leading-relaxed">
                    "Hey there! I've analyzed your screening test. It looks like you're doing great in <span className="text-success font-semibold">{analysis.strong.join(', ')}</span>!
                    However, we should focus a bit more on <span className="text-warning font-semibold">{analysis.weak.join(', ')}</span> to build a solid foundation.
                    Don't worry, I've customized your roadmap to help you catch up quickly. Let's crush it!"
                </p>
            </div>
        </div>
    ) : (
        <div className="bg-surface border border-white/5 p-6 rounded-2xl mb-8">
            <h3 className="text-lg font-bold text-white mb-1">Welcome to your Roadmap!</h3>
            <p className="text-gray-400">Complete the Screening Test to unlock a personalized plan tailored just for you.</p>
        </div>
    );

    return (
        <div className="space-y-8 pb-20">
            <div>
                <h1 className="text-3xl font-bold text-white mb-2 flex items-center gap-2">
                    Your Personal Roadmap <Sparkles className="text-primary" size={24} />
                </h1>
                <p className="text-gray-400">adaptive learning path based on your performance.</p>
            </div>

            {mentorMessage}

            <div className="relative space-y-8 pl-8 before:absolute before:left-3.5 before:top-2 before:bottom-0 before:w-0.5 before:bg-white/10 before:rounded-full">
                {currentRoadmap.map((step, index) => {
                    const isCompleted = step.status === 'completed';
                    const isCurrent = step.status === 'current';
                    const isLocked = step.status === 'locked';
                    const isFocus = step.type === 'improving';

                    return (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: index * 0.1 }}
                            className="relative"
                        >
                            {/* Timeline Node */}
                            <div className={cn(
                                "absolute -left-[35px] top-6 w-8 h-8 rounded-full flex items-center justify-center border-4 border-background z-10 box-content",
                                isCompleted ? "bg-success text-black border-success" :
                                    isCurrent ? "bg-primary text-white shadow-[0_0_15px_rgba(139,92,246,0.5)] border-primary" :
                                        "bg-surface border-white/10 text-gray-500"
                            )}>
                                {isCompleted ? <CheckCircle size={16} /> :
                                    isCurrent ? <Circle size={16} fill="currentColor" /> :
                                        <Lock size={14} />}
                            </div>

                            {/* Content Card */}
                            <div className={cn(
                                "glass-card p-6 rounded-2xl border transition-all hover:border-white/20 group",
                                isCurrent ? "border-primary/50 bg-primary/5 shadow-[0_0_20px_rgba(139,92,246,0.1)]" : "border-white/5",
                                isFocus && isCurrent ? "border-warning/50 bg-warning/5 shadow-[0_0_20px_rgba(245,158,11,0.1)]" : ""
                            )}>
                                <div className="flex justify-between items-start mb-2">
                                    <span className={cn(
                                        "text-xs font-bold px-2 py-1 rounded-md uppercase tracking-wider",
                                        isCurrent ? "bg-primary/20 text-primary" : "bg-white/5 text-gray-500",
                                        isFocus && "bg-warning/20 text-warning"
                                    )}>Week {step.week}</span>

                                    {isFocus && (
                                        <span className="flex items-center gap-1 text-xs font-bold text-warning bg-warning/10 px-2 py-1 rounded-full">
                                            <AlertTriangle size={12} /> Focus Area
                                        </span>
                                    )}
                                </div>
                                <h3 className={cn("text-xl font-bold mb-2 group-hover:text-primary transition-colors", isLocked ? "text-gray-500" : "text-white")}>
                                    {step.topic}
                                </h3>
                                <p className="text-gray-400 text-sm mb-4">
                                    {isFocus ? "We've increased the intensity here to help you master this concept." :
                                        step.type === 'advanced' ? "Advanced content to challenge your strong skills." :
                                            "Standard curriculum to keep you on track."}
                                </p>

                                {isCurrent && (
                                    <button className="flex items-center gap-2 text-sm font-bold text-primary hover:text-white transition-colors">
                                        Start Module <ArrowRight size={16} />
                                    </button>
                                )}
                            </div>
                        </motion.div>
                    );
                })}
            </div>
        </div>
    );
};

export default Roadmap;
