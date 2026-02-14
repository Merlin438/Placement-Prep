import React, { useState } from 'react';
import Sidebar from './Sidebar';

const Layout = ({ children, activeTab, setActiveTab }) => {
    const [sidebarOpen, setSidebarOpen] = useState(true);

    return (
        <div className="min-h-screen bg-background text-white font-sans flex overflow-hidden">
            {/* Sidebar */}
            <Sidebar
                activeTab={activeTab}
                setActiveTab={setActiveTab}
                isOpen={sidebarOpen}
            />

            {/* Main Content */}
            <main className={`flex-1 transition-all duration-300 ${sidebarOpen ? 'ml-64' : 'ml-20'} p-8 overflow-y-auto h-screen relative`}>
                {/* Top bar with toggle (optional, or just integrated) */}
                <div className="absolute top-4 left-4 z-40 lg:hidden">
                    <button onClick={() => setSidebarOpen(!sidebarOpen)} className="p-2 bg-surface rounded-lg neon-border">
                        Menu
                    </button>
                </div>

                <div className="max-w-7xl mx-auto space-y-8 pb-20">
                    {children}
                </div>
            </main>
        </div>
    );
};

export default Layout;
