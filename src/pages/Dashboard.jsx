import React from 'react';
import { motion } from 'framer-motion';
import {
    Trophy, Target, Zap, TrendingUp, CheckCircle,
    Map, FileStack, MessageSquare, Users
} from 'lucide-react';
import MetricCard from '../components/dashboard/MetricCard';
import ActionCard from '../components/dashboard/ActionCard';
import { SkillBarChart, WeeklyTrendChart, StrongWeakPieChart } from '../components/dashboard/Charts';
import { studentData } from '../lib/mockData';

const Dashboard = () => {
    const container = {
        hidden: { opacity: 0 },
        show: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1
            }
        }
    };

    const item = {
        hidden: { opacity: 0, y: 20 },
        show: { opacity: 1, y: 0 }
    };

    return (
        <motion.div
            variants={container}
            initial="hidden"
            animate="show"
            className="space-y-8"
        >
            {/* Welcome Section */}
            <motion.div variants={item} className="flex justify-between items-end">
                <div>
                    <h1 className="text-3xl font-bold text-white mb-1">
                        Welcome back, <span className="text-primary">{studentData.name}</span>
                    </h1>
                    <p className="text-gray-400">Here's your placement preparation overview for today.</p>
                </div>
                <div className="bg-surface border border-white/10 px-4 py-2 rounded-full text-sm text-gray-400">
                    Last updated: <span className="text-white">Just now</span>
                </div>
            </motion.div>

            {/* Metrics Grid */}
            <motion.div variants={item} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 lg:gap-4 xl:grid-cols-5 gap-4">
                <MetricCard
                    title="Preparation Level"
                    value={`${studentData.stats.prepLevel}%`}
                    subtext="Keep pushing!"
                    icon={TrendingUp}
                    color="primary"
                    className="col-span-1"
                />
                <MetricCard
                    title="Screening Status"
                    value={studentData.stats.screeningStatus}
                    subtext="Next test in 2 days"
                    icon={Target}
                    color="warning"
                />
                <MetricCard
                    title="Tasks Completed"
                    value={studentData.stats.tasksCompleted}
                    subtext="+3 this week"
                    icon={CheckCircle}
                    color="success"
                />
                <MetricCard
                    title="Consistency"
                    value={`${studentData.stats.consistencyScore}%`}
                    subtext="Top 10% of batch"
                    icon={Zap}
                    color="accent"
                />
                <MetricCard
                    title="Badges"
                    value="4"
                    subtext="New: Problem Solver"
                    icon={Trophy}
                    color="secondary"
                />
            </motion.div>

            {/* Charts Section */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <motion.div variants={item} className="lg:col-span-2 space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <SkillBarChart data={studentData.skillProgress} />
                        <WeeklyTrendChart data={studentData.weeklyTrend} />
                    </div>
                </motion.div>

                <motion.div variants={item} className="lg:col-span-1 space-y-6">
                    <StrongWeakPieChart
                        data={[
                            { name: 'Strong', value: 70 },
                            { name: 'Weak', value: 30 }
                        ]}
                    />

                    {/* Quick Weak Areas List */}
                    <div className="glass-card p-5 rounded-xl">
                        <h3 className="text-gray-400 text-sm font-medium mb-3">Focus Areas</h3>
                        <div className="space-y-2">
                            {studentData.stats.weakAreas.map((area, i) => (
                                <div key={i} className="flex items-center gap-2 text-sm text-white/80 bg-white/5 p-2 rounded-lg border border-white/5">
                                    <div className="w-1.5 h-1.5 rounded-full bg-warning" />
                                    {area}
                                </div>
                            ))}
                        </div>
                    </div>
                </motion.div>
            </div>

            {/* Action Cards */}
            <motion.div variants={item}>
                <h2 className="text-xl font-bold text-white mb-4">Quick Actions</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    <ActionCard
                        title="Common Roadmap"
                        icon={Map}
                        color="primary"
                        onClick={() => console.log("Roadmap")}
                    />
                    <ActionCard
                        title="Screening Test"
                        icon={FileStack}
                        color="secondary"
                        onClick={() => console.log("Screening")}
                    />
                    <ActionCard
                        title="Comm. Practice"
                        icon={MessageSquare}
                        color="accent"
                        onClick={() => console.log("Comm")}
                    />
                    <ActionCard
                        title="HR Interview"
                        icon={Users}
                        color="success"
                        onClick={() => console.log("HR")}
                    />
                </div>
            </motion.div>
        </motion.div>
    );
};

export default Dashboard;
