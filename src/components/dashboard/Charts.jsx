import React from 'react';
import {
    BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
    LineChart, Line, AreaChart, Area, PieChart, Pie, Cell
} from 'recharts';
import { cn } from '../../lib/utils';

const COLORS = ['#8b5cf6', '#ec4899', '#06b6d4', '#10b981'];

export const SkillBarChart = ({ data }) => (
    <div className="w-full h-[300px] glass-card p-4 rounded-xl">
        <h3 className="text-gray-400 text-sm font-medium mb-4">Skill Proficiency</h3>
        <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data}>
                <CartesianGrid strokeDasharray="3 3" stroke="#333" vertical={false} />
                <XAxis dataKey="name" stroke="#666" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#666" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip
                    contentStyle={{ backgroundColor: '#121212', border: '1px solid #333', borderRadius: '8px' }}
                    itemStyle={{ color: '#fff' }}
                    cursor={{ fill: 'rgba(255,255,255,0.05)' }}
                />
                <Bar dataKey="value" fill="#8b5cf6" radius={[4, 4, 0, 0]} barSize={40}>
                    {data.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                </Bar>
            </BarChart>
        </ResponsiveContainer>
    </div>
);

export const WeeklyTrendChart = ({ data }) => (
    <div className="w-full h-[300px] glass-card p-4 rounded-xl">
        <h3 className="text-gray-400 text-sm font-medium mb-4">Weekly Improvement</h3>
        <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data}>
                <defs>
                    <linearGradient id="colorScore" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#ec4899" stopOpacity={0.3} />
                        <stop offset="95%" stopColor="#ec4899" stopOpacity={0} />
                    </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#333" vertical={false} />
                <XAxis dataKey="week" stroke="#666" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#666" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip
                    contentStyle={{ backgroundColor: '#121212', border: '1px solid #333', borderRadius: '8px' }}
                    itemStyle={{ color: '#fff' }}
                />
                <Area type="monotone" dataKey="score" stroke="#ec4899" strokeWidth={3} fillOpacity={1} fill="url(#colorScore)" />
            </AreaChart>
        </ResponsiveContainer>
    </div>
);

export const StrongWeakPieChart = ({ data }) => (
    <div className="w-full h-[300px] glass-card p-4 rounded-xl flex flex-col">
        <h3 className="text-gray-400 text-sm font-medium mb-2">Analysis</h3>
        <div className="flex-1 min-h-0">
            <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                    <Pie
                        data={data}
                        cx="50%"
                        cy="50%"
                        innerRadius={60}
                        outerRadius={80}
                        paddingAngle={5}
                        dataKey="value"
                        stroke="none"
                    >
                        {data.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={index === 0 ? '#10b981' : '#f59e0b'} />
                        ))}
                    </Pie>
                    <Tooltip
                        contentStyle={{ backgroundColor: '#121212', border: '1px solid #333', borderRadius: '8px' }}
                        itemStyle={{ color: '#fff' }}
                    />
                </PieChart>
            </ResponsiveContainer>
        </div>
        <div className="flex justify-center gap-4 text-xs text-gray-400 mt-2">
            <div className="flex items-center gap-1"><div className="w-2 h-2 rounded-full bg-success" /> Strong</div>
            <div className="flex items-center gap-1"><div className="w-2 h-2 rounded-full bg-warning" /> Weak</div>
        </div>
    </div>
);
