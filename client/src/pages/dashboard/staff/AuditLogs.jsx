import React, { useState, useEffect } from 'react';
import { Clock, FileCheck, AlertTriangle, Loader } from 'lucide-react';
import { certificateAPI } from '../../../services/api';

const AuditLogs = () => {
    const [logs, setLogs] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchLogs = async () => {
            try {
                const { data } = await certificateAPI.getAll();
                const certificates = data.certificates || [];

                // Transform certificates into log entries
                const formattedLogs = certificates.map(cert => ({
                    id: cert._id,
                    action: cert.isRevoked ? 'Certificate Revoked' : 'Certificate Issued',
                    user: 'Staff Member', // Ideally fetch from cert.issuedBy if populated
                    details: `${cert.isRevoked ? 'Revoked' : 'Issued'} certificate for ${cert.studentName} (${cert.rollNumber}) - ${cert.course}`,
                    time: new Date(cert.createdAt).toLocaleString(),
                    icon: cert.isRevoked ? AlertTriangle : FileCheck,
                    color: cert.isRevoked ? 'text-red-400' : 'text-green-400',
                    bg: cert.isRevoked ? 'bg-red-500/10' : 'bg-green-500/10'
                }));

                // Sort by newest first
                formattedLogs.sort((a, b) => new Date(b.time) - new Date(a.time));

                setLogs(formattedLogs);
            } catch (error) {
                console.error('Failed to fetch audit logs:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchLogs();
    }, []);

    if (loading) {
        return (
            <div className="flex items-center justify-center h-96">
                <Loader className="animate-spin text-indigo-500" size={48} />
            </div>
        );
    }

    return (
        <div className="max-w-4xl mx-auto">
            <div className="mb-8">
                <h1 className="text-3xl font-bold mb-2">System Audit Logs</h1>
                <p className="text-slate-400">Immutable record of all certificate actions.</p>
            </div>

            {logs.length === 0 ? (
                <div className="text-center text-slate-400 py-12 bg-white/5 rounded-2xl border border-white/10">
                    No audit logs found.
                </div>
            ) : (
                <div className="relative border-l border-white/10 ml-4 space-y-8">
                    {logs.map((log) => (
                        <div key={log.id} className="relative pl-8">
                            <div className={`absolute -left-3 top-1 h-6 w-6 rounded-full border-4 border-[#0f172a] ${log.bg} flex items-center justify-center`}>
                                <div className={`h-2 w-2 rounded-full ${log.color.replace('text-', 'bg-')}`} />
                            </div>
                            <div className="bg-white/5 border border-white/10 rounded-xl p-6 hover:bg-white/10 transition-colors">
                                <div className="flex items-start justify-between mb-2">
                                    <div className="flex items-center gap-2">
                                        <log.icon className={`w-5 h-5 ${log.color}`} />
                                        <h3 className="font-bold text-lg">{log.action}</h3>
                                    </div>
                                    <span className="text-xs text-slate-500 font-mono">{log.time}</span>
                                </div>
                                <p className="text-slate-300 mb-2">{log.details}</p>
                                <p className="text-xs text-slate-500">Performed by: <span className="text-indigo-400">{log.user}</span></p>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default AuditLogs;
