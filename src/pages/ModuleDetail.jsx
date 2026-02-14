import React, { useState } from 'react';
import { ArrowLeft, CheckCircle, Circle, PlayCircle, Lock } from 'lucide-react';
import { learningModules } from '../lib/mockData';

const ModuleDetail = ({ moduleId, onBack }) => {
    const module = learningModules.find(m => m.id === moduleId);

    // Mock tasks data - in a real app this would come from an API/UserContext
    const [tasks, setTasks] = useState([
        { id: 1, title: 'Introduction & Basics', status: 'completed', type: 'video' },
        { id: 2, title: 'Practice Set 1', status: 'completed', type: 'practice' },
        { id: 3, title: 'Intermediate Concepts', status: 'current', type: 'video' },
        { id: 4, title: 'Practice Set 2', status: 'locked', type: 'practice' },
        { id: 5, title: 'Advanced Topics', status: 'locked', type: 'read' },
    ]);

    if (!module) return <div>Module not found</div>;

    const getStatusIcon = (status) => {
        switch (status) {
            case 'completed': return <CheckCircle className="text-success" size={20} />;
            case 'current': return <PlayCircle className="text-primary" size={20} />;
            case 'locked': return <Lock className="text-gray-500" size={20} />;
            default: return <Circle className="text-gray-500" size={20} />;
        }
    };

    return (
        <div className="p-8 space-y-8 animate-fade-in text-white/90">
            {/* Header */}
            <div className="flex items-center gap-4">
                <button
                    onClick={onBack}
                    className="p-2 hover:bg-white/5 rounded-full transition-colors text-gray-400 hover:text-white"
                >
                    <ArrowLeft size={24} />
                </button>
                <div>
                    <h1 className="text-3xl font-bold bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
                        {module.title}
                    </h1>
                    <p className="text-gray-400 mt-1">{module.description}</p>
                </div>
            </div>

            {/* Content Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Main Content Area */}
                <div className="lg:col-span-2 space-y-6">
                    {/* Progress Card */}
                    <div className="bg-surface border border-white/5 rounded-2xl p-6 shadow-lg">
                        <div className="flex justify-between items-end mb-4">
                            <div>
                                <h2 className="text-lg font-semibold text-white">Your Progress</h2>
                                <p className="text-sm text-gray-400">Keep going, you're doing great!</p>
                            </div>
                            <span className="text-2xl font-bold text-primary">40%</span>
                        </div>
                        <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                            <div className="h-full bg-primary w-[40%] shadow-[0_0_10px_rgba(139,92,246,0.5)]" />
                        </div>
                    </div>

                    {/* Task List */}
                    <div className="space-y-4">
                        <h2 className="text-xl font-semibold text-white">Learning Path</h2>
                        <div className="space-y-3">
                            {tasks.map((task) => (
                                <div
                                    key={task.id}
                                    className={`
                                        flex items-center justify-between p-4 rounded-xl border border-white/5 transition-all
                                        ${task.status === 'locked' ? 'opacity-50 cursor-not-allowed bg-black/20' : 'bg-surface hover:border-primary/50 cursor-pointer hover:shadow-[0_0_15px_rgba(139,92,246,0.1)]'}
                                        ${task.status === 'current' ? 'border-primary/50 bg-primary/5' : ''}
                                    `}
                                >
                                    <div className="flex items-center gap-4">
                                        {getStatusIcon(task.status)}
                                        <div>
                                            <h3 className={`font-medium ${task.status === 'current' ? 'text-primary' : 'text-white'}`}>
                                                {task.title}
                                            </h3>
                                            <span className="text-xs text-gray-500 capitalize">{task.type}</span>
                                        </div>
                                    </div>
                                    {task.status !== 'locked' && (
                                        <button className="px-4 py-2 rounded-lg bg-white/5 hover:bg-white/10 text-sm font-medium transition-colors">
                                            {task.status === 'completed' ? 'Review' : 'Start'}
                                        </button>
                                    )}
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Sidebar Info */}
                <div className="space-y-6">
                    <div className="bg-surface border border-white/5 rounded-2xl p-6">
                        <h3 className="text-lg font-semibold text-white mb-4">Module Topics</h3>
                        <ul className="space-y-3">
                            {module.topics?.map((topic, index) => (
                                <li key={index} className="flex items-center gap-2 text-gray-400">
                                    <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                                    {topic}
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ModuleDetail;
