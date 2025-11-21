import React from 'react';
import { Users, FileCheck, Clock, AlertTriangle } from 'lucide-react';

const DashboardOverview = () => {
    const stats = [
        { label: 'Total Issued', value: '1,234', icon: FileCheck, color: 'text-indigo-400', bg: 'bg-indigo-500/10' },
        { label: 'Pending Anchors', value: '12', icon: Clock, color: 'text-yellow-400', bg: 'bg-yellow-500/10' },
        { label: 'Active Students', value: '856', icon: Users, color: 'text-cyan-400', bg: 'bg-cyan-500/10' },
        { label: 'Revoked', value: '3', icon: AlertTriangle, color: 'text-red-400', bg: 'bg-red-500/10' },
    ];

    return (
        <div>
            <h1 className="text-3xl font-bold mb-8">Dashboard Overview</h1>

            <div className="grid grid-cols-4 gap-6 mb-8">
                {stats.map((stat, index) => (
                    <div key={index} className="bg-white/5 border border-white/10 rounded-2xl p-6 backdrop-blur-sm">
                        <div className="flex items-start justify-between mb-4">
                            <div className={`p-3 rounded-xl ${stat.bg}`}>
                                <stat.icon className={`w-6 h-6 ${stat.color}`} />
                            </div>
                        </div>
                        <p className="text-slate-400 text-sm font-medium mb-1">{stat.label}</p>
                        <h3 className="text-3xl font-bold">{stat.value}</h3>
                    </div>
                ))}
            </div>

            <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
                <h2 className="text-xl font-bold mb-6">Recent Activity</h2>
                <div className="space-y-4">
                    {[1, 2, 3, 4, 5].map((i) => (
                        <div key={i} className="flex items-center justify-between p-4 bg-white/5 rounded-xl border border-white/5 hover:bg-white/10 transition-colors">
                            <div className="flex items-center gap-4">
                                <div className="h-10 w-10 rounded-full bg-indigo-500/20 flex items-center justify-center text-indigo-400 font-bold">
                                    JD
                                </div>
                                <div>
                                    <p className="font-medium">Certificate Issued to John Doe</p>
                                    <p className="text-xs text-slate-500">B.Tech Computer Science • 2 mins ago</p>
                                </div>
                            </div>
                            <span className="px-3 py-1 rounded-full bg-green-500/10 text-green-400 text-xs font-medium border border-green-500/20">
                                Anchored
                            </span>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default DashboardOverview;
