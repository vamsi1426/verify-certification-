import React, { useState, useEffect } from 'react';
import { Users, FileCheck, Clock, AlertTriangle, Loader } from 'lucide-react';
import { certificateAPI, studentAPI } from '../../services/api';

const DashboardOverview = () => {
    const [stats, setStats] = useState({
        totalIssued: 0,
        pendingAnchors: 0,
        activeStudents: 0,
        revoked: 0
    });
    const [recentActivity, setRecentActivity] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [certsRes, studentsRes] = await Promise.all([
                    certificateAPI.getAll(),
                    studentAPI.getAll()
                ]);

                const certs = certsRes.data.certificates || [];
                const students = studentsRes.data.students || [];

                setStats({
                    totalIssued: certs.length,
                    pendingAnchors: 0, // Currently all are anchored immediately
                    activeStudents: students.length,
                    revoked: certs.filter(c => c.isRevoked).length
                });

                setRecentActivity(certs.slice(0, 5));
            } catch (error) {
                console.error('Error fetching dashboard data:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, []);

    const statCards = [
        { label: 'Total Issued', value: stats.totalIssued, icon: FileCheck, color: 'text-indigo-400', bg: 'bg-indigo-500/10' },
        { label: 'Pending Anchors', value: stats.pendingAnchors, icon: Clock, color: 'text-yellow-400', bg: 'bg-yellow-500/10' },
        { label: 'Active Students', value: stats.activeStudents, icon: Users, color: 'text-cyan-400', bg: 'bg-cyan-500/10' },
        { label: 'Revoked', value: stats.revoked, icon: AlertTriangle, color: 'text-red-400', bg: 'bg-red-500/10' },
    ];

    if (loading) {
        return (
            <div className="flex items-center justify-center h-96">
                <Loader className="animate-spin text-indigo-500" size={48} />
            </div>
        );
    }

    return (
        <div>
            <h1 className="text-3xl font-bold mb-8">Dashboard Overview</h1>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                {statCards.map((stat, index) => (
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
                    {recentActivity.length === 0 ? (
                        <p className="text-slate-400 text-center py-4">No recent activity.</p>
                    ) : (
                        recentActivity.map((cert) => (
                            <div key={cert._id} className="flex items-center justify-between p-4 bg-white/5 rounded-xl border border-white/5 hover:bg-white/10 transition-colors">
                                <div className="flex items-center gap-4">
                                    <div className="h-10 w-10 rounded-full bg-indigo-500/20 flex items-center justify-center text-indigo-400 font-bold">
                                        {cert.studentName.charAt(0)}
                                    </div>
                                    <div>
                                        <p className="font-medium">Certificate Issued to {cert.studentName}</p>
                                        <p className="text-xs text-slate-500">{cert.course} • {new Date(cert.issueDate).toLocaleDateString()}</p>
                                    </div>
                                </div>
                                <span className="px-3 py-1 rounded-full bg-green-500/10 text-green-400 text-xs font-medium border border-green-500/20">
                                    Anchored
                                </span>
                            </div>
                        ))
                    )}
                </div>
            </div>
        </div>
    );
};

export default DashboardOverview;
